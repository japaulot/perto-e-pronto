# Plano — Spec 007: Integração da versão 0.2

Status: aprovado

## Diagnóstico confirmado por leitura

- package.json contém o Supabase CLI, mas não Next.js, React ou os comandos de desenvolvimento do site.
- js/app.js mostra sucesso e limpa o formulário sem gravar uma reserva; o cardápio público vem do array de js/cardapio.js.
- js/admin-login.js chama funções de sessão diretamente do navegador e define um cookie que não é httpOnly.
- Os scripts administrativos consultam o Supabase com a chave pública; o cookie próprio da aplicação não autentica essas consultas como dono no banco.
- js/admin-cardapio.js usa uma variável checkbox não definida, além do elemento checkboxEl existente.
- server.js oferece arquivos a partir da raiz do projeto; a versão corrigida deve oferecer como arquivos públicos apenas os recursos de public/.
- O histórico da sessão 04 informa migrations 001 e 002 aplicadas e 003 pendente por bloqueio de acesso. Esse estado remoto ainda não foi confirmado nesta análise.
- A spec 006 está marcada como concluída, mas sua tarefa de aplicação de migration e seus testes continuam pendentes. Esse status não comprova que o fluxo funciona.
- docs/modelo-dados.md não existe. As specs aprovadas anteriores serão preservadas; o estado verificado será registrado nesta spec e no novo histórico.

## 1. Aprovação e preparação

Após aprovação da spec e deste plano, criar tasks.md com tarefas e testes ligados aos critérios CA01–CA12. Explicar os comandos e obter autorização antes de executá-los, conforme a regra 01.

Conferir Node.js, npm.cmd, Supabase CLI e disponibilidade do Git. Na leitura desta sessão, git não foi encontrado no PATH. Não instalar ferramentas nem executar commit ou push sem a autorização correspondente.

Consultar a documentação oficial ao escolher a versão estável do Next.js e verificar a versão LTS de Node.js necessária. Instalar somente os pacotes permitidos no ADR 0001. Manter arquivos temporários exclusivamente em .tmp/; sua remoção também exige a confirmação prevista nas regras do projeto.

## 2. Estrutura Next.js

- Preparar package.json com os comandos dev, build e start e atualizar o arquivo de dependências travadas ao instalar os pacotes aprovados.
- Criar app/layout.js e app/page.js para a página pública.
- Migrar o CSS existente para app/globals.css, preservando o ADR 0002.
- Usar public/imagens/ para as imagens existentes, sem criar ou baixar imagens. Copiar primeiro e validar as referências; mover ou remover originais somente com confirmação.
- Criar app/admin/login/page.js, app/admin/page.js e app/admin/cardapio/page.js.
- Adaptar proxy.js ao Next.js e separar a conferência completa de sessão, executada no servidor a cada página e ação administrativa.
- Criar os módulos de conexão e sessão em lib/supabase/, conforme a organização aprovada.
- Usar ações de servidor para envio de reservas, login, logout, alteração de status e disponibilidade. Credenciais e operações privadas permanecem no servidor.

Os arquivos HTML e scripts antigos só serão removidos com confirmação, depois da validação da versão Next.js. O servidor antigo não será usado para servir a nova aplicação.

## 3. Banco e autorização

Primeiro conferir o estado remoto e os privilégios efetivos, sem presumir que uma sessão própria é um usuário do Supabase Auth. Não abrir permissões de reservas para resolver falhas do painel.

Preparar funções de banco com operações limitadas: registrar uma reserva pública válida; conferir login; criar, verificar e encerrar sessão; listar reservas autorizadas; alterar status; alterar somente a disponibilidade de um prato. Operações administrativas devem conferir uma sessão válida antes de acessar os dados. Restringir a execução das funções privadas ao acesso de servidor previsto nas regras, revogando permissões públicas desnecessárias.

Revisar também os privilégios padrão das funções, o contexto de execução, as referências de schema, o retorno das funções de login e sessão e a identificação do usuário dentro de verificar_sessao. O código atual trata retornos escalares como arrays; o contrato entre banco e servidor precisa ser consistente.

A migration 003 atual precisa dessa revisão antes de qualquer aplicação. Se a conferência remota comprovar que ela nunca foi aplicada, preparar sua correção para revisão. Se já estiver aplicada, preservá-la e criar uma nova migration de correção. Nunca editar uma migration aplicada.

Criar novas migrations pelo Supabase CLI quando necessário. Regras de validação que dependem de hoje ficam na aplicação; restrições estáveis que o banco consegue garantir devem ser conferidas e complementadas por migration quando faltar.

Antes de aplicar qualquer conjunto pendente, mostrar o SQL revisado, o resumo e a prévia remota. Aguardar a frase aprovo a migration. Somente então aplicar. Não usar Docker, supabase start, db reset, db pull ou db diff. Depois de verificar a aplicação, criar docs/modelo-dados.md em linguagem simples.

## 4. Site público e painel

- Consultar categorias e pratos do banco, com mensagem de falha e filtros por categoria.
- Validar reservas no servidor, incluindo campos obrigatórios, limites de pessoas e datas, dias da semana, horários e observação. Não confiar apenas nos campos do navegador.
- Mostrar o aviso de uso dos dados; manter os campos em caso de erro; desabilitar o envio durante a gravação e confirmar somente após sucesso.
- Implementar login no servidor, com cookie httpOnly e prazo de 8 horas. Conferir a sessão em toda operação privada.
- Mostrar reservas de hoje e futuras, ordenadas por dia e horário; permitir somente as mudanças de status previstas.
- Permitir somente a alteração de tem_hoje na gestão de pratos; atualizar a consulta pública depois da mudança.
- Encerrar a sessão no banco ao sair e invalidar o cookie.
- Evitar inserir nome, telefone e observações como HTML; mostrar os valores como texto.

## 5. Variáveis de ambiente e arquivos públicos

Atualizar .env.example com nomes e sem valores: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY e SUPABASE_SECRET_KEY. Não ler nem copiar .env.local. Sua configuração deve ser feita pelo usuário no editor, sem envio de valores ao chat.

Remover endereços e chaves fixos do código ativo. A chave secreta só pode ser usada nos módulos de servidor previstos para login e painel; os dados continuam sujeitos à autorização definida nas funções e permissões revisadas.

Verificar que só os recursos intencionalmente públicos sejam oferecidos pelo site. Configurações ausentes devem produzir falha compreensível, sem registrar ou expor valores de credenciais.

## 6. Validação e encerramento

| Critério | Verificação prevista |
|---|---|
| CA01 | Executar build e iniciar o site; abrir as rotas públicas e administrativas. |
| CA02 | Conferir categorias, oito pratos, preços, filtros e disponibilidade contra o briefing; simular falha na consulta. |
| CA03 | Enviar reserva com dados fictícios, conferir o registro, testar cliques repetidos durante o envio e falha de gravação. |
| CA04 | Testar pessoas 0, 1, 4, 5 e 6; ontem, hoje, amanhã, 29, 30 e 31 dias; segunda e domingo; início, fim e horários fora dos períodos; campos vazios; observação vazia, com 199, 200 e 201 caracteres. |
| CA05 | Conferir o aviso e tentar ler tabelas pessoais como visitante. |
| CA06 | Testar login válido e inválido; ausência de cookie, código inventado, sessão válida e sessão expirada, incluindo chamadas diretas às ações. |
| CA07 | Conferir lista de hoje e futura, status permitidos, persistência e rejeição de status inválido. |
| CA08 | Alterar disponibilidade, recarregar painel e site público e tentar modificar outros campos pelo mesmo fluxo. |
| CA09 | Sair e tentar reutilizar o código encerrado nas páginas e nas ações. |
| CA10 | Inspecionar recursos e respostas do navegador; tentar acessar arquivos privados por URL, sem exibir seus conteúdos. |
| CA11 | Testar 1280px, 768px e 375px, Tab e Enter, rótulos, textos alternativos e console. |
| CA12 | Conferir estado remoto, prévia, aprovação no chat e documentação; testar o que visitante, dono e outro usuário conseguem executar. |

Registrar os resultados reais em tasks.md. Testes que dependam de acesso remoto ou configuração ausente ficam identificados como pendentes; não marcar a spec como concluída antes de todos os checks da regra 02. Criar um novo histórico ao final de cada sessão de implementação.

## O que pode avançar após a aprovação, sem aplicar migrations

A estrutura Next.js, a migração do visual, os componentes, a validação no servidor e o código dos fluxos podem ser preparados localmente, assim como o SQL para revisão. A integração completa só pode ser comprovada depois que ambiente e banco estiverem configurados e as migrations necessárias estiverem aprovadas e aplicadas.
