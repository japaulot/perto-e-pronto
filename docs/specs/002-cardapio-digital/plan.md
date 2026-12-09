# Plano — Spec 002: Cardápio digital

## Objetivo desta spec

Exibir o cardápio no site, separado por categoria, com preço, foto e indicação de disponibilidade ("Tem hoje?"), permitindo filtro por categoria.

## Escopo desta spec

- Seção Cardápio na página única.
- Dados dos pratos em js/cardapio.js (somente dados, sem comportamento).
- Renderização dos cartões de prato por JavaScript.
- Filtro em pílulas: Todas, Entradas, Pratos, Sobremesas, Bebidas.
- Indicação visual de pratos indisponíveis hoje.

## Regras de negócio desta spec

- RN01: Cada prato exibe categoria, nome, descrição, preço, destaque (ou "—"), se tem hoje e foto.
- RN02: Pratos com "tem hoje = não" exibem indicação visual de indisponível.
- RN03: Preço em reais (R$), vírgula como separador decimal.
- RN04: Fotos da pasta imagens/cardapio/.

## Arquivos envolvidos nesta spec

- index.html — seção Cardápio com container para os cartões e pílulas de filtro.
- css/estilos.css — estilos dos cartões de prato (foto 4:3, preço, destaque, indisponível) e pílulas.
- js/cardapio.js — array de objetos com os 8 pratos do briefing (somente dados).
- js/app.js — leitura de cardapio.js, renderização dos cartões, filtro por categoria.

## Fora do escopo desta spec

- Página institucional (spec 001).
- Formulário de reserva (spec 003).
- Pedidos, delivery ou pagamento.