# Spec 001 — Landing page

Status: aprovada

## Problema e objetivo

O cliente não encontra facilmente o horário de funcionamento, o endereço e o telefone do restaurante. A frase da casa e a apresentação visual da casa também não estão disponíveis online. O objetivo é criar uma página inicial que apresente a casa, com horário de funcionamento, endereço, telefone e um botão para reservar.

## Requisitos

- O usuário pode ver o nome da casa e a frase "Fast Food, entregas rapidas!".
- O usuário pode ver o endereço: Rua das Laranjeiras, 120 — Centro.
- O usuário pode ver o telefone: (11) 4022-8922.
- O usuário pode ver o horário de funcionamento:
  - Segunda: fechado.
  - Terça a sexta: 11h30–15h e 18h30–23h.
  - Sábado: 11h30–23h.
  - Domingo: 11h30–16h.
- O usuário pode clicar em um botão para reservar.
- A página exibe as fotos disponíveis: logo, salão (hero.jpg) e ambiente.

## Regras de negócio

- RN01: O horário de segunda-feira deve indicar que a casa está fechada.
- RN02: O horário de terça a sexta deve mostrar dois períodos: almoço (11h30–15h) e jantar (18h30–23h).
- RN03: O horário de sábado deve mostrar um período contínuo (11h30–23h).
- RN04: O horário de domingo deve mostrar apenas almoço (11h30–16h).

## Fora do escopo

- Pedidos pelo site, delivery ou pagamento.
- Login, painel administrativo ou banco de dados.
- Envio de e-mail ou mensagem de confirmação.
- Mapa.

## Critérios de aceite

- [ ] A página exibe o endereço "Rua das Laranjeiras, 120 — Centro" de forma legível.
- [ ] A página exibe o telefone "(11) 4022-8922" de forma legível.
- [ ] A página exibe o horário completo e correto para cada dia da semana, conforme o briefing.
- [ ] A página exibe um botão para reservar.
- [ ] O botão de reservar leva o usuário para a seção de reservas da mesma página.
- [ ] Todas as imagens têm texto alternativo (alt).
- [ ] O site não carrega nada de fontes externas, CDN ou imagens da internet.