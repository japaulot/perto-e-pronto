# Spec 003 — Reserva de mesa

Status: aprovada

## Problema e objetivo

As reservas chegam por telefone e são anotadas num caderno; algumas se perdem. O objetivo é permitir que o usuário reserve uma mesa pelo site. Por enquanto é uma simulação: ainda não precisa guardar nada.

## Requisitos

- O usuário pode preencher um formulário de reserva com: nome, telefone, dia, horário e quantidade de pessoas.
- O usuário pode preencher um campo opcional de observação curta.
- O usuário pode enviar o formulário (simulação, sem salvar dados).
- O usuário recebe uma indicação de que a reserva foi recebida (simulação).

## Regras de negócio

- RN01: A reserva aceita no máximo 5 pessoas. Acima de 5, o usuário deve ser informado para ligar para (11) 4022-8922.
- RN02: O dia da reserva só pode ser a partir de amanhã.
- RN03: O dia da reserva pode ser no máximo com 30 dias de antecedência.
- RN04: Segunda-feira não está disponível para reserva (a casa está fechada).
- RN05: Os horários disponíveis são de 30 em 30 minutos.
- RN06: De terça a sábado, almoço das 11h30 às 14h30 e jantar das 18h30 às 22h.
- RN07: Domingo só almoço, das 11h30 às 14h30.
- RN08: Nome, telefone, dia, horário e quantidade de pessoas são obrigatórios. Observação é opcional.

## Fora do escopo

- Pedidos pelo site, delivery ou pagamento.
- Login, painel administrativo ou banco de dados.
- Envio de e-mail ou mensagem de confirmação.
- Armazenamento real de reservas.

## Critérios de aceite

- [ ] O formulário exige nome, telefone, dia, horário e quantidade de pessoas (campos obrigatórios).
- [ ] O campo de observação é opcional.
- [ ] Ao tentar reservar para mais de 5 pessoas, o sistema exibe aviso para ligar para (11) 4022-8922.
- [ ] Ao tentar reservar para hoje, o sistema rejeita e informa que a reserva é só a partir de amanhã.
- [ ] Ao tentar reservar com mais de 30 dias de antecedência, o sistema rejeita.
- [ ] Segunda-feira não aparece como dia disponível para reserva.
- [ ] Os horários disponíveis respeitam as regras de almoço e jantar por dia da semana (terça a sábado e domingo).
- [ ] Os horários são oferecidos de 30 em 30 minutos dentro dos períodos permitidos.
- [ ] O envio do formulário exibe confirmação simulada (sem salvar dados).
- [ ] Todos os campos do formulário têm rótulo (label) acima do campo.
- [ ] Erros de validação aparecem abaixo do respectivo campo.