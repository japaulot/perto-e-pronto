# Sessão 03 — Histórico

Data: 02/12/2026

## Objetivo da sessão

Implementar a spec 002 (Cardápio digital): criar js/cardapio.js com os 8 pratos do briefing, renderizar cartões na seção Cardápio do index.html, implementar filtro por categoria em pílulas e adicionar os estilos CSS correspondentes.

## Specs trabalhadas (e o status de cada uma)

- Spec 001 — Landing page: aprovada, implementada (testes pendentes de execução no navegador)
- Spec 002 — Cardápio digital: aprovada, implementada (testes pendentes de execução no navegador)
- Spec 003 — Reserva de mesa: aprovada, implementada (testes pendentes de execução no navegador)
- Spec 004 — Selo Novidade: rascunho (não iniciada, não implementada nesta sessão)

## O que foi feito

1. Criação de js/cardapio.js: array de objetos com os 8 pratos exatamente conforme docs/briefing.md (categoria, nome, descricao, preco, destaque, temHoje, foto). Somente dados, sem comportamento.
2. Atualização de index.html: substituiu o placeholder "Em breve" da seção Cardápio por pílulas de filtro (Todas, Entradas, Pratos, Sobremesas, Bebidas) e container #grid-cardapio. Adicionado <script src="js/cardapio.js"></script> antes de js/app.js.
3. Atualização de js/app.js: adicionada lógica de renderização dos cartões (criarCardapioCard, renderizarCardapio), formatação de preço em R$ com vírgula decimal, filtro por categoria ao clicar nas pílulas e render inicial com todas as categorias.
4. Atualização de css/estilos.css: adicionados estilos para .filtros, .pilula (incluindo estado ativo com cor #b5452b), .grid-cardapio (grid responsivo), .cardapio-card (foto 4:3, borda arredondada, sombra suave), .cardapio-card.indisponivel (opacidade reduzida e borda terracota), .cardapio-foto, .categoria, .nome-prato (serifa), .destaque, .descricao-prato, .preco-prato, .indisponivel-label.
5. Marcação das 9 tarefas de implementação do tasks.md da spec 002 como [x].
6. Registro do roteiro de teste no tasks.md da spec 002 (14 itens, execução pendente no navegador).

## Arquivos criados ou alterados

Criados:
- js/cardapio.js
- docs/historico/sessao-03.md

Alterados:
- index.html — seção Cardápio com pílulas de filtro e container de cartões; carregamento de js/cardapio.js
- js/app.js — renderização de cartões e filtro por categoria
- css/estilos.css — estilos do cardápio digital (cartões, pílulas, indisponível)
- docs/specs/002-cardapio-digital/tasks.md — tarefas de implementação marcadas como [x] e roteiro de teste adicionado

## Decisões tomadas (e por quê)

- O preço é formatado com toFixed(2) e replace('.', ',') para exibir vírgula decimal conforme RN03.
- O prato "Peixe grelhado" (temHoje: false) recebe classe indisponivel no cartão, com opacidade reduzida e borda terracota, além do label "Indisponível hoje" (RN02).
- As fotos usam caminhos da pasta imagens/cardapio/ conforme RN04.
- Cada imagem tem atributo alt com o nome do prato para acessibilidade (rules/04-codigo.md).
- O filtro começa em "Todas" ativo e mostra todos os 8 pratos.
- Não foi implementada a spec 004 (selo "Novidade"), que está em rascunho.

## Problemas encontrados

- Não foi possível abrir o site no navegador neste ambiente para executar os testes da rules/03-testes.md (larguras 1280px/768px/375px, navegação por teclado, console sem erros, casos de fronteira). Um roteiro de teste passo a passo foi registrado no tasks.md da spec 002 para execução pelo usuário.

## Próximos passos

1. Usuário executa o roteiro de teste registrado no tasks.md da spec 002 e informa o resultado de cada item.
2. Marcar as tarefas de teste com [x] no tasks.md da spec 002.
3. Mudar o status da spec 002 para "concluída" no spec.md.
4. Implementar a spec 001 e 003 testes pendentes (ou concluir suas specs após testes do usuário).
5. Registrar histórico ao final de cada sessão.