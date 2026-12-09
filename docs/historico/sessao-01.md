# Sessão 01 — Histórico

Data: 02/12/2026

## Objetivo da sessão

Criar a estrutura de documentação (ADR de design e specs 001, 002, 003 aprovadas) e implementar a spec 001 (Landing page) do site Perto e Pronto, seguindo o ciclo de desenvolvimento guiado por especificação (SDD).

## Specs trabalhadas (e o status de cada uma)

- Spec 001 — Landing page: aprovada → implementação iniciada (não concluída: testes pendentes)
- Spec 002 — Cardápio digital: aprovada (não iniciada)
- Spec 003 — Reserva de mesa: aprovada (não iniciada)

## O que foi feito

1. Leitura de todos os documentos obrigatórios (AGENTS.md, rules/01 a 06, docs/briefing.md, docs/adr/0001-stack.md).
2. Criação de docs/adr/0002-design.md com status "aceita": cores (#b5452b terracota, fundo creme claro, textos marrom escuro, rodapé escuro), clima acolhedor (cantos arredondados, sombras suaves, espaço entre seções), fontes do sistema (títulos serifa, corpo sem serifa), desktop first, página única com 7 seções, componentes (botão, filtro em pílulas, cartão 4:3, formulário com rótulo acima e erro abaixo).
3. Criação de três specs com status "rascunho" a partir do briefing: 001-landing-page, 002-cardapio-digital, 003-reserva-de-mesa.
4. Aprovação das três specs pelo usuário, mudando status para "aprovada".
5. Criação de plan.md e tasks.md para cada uma das três specs.
6. Implementação da spec 001:
   - index.html: cabeçalho fixo com menu, seções Início, Sobre, Cardápio, Reservas, Contato e horários, Rodapé; frase da casa; fotos hero e ambiente com alt; endereço; telefone; horários por dia; botão Reservar com âncora para seção de reservas.
   - css/estilos.css: cores da ADR 0002, fontes do sistema, desktop first com media queries (768px tablet, 375px celular), menu móvel, botão terracota, cantos arredondados, sombras suaves.
   - js/app.js: comportamento do menu móvel (abre/fecha com hambúrguer, fecha ao clicar em link).
7. Marcação das 12 tarefas de implementação do tasks.md da spec 001 como [x].

## Arquivos criados ou alterados

Criados:
- docs/adr/0002-design.md
- docs/specs/001-landing-page/spec.md
- docs/specs/001-landing-page/plan.md
- docs/specs/001-landing-page/tasks.md
- docs/specs/002-cardapio-digital/spec.md
- docs/specs/002-cardapio-digital/plan.md
- docs/specs/002-cardapio-digital/tasks.md
- docs/specs/003-reserva-de-mesa/spec.md
- docs/specs/003-reserva-de-mesa/plan.md
- docs/specs/003-reserva-de-mesa/tasks.md
- index.html
- css/estilos.css
- js/app.js

Alterados:
- Nenhum (todos os arquivos acima são novos)

## Decisões tomadas (e por quê)

- A espec 001 foi implementada primeiro porque é a base da página única (cabeçalho, rodapé, estrutura geral) que as outras specs reutilizam.
- O botão "Reservar" usa âncora (#reservas) para rolar até a seção de reservas, que ainda será implementada na spec 003.
- O cardápio e as reservas foram deixados como placeholders em index.html, pois pertencem às specs 002 e 003.
- Não foi criado js/cardapio.js nesta sessão porque pertence à spec 002.

## Problemas encontrados

- Não foi possível abrir o site no navegador neste ambiente para executar os testes da rules/03-testes.md (larguras 1280px/768px/375px, navegação por teclado, console sem erros, carregamento de recursos externos). Um roteiro de teste passo a passo foi registrado no tasks.md da spec 001 para execução pelo usuário.

## Próximos passos

1. Usuário executa o roteiro de teste registrado no tasks.md da spec 001 e informa o resultado de cada item.
2. Marcar as tarefas de teste com [x] no tasks.md da spec 001.
3. Mudar o status da spec 001 para "concluída" no spec.md.
4. Implementar a spec 002 (cardápio digital): criar js/cardapio.js com os dados dos 8 pratos, renderizar cartões, filtro por categoria.
5. Implementar a spec 003 (reserva de mesa): formulário com validação de negócio (RN01 a RN08).
6. Registrar histórico ao final de cada sessão.