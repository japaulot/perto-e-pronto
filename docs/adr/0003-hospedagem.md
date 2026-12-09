# ADR 0003 — Hospedagem

Status: aceita (versão 1.0)

## Contexto
O briefing 03 pede um endereço público, acessível pelo celular, com o painel protegido e a possibilidade de voltar rapidamente a uma versão anterior. O site é Next.js (ADR 0001) e o banco já está no Supabase, na região de São Paulo. O projeto é de estudo, com restaurante e dados fictícios.

## Decisão
- Vercel, plano Hobby (gratuito), ligada ao repositório do GitHub.
- Produção = branch main. Cada push na main gera build e deploy automáticos.
- Endereço: o subdomínio gratuito .vercel.app.
- Região das funções: gru1 (São Paulo), perto do banco.
- Variáveis cadastradas à mão no painel da Vercel: as NEXT_PUBLIC_ como Config; SUPABASE_SECRET_KEY como Secret.
- Sem Vercel CLI e sem vercel.json: tudo pelo painel e pelo push.
- Em caso de falha: Instant Rollback (no Hobby, só para a versão imediatamente anterior).

## Alternativas consideradas
- Netlify: parecida e também gratuita para estudo. A Vercel foi escolhida por ser da mesma empresa do Next.js e reconhecer o projeto sem configuração.
- Render ou Railway: bons para servidores, mas os planos gratuitos têm limites de tempo ligado ou de crédito mensal.
- Servidor próprio (VPS): controle total, mas exige cuidar do sistema, do HTTPS e das atualizações. Fora do escopo.
- Plataforma visual (Bubble): hospedagem inclusa na assinatura. É tema de outra semana.

## Consequências
- Positivas: HTTPS automático, deploy a cada push, histórico de versões, rollback em segundos e custo zero para estudo.
- Negativas: o plano Hobby é só para uso pessoal e não comercial — um restaurante real exigiria o plano Pro; o Supabase gratuito pausa depois de uma semana com pouca atividade; passam a ser três contas para cuidar (GitHub, Vercel, Supabase).
- Se o projeto virar comercial, este ADR deve ser revisto com o custo mensal estimado.