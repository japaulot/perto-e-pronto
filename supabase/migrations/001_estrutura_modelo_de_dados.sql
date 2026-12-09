-- Migration: 001_estrutura_modelo_de_dados
-- Cria as tabelas do modelo de dados do Perto e Pronto
-- Ativa RLS, cria policies e concede GRANTs explícitos

-- Extensão para hash de senha (bcrypt via pgcrypto)
BEGIN;
CREATE SCHEMA IF NOT EXISTS extensions;
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

-- Tabela: categorias
CREATE TABLE categorias (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    nome text NOT NULL UNIQUE,
    criado_em timestamptz NOT NULL DEFAULT now()
);

-- Tabela: pratos
CREATE TABLE pratos (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    categoria_id uuid NOT NULL REFERENCES categorias(id),
    nome text NOT NULL,
    descricao text NOT NULL,
    preco numeric(10,2) NOT NULL CHECK (preco >= 0),
    destaque text,
    tem_hoje boolean NOT NULL DEFAULT true,
    foto text NOT NULL,
    criado_em timestamptz NOT NULL DEFAULT now()
);

-- Tabela: reservas
CREATE TABLE reservas (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    nome_cliente text NOT NULL,
    telefone text NOT NULL,
    dia_reserva date NOT NULL,
    horario_reserva time NOT NULL,
    quantidade_pessoas integer NOT NULL CHECK (quantidade_pessoas >= 1 AND quantidade_pessoas <= 5),
    observacao text,
    status text NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente','confirmada','cancelada','compareceu')),
    criado_em timestamptz NOT NULL DEFAULT now()
);

-- Tabela: usuarios (painel do dono)
CREATE TABLE usuarios (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email text NOT NULL UNIQUE,
    senha_hash text NOT NULL,
    criado_em timestamptz NOT NULL DEFAULT now()
);

-- Tabela: sessoes (login do painel)
CREATE TABLE sessoes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id uuid NOT NULL REFERENCES usuarios(id),
    codigo_aleatorio text NOT NULL UNIQUE,
    expira_em timestamptz NOT NULL,
    criado_em timestamptz NOT NULL DEFAULT now()
);

-- Ativar RLS em todas as tabelas
ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE pratos ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservas ENABLE ROW LEVEL SECURITY;
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessoes ENABLE ROW LEVEL SECURITY;

-- Policies: categorias
CREATE POLICY "Visitante pode ler categorias" ON categorias
    FOR SELECT TO anon, authenticated USING (true);

-- Policies: pratos
CREATE POLICY "Visitante pode ler pratos" ON pratos
    FOR SELECT TO anon, authenticated USING (true);

-- GRANTs explícitos
REVOKE ALL ON categorias, pratos, reservas, usuarios, sessoes FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON categorias, pratos TO anon, authenticated, service_role;
-- Dados pessoais e escritas só serão acessíveis pelas funções limitadas.
COMMIT;
