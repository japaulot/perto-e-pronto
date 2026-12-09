'use client';

import { useState, useTransition } from 'react';
import { Cartao } from '../../site';
import { mudar_disponibilidade } from '../acoes';

export default function pratos({ cardapio }) {
    const [lista, definir_lista] = useState(cardapio.pratos);
    const [mensagem, definir_mensagem] = useState('');
    const [enviando, iniciar] = useTransition();
    return <><p role="status">{mensagem}</p>{!lista.length && <p>Nenhum prato cadastrado.</p>}
        <div className="grid-cardapio">{lista.map((prato) => <Cartao key={prato.id} prato={prato} categoria={cardapio.categorias.find((item) => item.id === prato.categoria_id)?.nome}>
            <label className="controle-disponibilidade"><input type="checkbox" checked={prato.tem_hoje} disabled={enviando} onChange={(evento) => {
                const disponivel = evento.target.checked;
                definir_mensagem('Salvando…');
                iniciar(async () => {
                    try {
                    const resposta = await mudar_disponibilidade(prato.id, disponivel);
                    definir_mensagem(resposta.erro || resposta.sucesso);
                    if (resposta.sucesso) definir_lista((anterior) => anterior.map((item) => item.id === prato.id ? { ...item, tem_hoje: disponivel } : item));
                    } catch (falha) {
                        if (String(falha?.digest || '').startsWith('NEXT_REDIRECT')) throw falha;
                        definir_mensagem('Não foi possível atualizar o prato. Tente novamente.');
                    }
                });
            }} /> Disponível hoje: {prato.nome}</label>
        </Cartao>)}</div>
    </>;
}
