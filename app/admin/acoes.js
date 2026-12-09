'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { chamar_funcao } from '../../lib/supabase/servidor';
import { exigir_sessao, nome_cookie } from '../../lib/supabase/sessao';
import { status_permitidos, uuid_valido } from '../../lib/supabase/regras';

export async function entrar(dados) {
    const email = String(dados.get('email') || '').trim();
    // Não remover espaços da senha: eles podem fazer parte dela.
    const senha = String(dados.get('senha') || '');
    if (!email || !senha) return { erro: 'E-mail ou senha inválidos' };
    let codigo;
    try {
        const usuario = await chamar_funcao('verificar_login', { email_param: email, senha_param: senha });
        if (!uuid_valido(usuario)) return { erro: 'E-mail ou senha inválidos' };
        codigo = await chamar_funcao('criar_sessao', { usuario_id_param: usuario });
        if (!/^[0-9a-f]{64}$/.test(codigo || '')) throw new Error('sessao_invalida');
    } catch {
        return { erro: 'E-mail ou senha inválidos' };
    }
    (await cookies()).set(nome_cookie, codigo, {
        httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production',
        path: '/', maxAge: 8 * 60 * 60,
    });
    redirect('/admin');
}

export async function sair() {
    const codigo = await exigir_sessao();
    try { await chamar_funcao('encerrar_sessao', { codigo_param: codigo }); }
    catch { return { erro: 'Não foi possível encerrar sua sessão. Tente novamente.' }; }
    (await cookies()).delete(nome_cookie);
    redirect('/admin/login');
}

export async function mudar_status(id, status) {
    const codigo = await exigir_sessao();
    if (!uuid_valido(id) || !status_permitidos.includes(status)) return { erro: 'Status de reserva inválido.' };
    try {
        const alterou = await chamar_funcao('alterar_status_reserva', { codigo_param: codigo, reserva_id_param: id, status_param: status });
        if (!alterou) return { erro: 'Reserva não encontrada.' };
        revalidatePath('/admin');
        return { sucesso: 'Status da reserva atualizado.' };
    } catch { return { erro: 'Não foi possível atualizar o status. Tente novamente.' }; }
}

export async function mudar_disponibilidade(id, disponivel) {
    const codigo = await exigir_sessao();
    if (!uuid_valido(id) || typeof disponivel !== 'boolean') return { erro: 'Disponibilidade inválida.' };
    try {
        const alterou = await chamar_funcao('alterar_disponibilidade_prato', { codigo_param: codigo, prato_id_param: id, tem_hoje_param: disponivel });
        if (!alterou) return { erro: 'Prato não encontrado.' };
        revalidatePath('/');
        revalidatePath('/admin/cardapio');
        return { sucesso: 'Disponibilidade atualizada.' };
    } catch { return { erro: 'Não foi possível atualizar o prato. Tente novamente.' }; }
}
