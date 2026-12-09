// Dias de calendário do restaurante, sem deslocar a data escolhida para UTC.
export function data_hoje(agora = new Date()) {
    const partes = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(agora);
    const valor = (tipo) => partes.find((parte) => parte.type === tipo).value;
    return `${valor('year')}-${valor('month')}-${valor('day')}`;
}

export function data_valida(dia) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dia || '')) return false;
    const data = new Date(`${dia}T12:00:00Z`);
    return !Number.isNaN(data.getTime()) && data.toISOString().slice(0, 10) === dia;
}

export function somar_dias(dia, quantidade) {
    const data = new Date(`${dia}T12:00:00Z`);
    data.setUTCDate(data.getUTCDate() + quantidade);
    return data.toISOString().slice(0, 10);
}

export function horarios_do_dia(dia) {
    if (!data_valida(dia)) return [];
    const semana = new Date(`${dia}T12:00:00Z`).getUTCDay();
    if (semana === 1) return [];
    const periodos = semana === 0 ? [[690, 870]] : [[690, 870], [1110, 1320]];
    return periodos.flatMap(([inicio, fim]) => {
        const horarios = [];
        for (let minuto = inicio; minuto <= fim; minuto += 30) {
            horarios.push(`${String(Math.floor(minuto / 60)).padStart(2, '0')}:${String(minuto % 60).padStart(2, '0')}`);
        }
        return horarios;
    });
}

export function validar_reserva(dados, hoje = data_hoje()) {
    const texto = (nome) => typeof dados[nome] === 'string' ? dados[nome].trim() : '';
    const reserva = {
        nome_cliente: texto('nome'), telefone: texto('telefone'), dia_reserva: texto('dia'),
        horario_reserva: texto('horario'), quantidade_pessoas: Number(texto('pessoas')),
        observacao: texto('observacao'),
    };
    const erros = {};
    if (!reserva.nome_cliente) erros.nome = 'Informe seu nome.';
    if (!reserva.telefone) erros.telefone = 'Informe seu telefone.';
    const dia = reserva.dia_reserva;
    if (!data_valida(dia)) erros.dia = 'Informe uma data válida.';
    else if (dia <= hoje) erros.dia = 'A reserva é só a partir de amanhã.';
    else if (dia > somar_dias(hoje, 30)) erros.dia = 'Máximo de 30 dias de antecedência.';
    else if (horarios_do_dia(dia).length === 0) erros.dia = 'Segunda-feira o restaurante está fechado.';
    if (!horarios_do_dia(dia).includes(reserva.horario_reserva)) erros.horario = 'Escolha um horário disponível para esse dia.';
    if (!/^\d+$/.test(texto('pessoas')) || !Number.isInteger(reserva.quantidade_pessoas) || reserva.quantidade_pessoas < 1) {
        erros.pessoas = 'Informe uma quantidade inteira de pessoas, a partir de 1.';
    } else if (reserva.quantidade_pessoas > 5) {
        erros.pessoas = 'Mesa para até 5 pessoas. Mais que isso, ligue: (11) 4022-8922.';
    }
    if (Array.from(reserva.observacao).length > 200) erros.observacao = 'Use no máximo 200 caracteres.';
    return { reserva, erros };
}

export const status_permitidos = ['pendente', 'confirmada', 'cancelada', 'compareceu'];

export function ordenar_cardapio(categorias, pratos) {
    // Mantém a ordem do briefing mesmo quando todos os registros foram criados juntos.
    const ordem = ['Entradas', 'Pratos', 'Sobremesas', 'Bebidas'];
    const posicao = (nome) => ordem.includes(nome) ? ordem.indexOf(nome) : ordem.length;
    const organizadas = [...categorias].sort((a, b) => posicao(a.nome) - posicao(b.nome));
    const categoria = (id) => organizadas.findIndex((item) => item.id === id);
    return { categorias: organizadas, pratos: [...pratos].sort((a, b) => categoria(a.categoria_id) - categoria(b.categoria_id)) };
}

export function uuid_valido(valor) {
    return typeof valor === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(valor);
}
