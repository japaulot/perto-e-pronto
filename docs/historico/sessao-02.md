# Sessão 02 — Histórico

Data: 02/12/2026

## Objetivo da sessão

Implementar a spec 003 (Reserva de mesa) com validação de negócio, corrigindo o problema de aceitação de reservas para segunda-feira (o restaurante fecha às segundas), e registrar o histórico da sessão.

## Specs trabalhadas (e o status de cada uma)

- Spec 001 — Landing page: aprovada, implementada (testes pendentes de execução no navegador)
- Spec 002 — Cardápio digital: aprovada (não iniciada)
- Spec 003 — Reserva de mesa: aprovada, implementada (testes pendentes de execução no navegador)

## O que foi feito

1. Atualização de index.html: substituiu o placeholder da seção Reservas por um formulário completo com campos: nome, telefone, dia, horário, quantidade de pessoas e observação opcional. Todos os campos obrigatórios têm atributo `required` e rótulo (label) acima do campo. Cada campo tem um span de erro abaixo para mensagens de validação.
2. Atualização de js/app.js: adicionada a lógica completa de reserva da spec 003:
   - input de dia com `min` definido como amanhã (RN02).
   - Geração dinâmica de horários de 30 em 30 minutos (RN05).
   - Domingo: apenas almoço 11h30–14h30 (RN07).
   - Terça a sábado: almoço 11h30–14h30 e jantar 18h30–22h (RN06).
   - Segunda-feira: select de horário fica vazio e exibe erro "Segunda-feira o restaurante está fechado." (RN04).
   - Validação de máximo 30 dias de antecedência (RN03).
   - Validação de máximo 5 pessoas; acima disso exibe aviso para ligar (11) 4022-8922 (RN01).
   - Mensagem de erro exibida abaixo do campo inválido (RN08).
   - Envio simulado com mensagem de confirmação, sem salvar dados (RN08).
3. Atualização de css/estilos.css: adicionados estilos do formulário (rótulo acima do campo, erro abaixo, botão, campos com cantos arredondados, sombras suaves seguindo a ADR 0002).
4. Marcação das 17 tarefas de implementação do tasks.md da spec 003 como [x].
5. Registro do roteiro de teste no tasks.md da spec 003 (17 itens, execução pendente no navegador).

## Arquivos criados ou alterados

Criados:
- docs/historico/sessao-02.md

Alterados:
- index.html — seção Reservas com formulário completo
- js/app.js — lógica de validação de reserva (RN01 a RN08) e envio simulado
- css/estilos.css — estilos do formulário (campo, label, erro, sucesso, botão-grande)
- docs/specs/003-reserva-de-mesa/tasks.md — tarefas marcadas como [x] e roteiro de teste adicionado

## Decisões tomadas (e por quê)

- O input de dia tem atributo `min` definido como amanhã, impedindo seleção de datas passadas e hoje diretamente no HTML.
- O select de horário é populado dinamicamente via JavaScript com base no dia selecionado, garantindo que apenas horários válidos apareçam (RN05, RN06, RN07).
- Segunda-feira é tratada tanto no filtro de horários (select fica vazio) quanto na validação de submit (exibe erro específico).
- O envio é simulado: não salva dados, não envia e-mail, apenas exibe mensagem de confirmação na tela.

## Problemas encontrados

- Não foi possível abrir o site no navegador neste ambiente para executar os testes da rules/03-testes.md (larguras 1280px/768px/375px, navegação por teclado, console sem erros, casos de fronteira). Um roteiro de teste passo a passo foi registrado no tasks.md da spec 003 para execução pelo usuário.

## Próximos passos

1. Usuário executa o roteiro de teste registrado no tasks.md da spec 003 e informa o resultado de cada item.
2. Marcar as tarefas de teste com [x] no tasks.md da spec 003.
3. Mudar o status da spec 003 para "concluída" no spec.md.
4. Implementar a spec 002 (cardápio digital): criar js/cardapio.js com os dados dos 8 pratos, renderizar cartões, filtro por categoria.
5. Registrar histórico ao final de cada sessão.