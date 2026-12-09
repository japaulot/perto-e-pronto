import { exigir_sessao } from '../../lib/supabase/sessao';
import { chamar_funcao } from '../../lib/supabase/servidor';
import Menu from './menu';
import Reservas from './reservas';

export const dynamic = 'force-dynamic';

export default async function pagina() {
    const codigo = await exigir_sessao();
    let reservas = [], erro = '';
    try { reservas = await chamar_funcao('listar_reservas', { codigo_param: codigo }); }
    catch { erro = 'Não foi possível carregar as reservas. Atualize a página em instantes.'; }
    return <main className="container pagina-admin"><Menu /><h1>Reservas</h1><p>Reservas de hoje e das próximas datas.</p>
        {erro ? <p role="status" className="erro">{erro}</p> : <Reservas reservas={reservas} />}
    </main>;
}
