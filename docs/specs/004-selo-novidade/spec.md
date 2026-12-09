# Spec 004 — Selo Novidade

Status: rascunho
Altera: 002

## Problema e objetivo

O cliente deseja destacar o prato "Pudim de leite" com um selo visual "Novidade" no cardápio digital, chamando a atenção dos clientes para esse item. Essa é uma mudança no cardápio existente (spec 002), portanto gera uma nova spec que altera a 002.

## Requisitos

- O prato "Pudim de leite" deve exibir um selo visual com o texto "Novidade" ao lado do nome ou destaque.
- Os demais pratos continuam sem alteração.
- O selo deve usar a cor principal #b5452b (terracota) definida no ADR 0002.

## Regras de negócio

- RN01 (herdado da spec 002): Cada prato exibe categoria, nome, descrição, preço, destaque (ou "—"), se tem hoje e foto.
- RN02 (novo): O prato "Pudim de leite" exibe o selo "Novidade" de forma visível no cartão.
- RN03 (herdado da spec 002): Pratos com "tem hoje = não" exibem indicação visual de indisponível.
- RN04 (herdado da spec 002): Preço em reais (R$), vírgula como separador decimal.
- RN05 (herdado da spec 002): Fotos da pasta imagens/cardapio/.

## Fora do escopo

- Alterar qualquer outro prato do cardápio.
- Adicionar ou remover pratos do cardápio.
- Alterar preços, descrições ou fotos de qualquer prato.
- Pedidos, delivery ou pagamento.

## Critérios de aceite

- [ ] O prato "Pudim de leite" exibe um selo com o texto "Novidade" no seu cartão.
- [ ] O selo "Novidade" usa a cor #b5452b (terracota).
- [ ] Nenhum outro prato exibe o selo "Novidade".
- [ ] Todos os outros critérios da spec 002 continuam atendidos para o "Pudim de leite" (categoria Sobremesas, descrição "Receita da família", preço R$ 16,00, destaque "Mais pedido", tem hoje = sim, foto imagens/cardapio/pudim.jpg).
- [ ] O site não carrega nada de fontes externas, CDN ou imagens da internet.