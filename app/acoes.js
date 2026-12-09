'use server';

import { validar_reserva } from '../lib/supabase/regras';
import { chamar_funcao } from '../lib/supabase/servidor';

export async function reservar(dados) {
    const { reserva, erros } = validar_reserva(Object.fromEntries(dados));
    if (Object.keys(erros).length) return { erros, mensagem: 'Confira os campos indicados.' };
    try {
        const id = await chamar_funcao('registrar_reserva', { dados_param: reserva }, false);
        if (!id) throw new Error('reserva_nao_confirmada');
        return { sucesso: true, mensagem: 'Sua reserva foi recebida! Em breve entraremos em contato pelo telefone informado.' };
    } catch {
        return { mensagem: 'Não foi possível registrar sua reserva. Seus dados foram mantidos; tente novamente em instantes.' };
    }
}
