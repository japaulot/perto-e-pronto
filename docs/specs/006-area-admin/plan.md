# Plano — Spec 006: Área administrativa do dono

## Objetivo desta spec

Criar a área administrativa do dono com login, sessão por cookie, proteção de rotas via proxy, painel de reservas, página de cardápio e botão de sair, tudo protegido por autenticação simplificada (sem Supabase Auth).

## Escopo desta spec

1. Página /admin/login: só e-mail e senha, sem cadastro
2. Conferência de senha no servidor (função de banco RPC, SECURITY DEFINER)
3. Sessão com cookie httpOnly, sameSite lax, secure (em produção)
4. proxy.js: protege rotas /admin, redireciona quem não tem sessão
5. Página /admin: painel com todas as reservas e possibilidade de mudar status
6. Página /admin/cardapio: lista pratos e permite o dono marcar disponibilidade
7. Botão "Sair": apaga sessão e cookie

## Regras de negócio desta spec

- RN01: Login só tem e-mail e senha; sem cadastro
- RN02: Conferência de senha no servidor (banco)
- RN03: Sessão válida por 8 horas
- RN04: Cookie httpOnly, sameSite lax, secure em produção
- RN05: Rotas /admin (exceto /admin/login) exigem sessão
- RN06: Erro de login mostra mensagem genérica
- RN07: Sair remove sessão e cookie
- RN08: Visitante (anon) nunca lê reservas
- RN09: Chave secreta só em código de servidor

## Arquivos envolvidos nesta spec

### Novos
- docs/specs/006-area-admin/spec.md — esta spec
- docs/specs/006-area-admin/plan.md — este plano
- docs/specs/006-area-admin/tasks.md — checklist de implementação e testes
- supabase/migrations/003_funcoes_login_sessao.sql — RPC functions: verificar_login, criar_sessao, verificar_sessao, encerrar_sessao
- admin/login.html — página de login
- admin/index.html — painel de reservas
- admin/cardapio.html — gerenciamento de disponibilidade do cardápio
- js/admin-login.js — lógica de login (chama RPC do banco)
- js/admin-panel.js — lógica do painel de reservas (lista, muda status)
- js/admin-cardapio.js — lógica de disponibilidade de pratos
- proxy.js — middleware de sessão para rotas /admin
- server.js — servidor HTTP simples que serve arquivos estáticos e aplica o proxy

### Alterados
- .env.example — adicionar variáveis de ambiente do servidor (se necessário)
- index.html — adicionar link para /admin/login no menu (opcional)

## Fora do escopo desta spec

- Cadastro de usuário pelo site
- Recuperação de senha
- Edição de endereço/horário pelo painel
- Cadastrar pratos novos ou mudar preços pelo painel
- Publicar o site na internet (fica para a próxima versão)

## Ordem de trabalho

spec aprovada → plan.md aprovado → tasks.md → implementação → testes → checks → histórico