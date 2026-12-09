'use client';

import { useState, useTransition } from 'react';
import { mudar_status } from './acoes';
import { status_permitidos } from '../../lib/supabase/regras';

export default function reservas({ reservas: iniciais }) {
    const [lista, definir_lista] = useState(iniciais);
    const [mensagem, definir_mensagem] = useState('');
    const [enviando, iniciar] = useTransition();
    if (!lista.length) return <p role="status">Nenhuma reserva para hoje ou para as próximas datas.</p>;
    return <><p role="status">{mensagem}</p><p className="ajuda-tabela">Deslize a tabela para ver todas as colunas.</p><div className="tabela-container" role="region" aria-label="Reservas, role para ver todas as colunas" tabIndex={0}>
        <table className="tabela-reservas"><caption>Reservas de hoje e futuras</caption><thead><tr>{['Nome', 'Telefone', 'Dia', 'Horário', 'Pessoas', 'Observação', 'Status'].map((titulo) => <th key={titulo} scope="col">{titulo}</th>)}</tr></thead>
            <tbody>{lista.map((reserva) => <tr key={reserva.id}>
                <td>{reserva.nome_cliente}</td><td>{reserva.telefone}</td><td>{reserva.dia_reserva.split('-').reverse().join('/')}</td><td>{reserva.horario_reserva.slice(0, 5)}</td><td>{reserva.quantidade_pessoas}</td><td>{reserva.observacao || '—'}</td>
                <td><label className="somente-leitor" htmlFor={`status-${reserva.id}`}>Status da reserva de {reserva.nome_cliente}</label><select id={`status-${reserva.id}`} value={reserva.status} disabled={enviando} onChange={(evento) => {
                    const novo = evento.target.value;
                    definir_mensagem('Salvando…');
                    iniciar(async () => {
                        try {
                        const resposta = await mudar_status(reserva.id, novo);
                        definir_mensagem(resposta.erro || resposta.sucesso);
                        if (resposta.sucesso) definir_lista((anterior) => anterior.map((item) => item.id === reserva.id ? { ...item, status: novo } : item));
                        } catch (falha) {
                            if (String(falha?.digest || '').startsWith('NEXT_REDIRECT')) throw falha;
                            definir_mensagem('Não foi possível atualizar o status. Tente novamente.');
                        }
                    });
                }}>{status_permitidos.map((status) => <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>)}</select></td>
            </tr>)}</tbody>
        </table>
    </div></>;
}
