# Plano — Spec 001: Landing page

## Objetivo desta spec

Criar a seção de apresentação da casa (landing page) com endereço, telefone, horário de funcionamento, frase da casa, fotos e botão para reservar.

## Escopo desta spec

- Cabeçalho fixo com menu de navegação (compartilhado com as outras specs).
- Seção Início: frase da casa "Fast Food, entregas rapidas!" e foto hero.
- Seção Sobre: apresentação breve da casa.
- Seção Contato e horários: endereço, telefone, horários por dia da semana, foto do ambiente.
- Botão de reservar que leva para a seção de Reservas.

## Regras de negócio desta spec

- RN01: Segunda-feira exibe "fechado".
- RN02: Terça a sexta exibe dois períodos (almoço 11h30–15h, jantar 18h30–23h).
- RN03: Sábado exibe um período contínuo (11h30–23h).
- RN04: Domingo exibe apenas almoço (11h30–16h).

## Arquivos envolvidos nesta spec

- index.html — seções de cabeçalho, início, sobre, contato e horários, rodapé.
- css/estilos.css — estilos dessas seções (cores, tipografia, espaçamento).
- js/app.js — comportamento do menu móvel e do botão de reservar (rolagem para a seção de reservas).

## Fora do escopo desta spec

- Cardápio (spec 002).
- Formulário de reserva (spec 003).