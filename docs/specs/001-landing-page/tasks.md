# Tarefas — Spec 001: Landing page

- [x] Criar index.html com cabeçalho fixo, menu, seções Início, Sobre, Contato e horários, Rodapé
- [x] Adicionar frase da casa "Fast Food, entregas rapidas!" na seção Início
- [x] Adicionar foto hero (imagens/hero.jpg) com texto alternativo
- [x] Adicionar foto do ambiente (imagens/ambiente.jpg) com texto alternativo na seção Contato
- [x] Exibir endereço "Rua das Laranjeiras, 120 — Centro"
- [x] Exibir telefone "(11) 4022-8922"
- [x] Exibir horário: Segunda fechado; Terça a sexta 11h30–15h e 18h30–23h; Sábado 11h30–23h; Domingo 11h30–16h
- [x] Adicionar botão "Reservar" que rola para a seção de Reservas
- [x] Criar css/estilos.css com cores, tipografia e espaçamento das seções desta spec
- [x] Criar js/app.js com comportamento do menu móvel e do botão de reservar

## Testes

- [ ] Teste em largura 1280px (computador): todas as seções visíveis e alinhadas
- [ ] Teste em largura 768px (tablet): cabeçalho fixo e seções se adaptam
- [ ] Teste em largura 375px (celular): menu móvel funciona, texto legível
- [ ] Teste navegação pelo teclado (Tab e Enter): foco visível em todos os links e botão
- [ ] Teste texto alternativo em todas as imagens (logo, hero, ambiente)
- [ ] Teste caso de fronteira: segunda-feira exibe "fechado" (não exibe períodos de almoço/jantar)
- [ ] Teste caso de fronteira: sábado exibe período contínuo 11h30–23h
- [ ] Teste caso de fronteira: domingo exibe apenas almoço 11h30–16h
- [ ] Teste caso de fronteira: terça a sexta exibe dois períodos separados
- [ ] Verificar que não há erros no console do navegador
- [ ] Verificar que nada é carregado de fontes externas, CDN ou imagens da internet

### Roteiro de teste (execução pendente)

Não foi possível abrir o site no navegador neste ambiente. Execute os passos abaixo no navegador e informe o resultado:

1. Abra o arquivo `index.html` com dois cliques no navegador.
2. Redimensione a janela para 1280px, 768px e 375px. Confirme que o cabeçalho fixo fica no topo e as seções se adaptam.
3. Pressione Tab repetidamente: confirme que o foco visita logo, links do menu, botão Reservar e todos os campos, com destaque visível.
4. Pressione Enter no botão "Reservar": confirme que a página rola até a seção Reservas.
5. Confirme que todas as imagens (logo, hero, ambiente) têm texto alternativo (clique com botão direito → Inspecionar).
6. Confirme que segunda-feira aparece como "fechado", terça a sexta mostra dois períodos, sábado mostra um período contínuo e domingo mostra apenas almoço.
7. Abra o console do desenvolvedor (F12): confirme que não há erros.
8. Confirme que não há carregamento de fontes externas, CDN ou imagens da internet (apenas arquivos locais).

Registre aqui o resultado de cada item após executar.