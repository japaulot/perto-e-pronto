'use client';

import { useState, useTransition } from 'react';
import { sair } from './acoes';

export default function menu() {
    const [erro, definir_erro] = useState('');
    const [enviando, iniciar] = useTransition();
    return <><nav className="menu-admin" aria-label="Área do dono">
        <a href="/admin">Reservas</a><a href="/admin/cardapio">Cardápio</a><a href="/">Ver site</a>
        <button type="button" className="botao" disabled={enviando} onClick={() => iniciar(async () => {
            try { const resposta = await sair(); definir_erro(resposta?.erro || ''); }
            catch (falha) {
                if (String(falha?.digest || '').startsWith('NEXT_REDIRECT')) throw falha;
                definir_erro('Não foi possível encerrar sua sessão. Tente novamente.');
            }
        })}>{enviando ? 'Saindo…' : 'Sair'}</button>
    </nav><p role="status" className="erro">{erro}</p></>;
}
