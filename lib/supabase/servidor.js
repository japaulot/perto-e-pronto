import 'server-only';
import { ordenar_cardapio } from './regras';

// A chave vai apenas no cabeçalho apikey; as chaves novas não são JWTs.
async function consultar(caminho, parametros, privado = false) {
    const endereco = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const chave = privado ? process.env.SUPABASE_SECRET_KEY : process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    const prefixo = privado ? 'sb_secret_' : 'sb_publishable_';
    if (!endereco || !chave?.startsWith(prefixo)) throw new Error('configuracao_indisponivel');
    const resposta = await fetch(`${endereco.replace(/\/$/, '')}/rest/v1/${caminho}`, {
        method: parametros === undefined ? 'GET' : 'POST',
        headers: { apikey: chave, 'Content-Type': 'application/json' },
        body: parametros === undefined ? undefined : JSON.stringify(parametros),
        cache: 'no-store', signal: AbortSignal.timeout(12000),
    });
    // Não registrar respostas de banco: podem conter dados pessoais ou credenciais.
    if (!resposta.ok) throw new Error('banco_indisponivel');
    return resposta.status === 204 ? null : resposta.json();
}

export function chamar_funcao(nome, parametros, privado = true) {
    return consultar(`rpc/${nome}`, parametros, privado);
}

export async function carregar_cardapio() {
    try {
        const [categorias, pratos] = await Promise.all([
            consultar('categorias?select=id,nome&order=criado_em.asc,nome.asc'),
            consultar('pratos?select=id,categoria_id,nome,descricao,preco,destaque,tem_hoje,foto&order=criado_em.asc,nome.asc'),
        ]);
        return { ...ordenar_cardapio(categorias, pratos), erro: '' };
    } catch {
        return { categorias: [], pratos: [], erro: 'Não foi possível carregar o cardápio. Tente atualizar a página em instantes.' };
    }
}
