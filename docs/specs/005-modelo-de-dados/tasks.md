# Tarefas — Spec 005: Modelo de dados

- [ ] Revisar a spec com o dono (validar tabelas, campos e restrições)
- [ ] Validar pontos ambíguos listados ao final da spec
- [ ] Após aprovação da spec, criar migration de estrutura: npx supabase migration new modelo_de_dados
- [ ] Escrever SQL de criação das 5 tabelas com PK, FK, UNIQUE, NOT NULL, CHECK
- [ ] Escrever SQL de ativação de RLS em todas as tabelas do schema public
- [ ] Escrever SQL de policies para visitante (anon) e dono (authenticated)
- [ ] Escrever SQL de GRANT explícito para papéis anon e authenticated
- [ ] Criar migration separada de seed: npx supabase migration new seed_dados_iniciais
- [ ] Escrever SQL de INSERT nas tabelas categorias, pratos e usuarios (usuário inicial)
- [ ] Rodar prévia remota: npx supabase db push --dry-run --remote
- [ ] Mostrar resumo e prévia e aguardar aprovação ("aprovo a migration")
- [ ] Aplicar migration: npx supabase db push --remote --yes
- [ ] Atualizar docs/modelo-dados.md com tabelas, campos e quem pode o quê

## Testes do banco

- [ ] Visitante (anon) consegue ler categorias e pratos
- [ ] Visitante (anon) NÃO consegue ler reservas (dados pessoais)
- [ ] Dono autenticado consegue ler, inserir, atualizar e deletar reservas
- [ ] Dono autenticado consegue ler, inserir, atualizar e deletar pratos
- [ ] Inserir reserva com 6 pessoas é rejeitado (CHECK)
- [ ] Inserir reserva sem campos obrigatórios é rejeitado (NOT NULL)
- [ ] Login com usuário dono@cantina.exemplo e senha hash funciona via função do banco
- [ ] Sessão expira após 8 horas
