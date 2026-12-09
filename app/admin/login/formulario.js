'use client';

import { useState, useTransition } from 'react';
import { entrar } from '../acoes';

export default function formulario() {
    const [erro, definir_erro] = useState('');
    const [enviando, iniciar] = useTransition();
    function enviar(evento) {
        evento.preventDefault();
        const dados = new FormData(evento.currentTarget);
        definir_erro('');
        iniciar(async () => {
            try { const resposta = await entrar(dados); definir_erro(resposta?.erro || ''); }
            catch (falha) {
                if (String(falha?.digest || '').startsWith('NEXT_REDIRECT')) throw falha;
                definir_erro('E-mail ou senha inválidos');
            }
        });
    }
    return <form onSubmit={enviar} aria-busy={enviando}>
        <div className="campo"><label htmlFor="email">E-mail</label><input type="email" name="email" id="email" autoComplete="username" required /></div>
        <div className="campo"><label htmlFor="senha">Senha</label><input type="password" name="senha" id="senha" autoComplete="current-password" required /></div>
        <button type="submit" className="botao" disabled={enviando}>{enviando ? 'Entrando…' : 'Entrar'}</button>
        <p role="status" className="erro">{erro}</p>
    </form>;
}
