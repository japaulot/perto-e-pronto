# Perto e Pronto

> Site de cardápio e reservas, com área do dono, construído do zero com um agente de IA e guiado por especificações.

## No ar
- Site: https://perto-e-pronto.vercel.app
- Área do dono: /admin (acesso restrito)

## O que o sistema faz
- Mostra o cardápio vindo do banco, com os pratos indisponíveis esmaecidos.
- Recebe reservas com as regras do restaurante (até 5 pessoas, segunda fechado, horários de almoço e jantar) e aviso de privacidade.
- Área do dono com login: reservas de hoje e das próximas datas, mudança de status e disponibilidade dos pratos.

## Como foi construído
- Desenvolvimento guiado por especificação (SDD): briefings → ADRs → specs → plano → tarefas → código, com aprovação humana em cada etapa (pasta docs/).
- Um agente de IA escreveu o código seguindo as regras da pasta rules/.
- Banco com migrations versionadas, RLS e GRANT em todas as tabelas (supabase/migrations/ e docs/modelo-dados.md).
- Publicação contínua: cada push na main gera um deploy novo na Vercel.
- Fluxo de Git acadêmico: o agente faz commit e push direto na main, só com a minha autorização escrita a cada commit (rules/10). Num time real, o fluxo seria branch → Pull Request com revisão → homologação → main protegida.

## Tecnologias
Next.js · Supabase (PostgreSQL) · Vercel · GitHub

## Rodar no seu computador
1. Instale o Node.js (LTS).
2. Copie .env.example para .env.local e preencha com os dados do seu projeto no Supabase.
3. Ligue a pasta ao seu projeto e aplique as migrations: npx supabase link e npx supabase db push --remote.
4. npm install e npm run dev → http://localhost:3000

## Avisos
- Projeto de estudo da disciplina Fundamentos de No-code e Low-code (UniFECAF). O restaurante e todos os dados são fictícios.
- O login do painel é didático. Num sistema real, use um serviço de autenticação pronto (como o Supabase Auth).

## Autoria
João — com um agente de IA, revisado e aprovado por mim.