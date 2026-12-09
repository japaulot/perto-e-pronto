-- Integração 0.2: funções limitadas e sessão conferida em cada operação privada.
-- Não altera migrations anteriores. Aplicar somente após prévia e aprovação.
BEGIN;

CREATE SCHEMA IF NOT EXISTS extensions;
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

ALTER TABLE public.categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pratos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessoes ENABLE ROW LEVEL SECURITY;

-- A sessão didática não transforma o visitante em authenticated do Supabase Auth.
DROP POLICY IF EXISTS "Dono gerencia categorias" ON public.categorias;
DROP POLICY IF EXISTS "Dono gerencia pratos" ON public.pratos;
DROP POLICY IF EXISTS "Dono gerencia reservas" ON public.reservas;
DROP POLICY IF EXISTS "Dono gerencia usuarios" ON public.usuarios;
DROP POLICY IF EXISTS "Dono gerencia sessoes" ON public.sessoes;
DROP POLICY IF EXISTS "Visitante pode ler categorias" ON public.categorias;
DROP POLICY IF EXISTS "Visitante pode ler pratos" ON public.pratos;

REVOKE ALL ON public.categorias, public.pratos, public.reservas, public.usuarios, public.sessoes
    FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON public.categorias, public.pratos TO anon, authenticated, service_role;
CREATE POLICY "Leitura publica de categorias" ON public.categorias FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Leitura publica de pratos" ON public.pratos FOR SELECT TO anon, authenticated USING (true);

-- NOT VALID protege novas escritas sem apagar nem reescrever reservas antigas.
ALTER TABLE public.reservas ADD CONSTRAINT reservas_nome_preenchido CHECK (length(btrim(nome_cliente)) > 0) NOT VALID;
ALTER TABLE public.reservas ADD CONSTRAINT reservas_telefone_preenchido CHECK (length(btrim(telefone)) > 0) NOT VALID;
ALTER TABLE public.reservas ADD CONSTRAINT reservas_observacao_curta CHECK (observacao IS NULL OR char_length(observacao) <= 200) NOT VALID;
ALTER TABLE public.reservas ADD CONSTRAINT reservas_dia_aberto CHECK (extract(isodow FROM dia_reserva) <> 1) NOT VALID;
ALTER TABLE public.reservas ADD CONSTRAINT reservas_horario_permitido CHECK (
    extract(second FROM horario_reserva) = 0
    AND extract(minute FROM horario_reserva) IN (0, 30)
    AND (horario_reserva BETWEEN time '11:30' AND time '14:30'
        OR (extract(isodow FROM dia_reserva) BETWEEN 2 AND 6
            AND horario_reserva BETWEEN time '18:30' AND time '22:00'))
) NOT VALID;

CREATE OR REPLACE FUNCTION public.verificar_login(email_param text, senha_param text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE usuario_encontrado uuid; schema_criptografia text;
BEGIN
    SELECT n.nspname INTO schema_criptografia
    FROM pg_catalog.pg_extension e JOIN pg_catalog.pg_namespace n ON n.oid = e.extnamespace
    WHERE e.extname = 'pgcrypto';
    -- Usa o schema real da extensão, inclusive em projetos onde ela já existia.
    EXECUTE pg_catalog.format(
        'SELECT u.id FROM public.usuarios u WHERE u.email = $1 AND u.senha_hash = %I.crypt($2, u.senha_hash)',
        schema_criptografia
    ) INTO usuario_encontrado USING btrim(email_param), senha_param;
    RETURN usuario_encontrado;
END;
$$;

CREATE OR REPLACE FUNCTION public.criar_sessao(usuario_id_param uuid)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE codigo text;
BEGIN
    IF NOT EXISTS (SELECT 1 FROM public.usuarios u WHERE u.id = usuario_id_param) THEN
        RAISE EXCEPTION 'Usuario invalido' USING ERRCODE = '22023';
    END IF;
    codigo := replace(pg_catalog.gen_random_uuid()::text || pg_catalog.gen_random_uuid()::text, '-', '');
    INSERT INTO public.sessoes (usuario_id, codigo_aleatorio, expira_em)
    VALUES (usuario_id_param, codigo, now() + interval '8 hours');
    RETURN codigo;
END;
$$;

CREATE OR REPLACE FUNCTION public.verificar_sessao(codigo_param text)
RETURNS uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
    SELECT s.usuario_id FROM public.sessoes s
    WHERE codigo_param ~ '^[0-9a-f]{64}$' AND s.codigo_aleatorio = codigo_param AND s.expira_em > now();
$$;

CREATE OR REPLACE FUNCTION public.encerrar_sessao(codigo_param text)
RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = '' AS $$
    DELETE FROM public.sessoes s WHERE s.codigo_aleatorio = codigo_param;
$$;

CREATE FUNCTION public.registrar_reserva(dados_param jsonb)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
    dia date; horario time; pessoas integer; identificador uuid;
    hoje date := (now() AT TIME ZONE 'America/Sao_Paulo')::date;
BEGIN
    IF jsonb_typeof(dados_param) IS DISTINCT FROM 'object'
       OR nullif(btrim(dados_param->>'nome_cliente'), '') IS NULL
       OR nullif(btrim(dados_param->>'telefone'), '') IS NULL
       OR coalesce(dados_param->>'dia_reserva', '') !~ '^\d{4}-\d{2}-\d{2}$'
       OR coalesce(dados_param->>'horario_reserva', '') !~ '^\d{2}:\d{2}$'
       OR coalesce(dados_param->>'quantidade_pessoas', '') !~ '^[1-5]$'
       OR char_length(coalesce(dados_param->>'observacao', '')) > 200 THEN
        RAISE EXCEPTION 'Reserva invalida' USING ERRCODE = '22023';
    END IF;
    dia := (dados_param->>'dia_reserva')::date;
    horario := (dados_param->>'horario_reserva')::time;
    pessoas := (dados_param->>'quantidade_pessoas')::integer;
    -- Checagem no momento da chamada, sem CHECK dependente da data de hoje.
    -- A função pública também deve rejeitar chamadas diretas fora das regras.
    IF dia <= hoje OR dia > hoje + 30 OR extract(isodow FROM dia) = 1
       OR extract(second FROM horario) <> 0 OR extract(minute FROM horario) NOT IN (0, 30)
       OR NOT (horario BETWEEN time '11:30' AND time '14:30'
           OR (extract(isodow FROM dia) BETWEEN 2 AND 6 AND horario BETWEEN time '18:30' AND time '22:00')) THEN
        RAISE EXCEPTION 'Reserva invalida' USING ERRCODE = '22023';
    END IF;
    INSERT INTO public.reservas (nome_cliente, telefone, dia_reserva, horario_reserva, quantidade_pessoas, observacao, status)
    VALUES (btrim(dados_param->>'nome_cliente'), btrim(dados_param->>'telefone'), dia, horario, pessoas,
        nullif(btrim(dados_param->>'observacao'), ''), 'pendente') RETURNING id INTO identificador;
    RETURN identificador;
END;
$$;

CREATE FUNCTION public.listar_reservas(codigo_param text)
RETURNS SETOF public.reservas LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
    IF public.verificar_sessao(codigo_param) IS NULL THEN
        RAISE EXCEPTION 'Sessao invalida' USING ERRCODE = '42501';
    END IF;
    RETURN QUERY SELECT r.* FROM public.reservas r
        WHERE r.dia_reserva >= (now() AT TIME ZONE 'America/Sao_Paulo')::date
        ORDER BY r.dia_reserva, r.horario_reserva, r.criado_em;
END;
$$;

CREATE FUNCTION public.alterar_status_reserva(codigo_param text, reserva_id_param uuid, status_param text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
    IF public.verificar_sessao(codigo_param) IS NULL THEN
        RAISE EXCEPTION 'Sessao invalida' USING ERRCODE = '42501';
    END IF;
    IF status_param IS NULL OR status_param NOT IN ('pendente', 'confirmada', 'cancelada', 'compareceu') THEN
        RAISE EXCEPTION 'Status invalido' USING ERRCODE = '22023';
    END IF;
    UPDATE public.reservas SET status = status_param WHERE id = reserva_id_param;
    RETURN FOUND;
END;
$$;

CREATE FUNCTION public.alterar_disponibilidade_prato(codigo_param text, prato_id_param uuid, tem_hoje_param boolean)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
    IF public.verificar_sessao(codigo_param) IS NULL THEN
        RAISE EXCEPTION 'Sessao invalida' USING ERRCODE = '42501';
    END IF;
    IF tem_hoje_param IS NULL THEN RAISE EXCEPTION 'Disponibilidade invalida' USING ERRCODE = '22023'; END IF;
    UPDATE public.pratos SET tem_hoje = tem_hoje_param WHERE id = prato_id_param;
    RETURN FOUND;
END;
$$;

-- Funções novas recebem EXECUTE de PUBLIC por padrão: revogação obrigatória.
REVOKE ALL ON FUNCTION public.verificar_login(text, text), public.criar_sessao(uuid),
    public.verificar_sessao(text), public.encerrar_sessao(text), public.listar_reservas(text),
    public.alterar_status_reserva(text, uuid, text), public.alterar_disponibilidade_prato(text, uuid, boolean),
    public.registrar_reserva(jsonb) FROM PUBLIC, anon, authenticated, service_role;

GRANT EXECUTE ON FUNCTION public.registrar_reserva(jsonb) TO anon;
GRANT EXECUTE ON FUNCTION public.verificar_login(text, text), public.criar_sessao(uuid),
    public.verificar_sessao(text), public.encerrar_sessao(text), public.listar_reservas(text),
    public.alterar_status_reserva(text, uuid, text), public.alterar_disponibilidade_prato(text, uuid, boolean)
    TO service_role;

NOTIFY pgrst, 'reload schema';
COMMIT;
