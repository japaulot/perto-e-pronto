# Spec 007 — Integração da versão 0.2

Status: aprovada
Altera: 002, 003, 005 e 006

## Problema e objetivo

O briefing 02 pede reservas guardadas, cardápio atualizado pelo banco e um painel protegido para o dono. O código atual ainda simula o envio de reservas e usa pratos fixos no JavaScript. O painel tem chamadas e cookies no navegador que não atendem à spec 006. A estrutura também diverge do Next.js aprovado no ADR 0001.

O objetivo é integrar esses fluxos na estrutura aprovada, preservando o conteúdo do briefing, as fotos disponíveis e o visual do ADR 0002. Esta spec substitui o envio simulado e a origem fixa do cardápio. As demais regras das specs anteriores continuam valendo.

## Requisitos

- O visitante vê categorias e pratos carregados do Supabase, com preço, foto, destaque e disponibilidade.
- O visitante envia uma reserva válida e recebe sucesso somente depois de ela ser gravada.
- O formulário informa que nome e telefone serão guardados para tratar da reserva, conforme o briefing 02.
- O dono entra com e-mail e senha e acessa reservas de hoje e das próximas datas.
- O dono altera o status de reservas e a disponibilidade dos pratos. A disponibilidade atualizada aparece no site público após uma nova consulta.
- O dono sai do painel, encerrando a sessão no banco e removendo o cookie.
- O projeto roda localmente com Next.js, conforme o ADR 0001.

## Regras de negócio

- RN01: A origem das categorias e dos pratos é o banco. Uma falha na consulta mostra uma mensagem de erro e não substitui os dados por um cardápio fixo desatualizado.
- RN02: A reserva exige nome, telefone, dia, horário e quantidade de pessoas. A observação é opcional e aceita até 200 caracteres.
- RN03: São aceitas de 1 a 5 pessoas. Acima de 5, orientar a ligar para o telefone do briefing.
- RN04: O dia deve estar entre amanhã e 30 dias de antecedência, inclusive. Segunda-feira é fechada. As datas devem ser tratadas como dias de calendário, evitando que uma conversão para UTC altere o dia informado.
- RN05: Os horários seguem a spec 003: intervalos de 30 minutos; terça a sábado, 11h30–14h30 e 18h30–22h; domingo, somente 11h30–14h30.
- RN06: A aplicação confere os dados no servidor antes de gravar. Uma reserva válida começa como pendente. Falha de gravação mantém os campos preenchidos e não exibe confirmação de recebimento.
- RN07: O visitante pode enviar uma reserva, mas não pode ler reservas, usuários ou sessões. Não coletar e-mail, CPF ou outros dados de clientes.
- RN08: O login segue a regra 08: senha conferida no banco, sessão de 8 horas e cookie httpOnly, sameSite lax e secure em produção. Não criar nem ler o cookie de sessão pelo JavaScript do navegador.
- RN09: Cada página e ação administrativa confere a sessão no servidor. O proxy faz o redirecionamento inicial e não substitui essa conferência. Uma sessão própria da aplicação não equivale ao papel authenticated do Supabase Auth.
- RN10: O painel oferece os status pendente, confirmada, cancelada e compareceu. Na gestão de pratos, permite alterar somente tem_hoje.
- RN11: Endereços e chaves vêm das variáveis previstas na regra 08. A chave secreta é exclusiva do servidor. Nenhum arquivo de configuração, código de servidor ou migration pode ser servido como arquivo público.
- RN12: As tabelas mantêm RLS e privilégios mínimos. As funções de banco devem limitar operações e conferir a autorização necessária; não liberar tabelas pessoais ao visitante para fazer o painel funcionar.

## Fora do escopo

- Publicação na internet.
- Pedidos, delivery, pagamentos ou confirmação por e-mail e WhatsApp.
- Cadastro de clientes, recuperação de senha ou adoção de Supabase Auth nesta versão didática.
- Criar pratos, mudar preços, endereço ou horários pelo painel.
- Selo Novidade da spec 004, que permanece em rascunho.

## Critérios de aceite testáveis

- CA01: O projeto inicia com npm run dev e apresenta o site público e as rotas administrativas na estrutura Next.js do ADR 0001.
- CA02: O cardápio público consulta o banco, preserva filtros e conteúdo do briefing e mostra erro compreensível se a consulta falhar.
- CA03: Uma reserva válida é gravada uma única vez ao enviar o formulário; o botão impede novos envios enquanto a operação está em andamento. A confirmação aparece após a gravação. Em falha, o formulário preserva os dados e mostra erro.
- CA04: As validações do servidor rejeitam campos obrigatórios vazios, quantidades e datas fora dos limites, segunda-feira, horários não permitidos e observação acima de 200 caracteres.
- CA05: O formulário explica o uso dos dados para a reserva, e um visitante não consegue consultar dados pessoais de reservas, usuários ou sessões.
- CA06: Login correto cria sessão e cookie conforme RN08; login incorreto mostra somente E-mail ou senha inválidos. Acesso administrativo sem sessão, com sessão inventada ou expirada é bloqueado nas páginas e nas ações.
- CA07: O dono vê reservas de hoje e futuras com os campos do briefing e altera seu status entre os quatro valores permitidos. A alteração permanece após recarregar.
- CA08: O dono altera a disponibilidade de um prato, a alteração permanece e aparece no site público após nova consulta. O painel não permite alterar outros campos do prato.
- CA09: Sair remove a sessão e o cookie; reutilizar a sessão encerrada não permite acessar páginas nem executar ações administrativas.
- CA10: O navegador não recebe a chave secreta. Arquivos de ambiente, arquivos de servidor e migrations não são acessíveis pelas rotas públicas. Endereços e chaves não ficam fixos no código.
- CA11: Site e painel funcionam em 1280px, 768px e 375px, com teclado, rótulos, textos alternativos e console sem erros.
- CA12: O estado remoto das migrations é conferido; alterações de banco passam por prévia e aprovação específica antes da aplicação; docs/modelo-dados.md e os resultados dos testes refletem o estado verificado.

## Dependências

- Aprovação desta spec e de seu plan.md antes de criar tasks.md e implementar, conforme a regra 06.
- Acesso autorizado ao Supabase remoto para conferir migrations e executar os testes de integração.
- Configuração local das variáveis de ambiente, sem ler, mostrar ou copiar .env.local.
- Aprovação específica de cada aplicação de migration, conforme a regra 07.
