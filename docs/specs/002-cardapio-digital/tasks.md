# Tarefas — Spec 002: Cardápio digital

- [x] Criar js/cardapio.js com array de objetos dos 8 pratos do briefing (somente dados)
- [x] Adicionar seção Cardápio ao index.html com container para cartões e pílulas de filtro
- [x] Criar pílulas de filtro: Todas, Entradas, Pratos, Sobremesas, Bebidas
- [x] Implementar renderização de cartões de prato a partir de js/cardapio.js
- [x] Cada cartão exibe foto 4:3, nome, descrição, preço, destaque (ou "—"), disponibilidade
- [x] Prato "Peixe grelhado" (tem hoje = não) exibe indicação visual de indisponível
- [x] Preços formatados em R$ com vírgula decimal (ex: R$ 34,00)
- [x] Implementar filtro por categoria ao clicar nas pílulas
- [x] Criar estilos em css/estilos.css para cartões e pílulas (ADR 0002)

## Testes

- [ ] Teste em largura 1280px (computador): cardápio exibe todas as categorias e pratos
- [ ] Teste em largura 768px (tablet): cartões se adaptam à tela
- [ ] Teste em largura 375px (celular): cartões empilhados, legíveis
- [ ] Teste navegação pelo teclado (Tab e Enter): foco nos botões de filtro e cartões
- [ ] Teste texto alternativo (alt) em todas as fotos dos pratos
- [ ] Teste caso de fronteira: filtrar por "Entradas" exibe apenas 2 pratos (bolinho, bruschetta)
- [ ] Teste caso de fronteira: filtrar por "Pratos" exibe 3 pratos (parmegiana, risoto, peixe)
- [ ] Teste caso de fronteira: filtrar por "Sobremesas" exibe 2 pratos (pudim, petit gateau)
- [ ] Teste caso de fronteira: filtrar por "Bebidas" exibe 1 prato (limonada suíça)
- [ ] Teste caso de fronteira: "Peixe grelhado" aparece como indisponível (tem hoje = não)
- [ ] Teste caso de fronteira: preço formatado com vírgula (R$ 34,00, não R$ 34.00)
- [ ] Verificar que não há erros no console do navegador

### Roteiro de teste (execução pendente)

Não foi possível abrir o site no navegador neste ambiente. Execute os passos abaixo no navegador e informe o resultado:

1. Abra o arquivo `index.html` com dois cliques no navegador.
2. Role até a seção Cardápio. Confirme que os 8 pratos aparecem em cartões, com foto, nome, descrição, preço, destaque e disponibilidade.
3. Confirme que os preços usam vírgula decimal (ex: R$ 34,00, não R$ 34.00).
4. Confirme que o prato "Peixe grelhado" aparece com a indicação "Indisponível hoje" e opacidade reduzida.
5. Confirme que todas as fotos têm texto alternativo (alt) com o nome do prato.
6. Clique na pílula "Entradas": confirme que aparecem apenas 2 pratos (Bolinho de bacalhau, Bruschetta de tomate).
7. Clique na pílula "Pratos": confirme que aparecem 3 pratos (Parmegiana de frango, Risoto de cogumelos, Peixe grelhado).
8. Clique na pílula "Sobremesas": confirme que aparecem 2 pratos (Pudim de leite, Petit gâteau).
9. Clique na pílula "Bebidas": confirme que aparece 1 prato (Limonada suíça).
10. Clique na pílula "Todas": confirme que aparecem todos os 8 pratos novamente.
11. Redimensione para 1280px, 768px e 375px: confirme que o grid se adapta e os cartões ficam legíveis.
12. Navegue com Tab até os botões de filtro e confirme que o foco é visível.
13. Abra o console do desenvolvedor (F12): confirme que não há erros.
14. Confirme que não há carregamento de fontes externas, CDN ou imagens da internet (apenas arquivos locais da pasta imagens/).

Registre aqui o resultado de cada item após executar.