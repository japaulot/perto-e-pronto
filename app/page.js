import { carregar_cardapio } from '../lib/supabase/servidor';
import { data_hoje } from '../lib/supabase/regras';
import Site from './site';

export const dynamic = 'force-dynamic';

export default async function pagina() {
    const cardapio = await carregar_cardapio();
    return <Site cardapio={cardapio} hoje={data_hoje()} />;
}
