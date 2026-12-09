# Plano — Spec 003: Reserva de mesa

## Objetivo desta spec

Permitir que o usuário faça uma reserva de mesa pelo site via formulário de simulação (sem salvar dados).

## Escopo desta spec

- Seção Reservas na página única.
- Formulário com campos: nome, telefone, dia, horário, quantidade de pessoas, observação opcional.
- Validação de negócio no frontend (JavaScript).
- Mensagem de erro abaixo do campo inválido.
- Mensagem de confirmação simulada ao enviar.

## Regras de negócio desta spec

- RN01: Máximo 5 pessoas; acima disso, aviso para ligar para (11) 4022-8922.
- RN02: Dia só a partir de amanhã.
- RN03: Máximo 30 dias de antecedência.
- RN04: Segunda-feira não disponível.
- RN05: Horários de 30 em 30 minutos.
- RN06: Terça a sábado, almoço 11h30–14h30 e jantar 18h30–22h.
- RN07: Domingo, só almoço 11h30–14h30.
- RN08: Nome, telefone, dia, horário e qtd pessoas obrigatórios; observação opcional.

## Arquivos envolvidos nesta spec

- index.html — seção Reservas com o formulário.
- css/estilos.css — estilos do formulário (rótulo acima, erro abaixo, botão).
- js/app.js — validação do formulário, geração de horários, envio simulado.

## Fora do escopo desta spec

- Página institucional (spec 001).
- Cardápio (spec 002).
- Armazenamento real de reservas, e-mail ou confirmação externa.