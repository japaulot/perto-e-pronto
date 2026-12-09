import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { chamar_funcao } from './servidor';
import { uuid_valido } from './regras';

export const nome_cookie = 'sessao_perto_pronto';

export async function exigir_sessao() {
    const codigo = (await cookies()).get(nome_cookie)?.value;
    if (!/^[0-9a-f]{64}$/.test(codigo || '')) redirect('/admin/login');
    let usuario;
    try { usuario = await chamar_funcao('verificar_sessao', { codigo_param: codigo }); }
    catch { redirect('/admin/login?aviso=indisponivel'); }
    if (!uuid_valido(usuario)) redirect('/admin/login');
    return codigo;
}
