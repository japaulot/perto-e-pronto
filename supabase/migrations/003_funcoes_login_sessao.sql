-- Revisada antes da primeira aplicação: funções privadas e transação única.
BEGIN;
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

REVOKE ALL ON FUNCTION public.verificar_login(text, text), public.criar_sessao(uuid),
    public.verificar_sessao(text), public.encerrar_sessao(text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.verificar_login(text, text), public.criar_sessao(uuid),
    public.verificar_sessao(text), public.encerrar_sessao(text) TO service_role;
COMMIT;
