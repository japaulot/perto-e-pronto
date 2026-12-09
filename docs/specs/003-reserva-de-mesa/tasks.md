# Tarefas — Spec 003: Reserva de mesa

- [x] Adicionar seção Reservas ao index.html com formulário
- [x] Criar campos do formulário: nome, telefone, dia, horário, quantidade de pessoas, observação
- [x] Adicionar rótulo (label) acima de cada campo do formulário
- [x] Marcar nome, telefone, dia, horário e quantidade de pessoas como obrigatórios (required)
- [x] Deixar observação como campo opcional
- [x] Implementar validação: máximo 5 pessoas (acima disso, aviso para ligar (11) 4022-8922)
- [x] Implementar validação: dia a partir de amanhã
- [x] Implementar validação: máximo 30 dias de antecedência
- [x] Implementar validação: segunda-feira não disponível
- [x] Implementar validação: horários de 30 em 30 minutos conforme regras por dia
- [x] Terça a sábado: almoço 11h30–14h30 e jantar 18h30–22h
- [x] Domingo: só almoço 11h30–14h30
- [x] Exibir mensagem de erro abaixo do campo inválido
- [x] Implementar envio simulado com mensagem de confirmação (sem salvar dados)
- [x] Criar estilos do formulário em css/estilos.css (rótulo acima, erro abaixo, botão)

## Testes

- [ ] Teste em largura 1280px (computador): formulário completo e visível
- [ ] Teste em largura 768px (tablet): formulário se adapta
- [ ] Teste em largura 375px (celular): formulário empilhado, campos legíveis
- [ ] Teste navegação pelo teclado (Tab e Enter): foco em todos os campos e botão de enviar
- [ ] Teste caso de fronteira: reservar para 6 pessoas exibe aviso para ligar (11) 4022-8922
- [ ] Teste caso de fronteira: reservar para 5 pessoas é aceito (limite exato)
- [ ] Teste caso de fronteira: reservar para hoje é rejeitado (só a partir de amanhã)
- [ ] Teste caso de fronteira: reservar para amanhã é aceito
- [ ] Teste caso de fronteira: reservar com 30 dias de antecedência é aceito
- [ ] Teste caso de fronteira: reservar com 31 dias de antecedência é rejeitado
- [ ] Teste caso de fronteira: segunda-feira não está disponível no seletor de dia
- [ ] Teste caso de fronteira: domingo mostra apenas horários de almoço 11h30–14h30 de 30 em 30 min
- [ ] Teste caso de fronteira: terça a sábado mostra almoço 11h30–14h30 e jantar 18h30–22h de 30 em 30 min
- [ ] Teste caso de fronteira: enviar formulário com campos obrigatórios vazios exibe erro abaixo de cada campo
- [ ] Teste caso de fronteira: observação preenchida com texto curto é aceita
- [ ] Teste envio simulado exibe mensagem de confirmação sem recarregar a página
- [ ] Verificar que não há erros no console do navegador

### Roteiro de teste (execução pendente)

Não foi possível abrir o site no navegador neste ambiente. Execute os passos abaixo no navegador e informe o resultado:

1. Abra o arquivo `index.html` com dois cliques no navegador.
2. Role até a seção Reservas. Confirme que o formulário está visível com todos os campos.
3. Redimensione a janela para 1280px, 768px e 375px. Confirme que o formulário se adapta.
4. Pressione Tab repetidamente: confirme que o foco visita todos os campos e o botão "Reservar mesa", com destaque visível.
5. Pressione Enter no botão "Reservar mesa" com todos os campos vazios: confirme que exibe erro abaixo de cada campo obrigatório.
6. Selecione uma segunda-feira no campo Dia: confirme que exibe erro "Segunda-feira o restaurante está fechado." e que o select de horário fica vazio.
7. Selecione hoje no campo Dia: confirme que exibe erro "A reserva é só a partir de amanhã."
8. Selecione amanhã no campo Dia: confirme que os horários aparecem.
9. Selecione um domingo: confirme que o select mostra apenas horários de almoço (11h30 às 14h30, de 30 em 30 min).
10. Selecione uma terça-feira: confirme que o select mostra almoço (11h30–14h30) e jantar (18h30–22h), de 30 em 30 min.
11. Preencha o formulário com 6 pessoas: confirme que exibe erro "Mesa para até 5 pessoas. Mais que isso, ligue: (11) 4022-8922."
12. Preencha o formulário com 5 pessoas e dados válidos: confirme que envia com sucesso.
13. Preencha o formulário com 31 dias de antecedência: confirme que exibe erro "Máximo de 30 dias de antecedência."
14. Preencha com 30 dias de antecedência: confirme que é aceito.
15. Preencha com observação curta: confirme que é aceita.
16. Abra o console do desenvolvedor (F12): confirme que não há erros.
17. Confirme que o envio exibe mensagem de confirmação sem recarregar a página.

Registre aqui o resultado de cada item após executar.