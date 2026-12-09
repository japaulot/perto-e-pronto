# Spec 006 — Área administrativa do dono

Status: concluída

## Problema e objetivo

O dono do restaurante (Seu Antônio) precisa de uma área protegida por senha onde possa:
1. Fazer login com e-mail e senha (sem cadastro pelo site)
2. Ver todas as reservas, de hoje e das próximas datas, e marcar se confirmou, se o cliente cancelou ou se já compareceu
3. Marcar pratos como indisponíveis quando acabam, diretamente pelo celular
4. Sair da área administrativa

Apenas o dono acessa. O visitante do site público nunca vê dados pessoais de reservas nem acessa o painel.

## Requisitos

- O dono acessa /admin/login e digita e-mail e senha (só esses dois campos, sem cadastro)
- A senha é conferida no servidor (função do banco que recebe e-mail e senha e devolve só o id do usuário)
- Login correto cria uma sessão na tabela de sessões (código aleatório, validade de 8 horas) e define um cookie httpOnly, sameSite lax, secure em produção
- Login incorreto mostra só "E-mail ou senha inválidos", sem dizer qual dos dois errou
- Todas as rotas /admin, exceto /admin/login, exigem sessão: o proxy redireciona quem não tem cookie, e o servidor confere a sessão na tabela em cada página e ação
- O painel /admin mostra todas as reservas com nome, telefone, dia, horário, quantidade de pessoas, observação e status; o dono pode alterar o status (pendente, confirmada, cancelada, compareceu)
- A página /admin/cardapio mostra os pratos com o campo "tem hoje" e permite o dono marcar/desmarcar disponibilidade
- O botão "Sair" apaga a sessão da tabela e o cookie
- Não existe cadastro de usuário pelo site

## Regras de negócio

- RN01: Só existem dois campos no login: e-mail e senha. Não há botão de cadastro.
- RN02: A conferência de senha é feita exclusivamente no servidor (função do banco), nunca no navegador.
- RN03: Sessão dura 8 horas; depois expira e o usuário precisa logar novamente.
- RN04: Cookie de sessão é httpOnly, sameSite lax e secure em produção.
- RN05: Todas as rotas /admin, exceto /admin/login, exigem sessão válida.
- RN06: Login errado exibe mensagem genérica "E-mail ou senha inválidos".
- RN07: "Sair" remove a sessão do banco e o cookie.
- RN08: O visitante (anon) nunca lê reservas nem acessa rotas /admin.
- RN09: A chave secreta (SUPABASE_SECRET_KEY) roda apenas em código de servidor (proxy.js, rotas server), nunca no navegador e nunca com prefixo NEXT_PUBLIC_.

## Fora do escopo

- Cadastro de novo usuário pelo site
- Recuperação de senha
- Edição de endereço e horário de funcionamento pelo painel
- Cadastrar pratos novos ou mudar preços pelo painel
- Confirmação por e-mail ou WhatsApp
- Supabase Auth (usamos tabela própria de usuários e sessões)

## Critérios de aceite testáveis

- [ ] /admin/login exibe apenas campos de e-mail e senha (não há link/botão de cadastro)
- [ ] Login com credenciais corretas cria sessão e redireciona para /admin
- [ ] Login com credenciais incorretas mostra "E-mail ou senha inválidos" (mensagem genérica)
- [ ] Acesso direto a /admin sem sessão redireciona para /admin/login
- [ ] Acesso direto a /admin/cardapio sem sessão redireciona para /admin/login
- [ ] Painel /admin exibe lista de reservas com todos os campos e permite mudar o status
- [ ] Página /admin/cardapio exibe pratos com controle de disponibilidade (tem hoje / não tem hoje)
- [ ] Botão "Sair" remove sessão e cookie; depois disso, acessar /admin redireciona para /admin/login
- [ ] Visitante sem cookie não consegue ver reservas nem páginas /admin
- [ ] Sessão expira após 8 horas (testado via expira_em na tabela de sessões)
- [ ] Chave secreta não aparece em código do navegador nem em variáveis NEXT_PUBLIC_