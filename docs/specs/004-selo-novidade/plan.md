# Plano — Spec 004: Selo Novidade

## Objetivo desta spec

Adicionar o selo visual "Novidade" ao prato "Pudim de leite" no cardápio digital, alterando a spec 002.

## Escopo desta spec

- Adicionar o selo "Novidade" ao cartão do prato "Pudim de leite" na seção Cardápio.
- Estilizar o selo com a cor principal #b5452b (terracota) do ADR 0002.
- Não alterar nenhum outro prato ou comportamento do cardápio.

## Regras de negócio desta spec

- RN02: O prato "Pudim de leite" exibe o selo "Novidade" de forma visível no cartão.

## Arquivos envolvidos nesta spec

- js/cardapio.js — adicionar campo `selo: "Novidade"` ao objeto do pudim (somente dados).
- js/app.js — renderizar o selo no cartão do prato quando o campo `selo` existir.
- css/estilos.css — estilo do selo (cor #b5452b, cantos arredondados, texto claro ou destaque).

## Fora do escopo desta spec

- Alterar qualquer outro prato.
- Adicionar ou remover pratos.
- Alterar preços, descrições ou fotos.