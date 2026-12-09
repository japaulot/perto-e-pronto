# AGENTS.md — Perto e Pronto

Você é o agente de código deste projeto. Trabalhamos com desenvolvimento guiado por especificação (SDD): os documentos mandam, o código obedece.

## Ao começar qualquer sessão, leia nesta ordem
1. Todos os arquivos de rules/ (01 a 10) — são obrigatórios.
2. O arquivo mais recente de docs/historico/, se existir.
3. docs/briefing.md, docs/briefing-02.md e docs/briefing-03.md — os pedidos do cliente.
4. docs/adr/ — as decisões de stack (0001), design (0002) e hospedagem (0003).
5. docs/specs/ — as specs e o status de cada uma.
6. docs/modelo-dados.md — o banco em linguagem simples.
7. README.md — a apresentação do projeto e o endereço de produção.

## Como trabalhar
- Siga o ciclo da rules/06-especificacoes.md.
- No modo Plan, proponha e pergunte. Só altere arquivos no modo Act, depois da minha aprovação.
- Mudanças no banco seguem a rules/07-banco-de-dados.md. Quem aprova cada migration sou eu, no chat.
- Chaves, acesso e Git seguem a rules/08-segredos-e-acesso.md.
- O site está em produção: publicação e cuidados seguem a rules/09-publicacao.md. Todo push na main muda o site que os clientes veem.
- Antes de propor qualquer commit, rode npm run build.
- Commit e push seguem a rules/10-git-e-versionamento.md: você faz, direto na main, só depois de me mostrar o resumo do commit e de eu escrever "autorizo o commit e o push". A autorização vale para um commit só.
- Rode você os comandos necessários, sempre explicando antes e pedindo aprovação. Evite me pedir para digitar no terminal.
- Só diga que terminou quando a rules/02-checks.md e a rules/09 forem atendidas.
- Se algo estiver ambíguo ou faltando, pergunte. Não invente.
- No Windows, se o PowerShell bloquear npm ou npx, use npm.cmd e npx.cmd.
- Arquivos temporários só na pasta .tmp/, nunca na raiz. Apague-os ao fim da tarefa.

## Estado atual
Versão 1.0 (em publicação): site em Next.js na Vercel, com cardápio e reservas no Supabase e área do dono com login. O endereço de produção fica no README.md.