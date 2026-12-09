# Tarefas — Spec 004: Selo Novidade

- [ ] Adicionar campo "selo": "Novidade" ao objeto do Pudim de leite em js/cardapio.js
- [ ] Atualizar js/app.js para renderizar o selo "Novidade" no cartão do prato quando o campo existir
- [ ] Adicionar estilo do selo em css/estilos.css (cor #b5452b, cantos arredondados, destaque visual)

## Testes

- [ ] Teste em largura 1280px (computador): o selo "Novidade" aparece apenas no cartão do Pudim de leite
- [ ] Teste em largura 768px (tablet): o selo se adapta ao cartão
- [ ] Teste em largura 375px (celular): o selo é visível e legível no cartão
- [ ] Teste navegação pelo teclado (Tab e Enter): foco alcança o cartão do pudim
- [ ] Teste caso de fronteira: apenas o "Pudim de leite" tem o selo (nenhum outro prato)
- [ ] Teste caso de fronteira: o selo usa a cor #b5452b (terracota)
- [ ] Verificar que não há erros no console do navegador
- [ ] Verificar que nada é carregado de fontes externas, CDN ou imagens da internet

### Roteiro de teste (execução pendente)

Não foi possível abrir o site no navegador neste ambiente. Execute os passos abaixo no navegador e informe o resultado:

1. Abra o arquivo `index.html` com dois cliques no navegador.
2. Role até a seção Cardápio e localize o cartão "Pudim de leite" (categoria Sobremesas).
3. Confirme que o cartão exibe um selo com o texto "Novidade".
4. Confirme que nenhum outro cartão (bolinho, bruschetta, parmegiana, risoto, peixe, petit gâteau, limonada) exibe o selo "Novidade".
5. Confirme que o selo usa a cor terracota (#b5452b).
6. Redimensione para 1280px, 768px e 375px e confirme que o selo permanece visível no cartão do pudim.
7. Navegue com Tab até o cartão do pudim e confirme que o foco é visível.
8. Abra o console do desenvolvedor (F12): confirme que não há erros.

Registre aqui o resultado de cada item após executar.