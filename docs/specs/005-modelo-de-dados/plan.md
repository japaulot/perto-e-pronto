# Plano — Spec 005: Modelo de dados

## Objetivo desta spec

Definir o modelo de dados do banco PostgreSQL (Supabase) que suporta cardápio, reservas, login do painel e sessões, com as regras de negócio que o banco consegue garantir via restrições.

## Escopo desta spec

- Tabelas: categorias, pratos, reservas, usuarios, sessoes
- Relacionamentos: 1:N (categorias → pratos, usuarios → sessoes)
- Restrições de banco: PK, FK, UNIQUE, NOT NULL, CHECK
- RLS (Row Level Security) e policies para visitante (anon) e dono (authenticated)
- Dados iniciais (seed): categorias, pratos do briefing, usuário inicial dono@cantina.exemplo
- Cria migration de estrutura: supabase/migrations/001_estrutura_modelo_de_dados.sql
- Cria migration de seed: supabase/migrations/002_seed_dados_iniciais.sql

## Fora do escopo desta spec

- Criação de arquivos de migration SQL (será feito depois, com aprovação)
- Implementação de server actions, rotas ou componentes do Next.js
- Criação de funções de banco para login (será especificado em outra spec)
- Publicação do site na Vercel
