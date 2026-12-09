# Tarefas — Spec 006: Área administrativa do dono

## Implementação (na ordem definida)

- [x] T01: Criar migration 003 com funções RPC do banco (verificar_login, criar_sessao, verificar_sessao, encerrar_sessao) — SECURITY DEFINER
- [ ] T02: Aplicar migration no banco remoto (bloqueado: allowlist de IP do Supabase impede conexão remota; aplicar quando houver acesso)
- [x] T03: Criar página /admin/login (só e-mail e senha, sem cadastro)
- [x] T04: Implementar conferência de senha no servidor via função RPC verificar_login
- [x] T05: Implementar sessão com cookie (criar_sessao + cookie httpOnly, sameSite lax, secure)
- [x] T06: Criar proxy.js — protege rotas /admin, redireciona sem sessão para /admin/login
- [x] T07: Criar servidor HTTP simples (server.js) que serve arquivos estáticos e aplica proxy
- [x] T08: Criar página /admin com painel de reservas (lista, mudança de status)
- [x] T09: Criar página /admin/cardapio (lista pratos, controle de disponibilidade tem_hoje)
- [x] T10: Implementar botão "Sair" (encerrar_sessao + limpa cookie)

## Testes

- [ ] Teste visitante (sem cookie): acessar /admin → redireciona para /admin/login
- [ ] Teste visitante (sem cookie): acessar /admin/cardapio → redireciona para /admin/login
- [ ] Teste visitante (sem cookie): tentar ler reservas diretamente → bloqueado pelo banco (RLS)
- [ ] Teste dono: login com credenciais corretas → redireciona para /admin
- [ ] Teste dono: login com credenciais incorretas → "E-mail ou senha inválidos"
- [ ] Teste dono: painel /admin exibe reservas com todos os campos
- [ ] Teste dono: mudar status de uma reserva (pendente → confirmada/cancelada/compareceu)
- [ ] Teste dono: página /admin/cardapio exibe pratos com tem_hoje
- [ ] Teste dono: marcar/desmarcar prato como disponível
- [ ] Teste dono: clicar "Sair" → sessão removida, cookie limpo, /admin redireciona para /admin/login
- [ ] Teste navegador: console sem erros nas páginas /admin, /admin/login, /admin/cardapio
- [ ] Teste largura 1280px, 768px, 375px: páginas admin funcionam em todas
- [ ] Teste navegação pelo teclado: Tab e Enter funcionam nos formulários e botões admin

### Roteiro de teste (execução pendente)

Não foi possível abrir o site no navegador neste ambiente. Execute os passos abaixo:

1. Inicie o servidor: node server.js (ou conforme instruções)
2. Abra http://localhost:PORTA/admin/login no navegador
3. Confirme que só existem campos de e-mail e senha (sem cadastro)
4. Teste login com credenciais erradas → deve mostrar "E-mail ou senha inválidos"
5. Teste login com dono@cantina.exemplo / cantina2026 → deve redirecionar para /admin
6. Acesse diretamente http://localhost:PORTA/admin sem cookie → deve redirecionar para /admin/login
7. Acesse diretamente http://localhost:PORTA/admin/cardapio sem cookie → deve redirecionar para /admin/login
8. No painel /admin, confira que as reservas aparecem com nome, telefone, dia, horário, pessoas, observação e status
9. Mude o status de uma reserva e confira que a mudança persiste
10. Acesse /admin/cardapio, confira os pratos com tem_hoje, marque/desmarque disponibilidade
11. Clique em "Sair", depois tente acessar /admin → deve redirecionar para /admin/login
12. Abra o console do desenvolvedor (F12) em cada página admin: confirme que não há erros
13. Teste em larguras 1280px, 768px e 375px
14. Teste navegação por teclado (Tab, Enter)

Registre aqui o resultado de cada item após executar.