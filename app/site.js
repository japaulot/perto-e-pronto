'use client';

import { useRef, useState, useTransition } from 'react';
import { horarios_do_dia, somar_dias } from '../lib/supabase/regras';
import { reservar } from './acoes';

export function foto_local(caminho) {
    return /^imagens\/[a-z0-9_/-]+\.(jpg|jpeg|png)$/i.test(caminho || '') && !caminho.includes('..') ? `/${caminho}` : null;
}

export function Cartao({ prato, categoria, children }) {
    const foto = foto_local(prato.foto);
    return <article className={`cardapio-card${prato.tem_hoje ? '' : ' indisponivel'}`}>
        {foto && <img src={foto} alt={`Foto do prato ${prato.nome}`} className="cardapio-foto" />}
        <div className="cardapio-conteudo">
            <span className="categoria">{categoria}</span>
            <h3 className="nome-prato">{prato.nome}</h3>
            {prato.destaque && prato.destaque !== '—' && <span className="destaque">{prato.destaque}</span>}
            <p className="descricao-prato">{prato.descricao}</p>
            <p className="preco-prato">{Number(prato.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
            {!prato.tem_hoje && <span className="indisponivel-label">Indisponível hoje</span>}
            {children}
        </div>
    </article>;
}

function Formulario({ hoje }) {
    const [dia, definir_dia] = useState('');
    const [resultado, definir_resultado] = useState({});
    const [enviando, iniciar] = useTransition();
    const em_andamento = useRef(false);

    function enviar(evento) {
        evento.preventDefault();
        if (em_andamento.current) return;
        em_andamento.current = true;
        definir_resultado({});
        const formulario = evento.currentTarget;
        iniciar(async () => { try {
            const resposta = await reservar(new FormData(formulario));
            definir_resultado(resposta);
            if (resposta.sucesso) { formulario.reset(); definir_dia(''); }
            else if (resposta.erros) formulario.querySelector(`[name="${Object.keys(resposta.erros)[0]}"]`)?.focus();
        } catch {
            definir_resultado({ mensagem: 'Não foi possível enviar a reserva. Seus dados foram mantidos; tente novamente.' });
        } finally {
            em_andamento.current = false;
        }
        });
    }

    function erro(nome) {
        return <span className="erro" id={`erro-${nome}`}>{resultado.erros?.[nome]}</span>;
    }
    const acessibilidade = (nome) => ({ 'aria-describedby': `erro-${nome}`, 'aria-invalid': Boolean(resultado.erros?.[nome]) });

    return <form id="form-reserva" onSubmit={enviar} noValidate aria-busy={enviando}>
        <p className="aviso-dados">Guardamos seu nome e telefone somente para tratar da sua reserva. A observação é opcional.</p>
        <div className="campo"><label htmlFor="nome">Nome *</label><input id="nome" name="nome" autoComplete="name" required {...acessibilidade('nome')} />{erro('nome')}</div>
        <div className="campo"><label htmlFor="telefone">Telefone *</label><input id="telefone" name="telefone" type="tel" autoComplete="tel" required {...acessibilidade('telefone')} />{erro('telefone')}</div>
        <div className="campo"><label htmlFor="dia">Dia *</label><input id="dia" name="dia" type="date" min={somar_dias(hoje, 1)} max={somar_dias(hoje, 30)} value={dia} onChange={(evento) => definir_dia(evento.target.value)} required {...acessibilidade('dia')} />{erro('dia')}</div>
        <div className="campo"><label htmlFor="horario">Horário *</label><select id="horario" name="horario" key={dia} required {...acessibilidade('horario')}><option value="">Escolha um horário</option>{horarios_do_dia(dia).map((horario) => <option key={horario}>{horario}</option>)}</select>{erro('horario')}</div>
        <div className="campo"><label htmlFor="pessoas">Quantas pessoas *</label><input id="pessoas" name="pessoas" type="number" min="1" max="5" step="1" required {...acessibilidade('pessoas')} />{erro('pessoas')}</div>
        <div className="campo"><label htmlFor="observacao">Observação (opcional, até 200 caracteres)</label><textarea id="observacao" name="observacao" maxLength={200} rows={3} {...acessibilidade('observacao')} />{erro('observacao')}</div>
        <button type="submit" className="botao botao-grande" disabled={enviando}>{enviando ? 'Enviando…' : 'Reservar mesa'}</button>
        <p className={resultado.sucesso ? 'sucesso' : 'erro'} role="status" aria-live="polite">{resultado.mensagem}</p>
    </form>;
}

export default function site({ cardapio, hoje }) {
    const [menu_aberto, definir_menu] = useState(false);
    const [categoria, definir_categoria] = useState('Todas');
    const categorias = cardapio.categorias;
    const pratos = cardapio.pratos.filter((prato) => categoria === 'Todas' || prato.categoria_id === categoria);

    return <>
        <a className="pular-conteudo" href="#inicio">Pular para o conteúdo</a>
        <header className="cabecalho"><div className="container">
            <img src="/imagens/logo.png" alt="Logo Perto e Pronto" className="logo" width="100" height="50" />
            <nav className="menu" aria-label="Menu principal">
                <button type="button" className="btn-menu" aria-label={menu_aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu_aberto} aria-controls="menu-principal" onClick={() => definir_menu(!menu_aberto)}>☰</button>
                <ul id="menu-principal" className={`lista-menu${menu_aberto ? ' active' : ''}`} onClick={() => definir_menu(false)}>
                    <li><a href="#inicio">Início</a></li><li><a href="#sobre">Sobre</a></li><li><a href="#cardapio">Cardápio</a></li><li><a href="#reservas">Reservas</a></li><li><a href="#contato">Contato e horários</a></li><li><a href="/admin/login">Área do dono</a></li>
                </ul>
            </nav>
        </div></header>
        <main>
            <section id="inicio" className="inicio"><div className="container">
                <h1>Perto e Pronto</h1><p className="frase-casa">Fast Food, entregas rapidas!</p>
                <img src="/imagens/hero.jpg" alt="Salão do restaurante Perto e Pronto" className="foto-hero" />
                <div><a href="#reservas" className="botao">Reservar mesa</a></div>
            </div></section>
            <section id="sobre" className="sobre"><div className="container"><h2>Sobre a casa</h2><p>A Perto e Pronto é um restaurante pequeno de bairro, no Centro, com comida caseira e clientes fiéis da vizinhança.</p></div></section>
            <section id="cardapio" className="cardapio"><div className="container">
                <h2>Cardápio</h2>
                {cardapio.erro ? <p role="status" className="erro">{cardapio.erro}</p> : <>
                    <div className="filtros" aria-label="Filtrar por categoria">
                        {[{ id: 'Todas', nome: 'Todas' }, ...categorias].map((item) => <button type="button" key={item.id} className={`pilula${categoria === item.id ? ' ativo' : ''}`} aria-pressed={categoria === item.id} onClick={() => definir_categoria(item.id)}>{item.nome}</button>)}
                    </div>
                    <div id="grid-cardapio" className="grid-cardapio">{pratos.map((prato) => <Cartao key={prato.id} prato={prato} categoria={categorias.find((item) => item.id === prato.categoria_id)?.nome} />)}</div>
                    {!pratos.length && <p role="status">Nenhum prato cadastrado nesta categoria.</p>}
                </>}
            </div></section>
            <div className="duplo">
                <section id="reservas" className="reservas"><div className="container"><h2>Reservas</h2><Formulario hoje={hoje} /></div></section>
                <section id="contato" className="contato"><div className="container"><h2>Contato e horários</h2>
                    <img src="/imagens/ambiente.jpg" alt="Ambiente do restaurante Perto e Pronto" className="foto-ambiente" />
                    <div className="contato-info"><p><strong>Endereço:</strong> Rua das Laranjeiras, 120 — Centro.</p><p><strong>Telefone:</strong> <a href="tel:+551140228922">(11) 4022-8922</a>.</p>
                        <div className="horarios"><p><strong>Segunda:</strong> fechado.</p><p><strong>Terça a sexta:</strong> 11h30–15h e 18h30–23h.</p><p><strong>Sábado:</strong> 11h30–23h.</p><p><strong>Domingo:</strong> 11h30–16h.</p></div>
                    </div>
                </div></section>
            </div>
        </main>
        <footer className="rodape"><div className="container"><p>© Perto e Pronto — Rua das Laranjeiras, 120 — Centro.</p></div></footer>
    </>;
}
