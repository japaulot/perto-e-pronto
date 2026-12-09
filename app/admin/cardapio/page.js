import { exigir_sessao } from '../../../lib/supabase/sessao';
import { carregar_cardapio } from '../../../lib/supabase/servidor';
import Menu from '../menu';
import Pratos from './pratos';

export const dynamic = 'force-dynamic';

export default async function pagina() {
    await exigir_sessao();
    const cardapio = await carregar_cardapio();
    return <main className="container pagina-admin"><Menu /><h1>Cardápio</h1><p>Marque os pratos disponíveis hoje.</p>
        {cardapio.erro ? <p role="status" className="erro">{cardapio.erro}</p> : <Pratos cardapio={cardapio} />}
    </main>;
}
