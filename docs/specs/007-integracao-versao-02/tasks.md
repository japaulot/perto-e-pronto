# Tarefas — Spec 007: Integração da versão 0.2

Spec e plano aprovados no chat em 04/12/2026. Código local implementado; aplicação das migrations e integração real pendentes.

- [x] Registrar aprovação da spec e do plano.
- [x] Conferir ferramentas e instalar somente os pacotes permitidos.
- [x] Criar a estrutura Next.js e os comandos de desenvolvimento e build.
- [x] Migrar o visual e copiar as imagens existentes para public/imagens/.
- [x] Implementar consultas de cardápio e categorias no banco.
- [x] Implementar validação de reservas e gravação por ação de servidor (teste real pendente).
- [x] Implementar login, cookie protegido, conferência de sessão e logout.
- [x] Implementar lista e alteração de status das reservas.
- [x] Implementar alteração de disponibilidade de pratos.
- [x] Revisar permissões e preparar migrations com funções limitadas.
- [x] Conferir o estado remoto e executar a prévia das migrations.
- [x] Obter aprovação específica do conjunto de migrations apresentado abaixo.
- [x] Aplicar migrations somente depois da aprovação e documentar o banco verificado.
- [ ] Executar os testes abaixo, registrar resultados e corrigir falhas.
- [ ] Cumprir os checks da regra 02 e registrar novo histórico.

## Testes

Resultados de 04/12/2026. Os testes de fluxo utilizaram um banco HTTP simulado local e dados fictícios. Eles exercitam o código real de páginas e ações Next.js, mas não comprovam a execução do SQL, a persistência nem as permissões do Supabase real.

| Critério | Verificação | Resultado |
|---|---|---|
| CA01 | Build, início local e rotas públicas e administrativas | Atendido localmente: build passou e rotas foram abertas |
| CA02 | Cardápio do banco, conteúdo, filtros e falha de consulta | Parcial: oito pratos e filtros conferidos no simulado; consulta real aguarda tabelas e configuração |
| CA03 | Gravação real, prevenção de envio repetido em andamento e preservação em falha | Parcial: sucesso, clique duplo e preservação em falha passaram no simulado; gravação real pendente |
| CA04 | Campos, limites de pessoas e datas, dias fechados, horários e observação | Atendido na aplicação: nove grupos automatizados passaram; ver casos abaixo |
| CA05 | Aviso de uso dos dados e bloqueio de leitura pessoal para visitante | Parcial: aviso presente; RLS e permissões reais aguardam aplicação e testes |
| CA06 | Login válido e inválido; sessão ausente, inventada e expirada em páginas e ações | Parcial: login, bloqueios e cookie httpOnly/sameSite lax de 8 horas passaram no simulado; expiração real e secure em produção pendentes |
| CA07 | Reservas de hoje e futuras, alteração válida e inválida de status, persistência | Parcial: lista, alteração e recarga passaram no simulado; filtro e rejeições no banco real pendentes |
| CA08 | Disponibilidade, persistência e rejeição de outras alterações de prato | Parcial: alteração, recarga e reflexo no site público passaram no simulado; permissões reais pendentes |
| CA09 | Logout e impossibilidade de reutilizar a sessão encerrada | Parcial: cookie removido e repetição em página e ação direta bloqueada no simulado; teste real pendente |
| CA10 | Segredo ausente do navegador e arquivos privados inacessíveis por URL | Atendido localmente: marcador de chave secreta e nome da variável ausentes dos scripts enviados ao navegador; rotas privadas abaixo retornaram 404 |
| CA11 | Telas 1280px, 768px e 375px, teclado, rótulos, imagens e console | Atendido localmente: quatro telas nas três larguras, inspeção visual, fotos e textos alternativos; testes de teclado e console sem erros |
| CA12 | Migrations conferidas, prévia, aprovação, aplicação e modelo de dados | Parcial: estado e prévia conferidos; aprovação, aplicação e documentação do banco verificado pendentes |

### Casos executados e resultados

- Nove grupos de validação passaram: pessoas 0, 1, 4, 5, 6, frações e texto; ontem, hoje, amanhã, 29, 30 e 31 dias; segunda e domingo; horários nos limites e fora deles; observação vazia, 199, 200 e 201 caracteres; campos vazios e espaços; datas inexistentes e ano bissexto; meia-noite UTC no fuso do restaurante; descarte de campos adicionais enviados pelo navegador.
- Um décimo teste passou: resposta do banco fora de ordem mantém as categorias na sequência do briefing e os pratos agrupados por categoria, sem alterar as listas recebidas.
- No navegador: categorias com 2 entradas, 3 pratos, 2 sobremesas e 1 bebida; oito fotos carregadas e todas as imagens com texto alternativo.
- Reserva: erro abaixo dos campos; falha de gravação preserva dados; clique duplo durante o envio gera um único registro no simulado; sucesso limpa os campos somente após a resposta de gravação.
- Login: credenciais erradas produzem mensagem genérica; credenciais fictícias válidas criam cookie httpOnly e sameSite lax, invisível a document.cookie, com prazo de aproximadamente 8 horas.
- Painel: nome contendo marcação HTML aparece como texto; status atualizado permanece após recarga no simulado.
- Cardápio administrativo: disponibilidade atualizada permanece após recarga e altera a nova consulta do site público no simulado.
- Segurança da aplicação: acesso sem cookie ou com código inventado é bloqueado. Após sair, reutilizar o código não libera página nem ação administrativa direta; a resposta de ação indica redirecionamento ao login.
- Arquivos privados: /.env, /.env.local, /server.js, /proxy.js, /supabase/migrations/001_estrutura_modelo_de_dados.sql e /js/admin-login.js retornaram 404, sem leitura de seus conteúdos.
- Responsividade: site público, login, reservas e cardápio administrativo testados em 1280, 768 e 375px; sem rolagem horizontal da página. A tabela de reservas tem rolagem própria para manter as colunas legíveis.
- Teclado: Tab e Enter no menu; os seis campos da reserva são alcançáveis e têm foco visível; login inteiro executado com teclado; navegação administrativa com Enter e os oito controles de disponibilidade com Tab e foco visível. O foco do campo de data foi corrigido para abranger suas partes internas.
- Console do navegador: nenhum pageerror, warning ou error no fluxo final. Uma interferência inicial das screenshots no cursor dos inputs foi corrigida na ferramenta de teste, preservando a aparência do controle.
- Cópias de imagens: hashes das 11 fotos/arquivos originais e de public/imagens/ idênticos antes da remoção autorizada dos originais.
- Build de produção: npm.cmd run build passou após a migração e a remoção do código antigo.

### Estado remoto e prévia para aprovação

A consulta de migrations não encontrou versões aplicadas. Uma consulta SQL de leitura confirmou que categorias, pratos, reservas, usuarios e sessoes ainda não existem. Isso corrige a informação não comprovada do histórico da sessão 04. pgcrypto já existe no schema extensions, e esse schema não faz parte do caminho padrão de busca da conexão.

As migrations 001, 002 e 003 puderam ser revisadas porque foi comprovado que não foram aplicadas. A 001 passa a conceder somente leitura pública do cardápio; a 002 usa extensions.crypt e extensions.gen_salt; a 003 cria as funções privadas dentro de uma transação e revoga execução pública. A nova migration completa a integração.

Prévia final executada com npx.cmd supabase db push --dry-run --remote, com sucesso e sem aplicar alterações:

| Arquivo pendente | Efeito |
|---|---|
| 001_estrutura_modelo_de_dados.sql | Cria as cinco tabelas, relacionamentos e RLS; permite somente leitura pública de categorias e pratos |
| 002_seed_dados_iniciais.sql | Insere as quatro categorias, oito pratos e o usuário didático previsto na spec 005, guardando somente o hash da senha |
| 003_funcoes_login_sessao.sql | Cria as funções privadas de login e sessões de 8 horas |
| 20261205011439_integrar_versao_02.sql | Complementa as restrições e cria as operações limitadas de registro de reserva, lista, status e disponibilidade, com conferência de sessão no banco |

A prévia apenas lista o que será aplicado; não executa nem valida integralmente o SQL. Nenhuma migration foi aplicada nesta sessão. O próximo passo exige a frase aprovo a migration, conforme a regra 07.

### Configuração e conclusão pendentes

- .env.local não existe. O usuário precisa configurar no editor as três variáveis nomeadas em .env.example, sem enviar valores ao chat. Nenhum conteúdo de .env.local foi lido, mostrado ou copiado.
- A liberação de rede foi autorizada no chat apenas para o IP atual da máquina, em /32, preservando outras regras. O CLI exigiu --yes para essa alteração; o usuário aprovou uma exceção exclusivamente para esse comando de rede. O estado aplicado foi conferido. Essa aprovação não autoriza migrations.
- Playwright foi autorizado pelo usuário apenas para testes temporários; não foi incluído nas dependências do site. Os testes e downloads temporários são removidos ao fim da sessão, preservando arquivos que já existiam em .tmp/.
- A limpeza de index.html, server.js, admin/, css/, js/ e imagens/ da raiz foi autorizada e executada após os testes e a comparação das cópias.
- A spec permanece aprovada, sem status de concluída, até os testes reais e os checks pendentes.

### Arquivos de implementação

- app/: layout.js, page.js, site.js, acoes.js, globals.css e not-found.js.
- app/admin/: acoes.js, menu.js, page.js, reservas.js, login/page.js, login/formulario.js, cardapio/page.js e cardapio/pratos.js.
- lib/supabase/: servidor.js, sessao.js e regras.js.
- public/imagens/: cópias verificadas das 11 imagens existentes.
- package.json, package-lock.json, next.config.mjs, proxy.js e .env.example.
- supabase/migrations/: 001, 002 e 003 revisadas antes da primeira aplicação; nova 20261205011439_integrar_versao_02.sql.
- Documentação: status de aprovação da spec e do plano 007, este tasks.md e novo histórico da sessão.

### Permissões a comprovar no banco

| Papel | Categorias e pratos | Reservas | Usuários e sessões | Funções administrativas |
|---|---|---|---|---|
| Visitante (anon) | Somente leitura | Somente envio válido pela função de registro; nunca leitura | Nenhum acesso direto | Execução negada |
| Outro usuário (authenticated, sem sessão do dono) | Somente leitura | Sem leitura nem alterações diretas | Nenhum acesso direto | Execução negada |
| Dono com sessão válida, pelo servidor | Leitura e alteração apenas da disponibilidade pela função autorizada | Lista e alteração de status pelas funções autorizadas | Somente operações limitadas de login e sessão | Cada operação privada confere a sessão |
| Servidor com sessão ausente, inválida ou expirada | Leitura pública | Nenhuma operação administrativa autorizada | Não cria sessão sem login válido no fluxo da aplicação | Rejeição nas funções que exigem sessão |
