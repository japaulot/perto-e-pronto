# Spec 002 — Cardápio digital

Status: aprovada

## Problema e objetivo

O cardápio circula em PDF pelo WhatsApp e fica desatualizado. O objetivo é exibir o cardápio no site, separado por categoria, com preço e foto de cada prato, indicando claramente o que está disponível hoje ("Tem hoje?") e o que acabou.

## Requisitos

- O usuário pode ver o cardápio separado por categoria: Entradas, Pratos, Sobremesas e Bebidas.
- O usuário pode ver, para cada prato: nome, descrição, preço, destaque (se houver), indicação se tem hoje e foto.
- O usuário pode filtrar o cardápio por categoria.
- O usuário pode identificar rapidamente quais pratos não estão disponíveis hoje.

## Regras de negócio

- RN01: Cada prato deve mostrar categoria, nome, descrição, preço, destaque (ou "—"), se tem hoje e foto.
- RN02: Pratos com "Tem hoje? = não" devem ser exibidos com indicação visual de que estão indisponíveis.
- RN03: O preço deve ser exibido em reais (R$), com vírgula como separador decimal.
- RN04: As fotos dos pratos devem vir da pasta imagens/cardapio/.

## Fora do escopo

- Pedidos pelo site, delivery ou pagamento.
- Login, painel administrativo ou banco de dados.
- Atualização do cardápio por painel administrativo (os dados estão fixos no código).

## Critérios de aceite

- [ ] O cardápio exibe todas as categorias do briefing: Entradas, Pratos, Sobremesas e Bebidas.
- [ ] Cada prato exibe nome, descrição, preço, destaque, disponibilidade e foto.
- [ ] Os preços correspondem exatamente aos do briefing (ex: Bolinho de bacalhau R$ 34,00; Parmegiana de frango R$ 46,00).
- [ ] O prato "Peixe grelhado" aparece com "Tem hoje? = não" e indicação de indisponível.
- [ ] O usuário pode filtrar os pratos por categoria.
- [ ] Todas as fotos dos pratos usam caminhos da pasta imagens/cardapio/.
- [ ] Todas as imagens têm texto alternativo (alt).