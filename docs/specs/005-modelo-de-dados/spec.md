# Spec 005 — Modelo de dados

Status: aprovada

## Problema e objetivo

O briefing 02 pede que as reservas fiquem guardadas e que o dono veja todas num lugar só, com senha. O cardápio também deve ser gerenciável pelo dono. Isso exige um banco de dados relacional no Supabase (PostgreSQL) com tabelas, relacionamentos, restrições e políticas de segurança (RLS). Esta spec define o modelo de dados completo, os dados iniciais e as regras de negócio que o banco consegue garantir.

## Tabelas

### categorias

| Campo | Tipo | Nulo? | Restrição | Descrição |
|-------|------|-------|-----------|-----------|
| id | uuid | NÃO | PK, default gen_random_uuid() | Identificador da categoria |
| nome | text | NÃO | UNIQUE | Nome da categoria (Entradas, Pratos, Sobremesas, Bebidas) |
| criado_em | timestamptz | NÃO | default now() | Data de criação |

### pratos

| Campo | Tipo | Nulo? | Restrição | Descrição |
|-------|------|-------|-----------|-----------|
| id | uuid | NÃO | PK, default gen_random_uuid() | Identificador do prato |
| categoria_id | uuid | NÃO | FK -> categorias(id) | Categoria à qual o prato pertence |
| nome | text | NÃO | | Nome do prato |
| descricao | text | NÃO | | Descrição do prato |
| preco | numeric(10,2) | NÃO | CHECK (preco >= 0) | Preço em reais |
| destaque | text | SIM | | Destaque do prato (ex: "Mais pedido", "Vegetariano") ou NULL |
| tem_hoje | boolean | NÃO | default true | Indica se o prato está disponível hoje |
| foto | text | NÃO | | Caminho da foto (pasta imagens/cardapio/) |
| criado_em | timestamptz | NÃO | default now() | Data de criação |

### reservas

| Campo | Tipo | Nulo? | Restrição | Descrição |
|-------|------|-------|-----------|-----------|
| id | uuid | NÃO | PK, default gen_random_uuid() | Identificador da reserva |
| nome_cliente | text | NÃO | | Nome de quem reservou |
| telefone | text | NÃO | | Telefone de contato |
| dia_reserva | date | NÃO | | Dia da reserva |
| horario_reserva | time | NÃO | | Horário da reserva |
| quantidade_pessoas | integer | NÃO | CHECK (quantidade_pessoas >= 1 AND quantidade_pessoas <= 5) | Quantidade de pessoas (máximo 5) |
| observacao | text | SIM | | Observação opcional (máximo 200 caracteres) |
| status | text | NÃO | default 'pendente', CHECK (status IN ('pendente','confirmada','cancelada','compareceu')) | Status da reserva |
| criado_em | timestamptz | NÃO | default now() | Data de criação |

### usuarios (painel)

| Campo | Tipo | Nulo? | Restrição | Descrição |
|-------|------|-------|-----------|-----------|
| id | uuid | NÃO | PK, default gen_random_uuid() | Identificador do usuário |
| email | text | NÃO | UNIQUE | E-mail de login do painel |
| senha_hash | text | NÃO | | Hash da senha (pgcrypto, bcrypt) |
| criado_em | timestamptz | NÃO | default now() | Data de criação |

### sessoes (login do painel)

| Campo | Tipo | Nulo? | Restrição | Descrição |
|-------|------|-------|-----------|-----------|
| id | uuid | NÃO | PK, default gen_random_uuid() | Identificador da sessão |
| usuario_id | uuid | NÃO | FK -> usuarios(id) | Usuário dono da sessão |
| codigo_aleatorio | text | NÃO | UNIQUE | Código aleatório da sessão |
| expira_em | timestamptz | NÃO | | Data/hora de expiração (8 horas após criação) |
| criado_em | timestamptz | NÃO | default now() | Data de criação |


## Relacionamentos

| Tabela origem | Tabela destino | Tipo | Descrição |
|---------------|----------------|------|-----------|
| categorias | pratos | 1:N | Uma categoria tem vários pratos; um prato pertence a uma categoria |
| usuarios | sessoes | 1:N | Um usuário tem várias sessões; uma sessão pertence a um usuário |

## Regras de negócio garantidas pelo banco

Das specs 002 e 003 (regras que o banco consegue garantir via restrições):

- **RN01 (spec 003 / reserva):** quantidade de pessoas no máximo 5 — CHECK `quantidade_pessoas <= 5`.
- **RN02 (spec 003 / reserva):** campos obrigatórios — NOT NULL em `nome_cliente`, `telefone`, `dia_reserva`, `horario_reserva`, `quantidade_pessoas`. Observação opcional.
- **RN03 (spec 003 / reserva):** status só pode ser 'pendente', 'confirmada', 'cancelada' ou 'compareceu' — CHECK.
- **RN04 (spec 002 / cardápio):** preço não negativo — CHECK `preco >= 0`.
- **RN05 (spec 002 / cardápio):** cada prato pertence a exatamente uma categoria — FK `categoria_id` NOT NULL.
- **RN06 (spec 003 / reserva):** segunda-feira não disponível — não é garantida pelo banco (depende do dia da semana calculado na aplicação; regra 07 diz que regras que dependem da data de hoje ficam no site, não em restrições do banco).
- **RN07 (spec 003 / reserva):** dia a partir de amanhã e máximo 30 dias — não é garantida pelo banco (depende da data de hoje; regra 07).
- **RN08 (spec 003 / reserva):** horários de 30 em 30 minutos — não é garantida pelo banco (validação de negócio no site).

Regras que dependem da data/hora de hoje (dia >= amanhã, <= 30 dias, segunda fechada, horários por período) ficam no site, conforme a regra 07 do banco de dados.


## Tabela "quem pode o quê"

| Tabela | Visitante (anon) | Dono (authenticated, servidor) |
|--------|------------------|--------------------------------|
| categorias | SELECT (ler para exibir cardápio) | SELECT, INSERT, UPDATE, DELETE |
| pratos | SELECT (ler para exibir cardápio) | SELECT, INSERT, UPDATE, DELETE |
| reservas | — (não lê dados pessoais) | SELECT, INSERT, UPDATE, DELETE |
| usuarios | — | SELECT, INSERT, UPDATE, DELETE (apenas servidor) |
| sessoes | — | SELECT, INSERT, UPDATE, DELETE (apenas servidor) |

O visitante (anon) nunca lê dados pessoais de reservas. Apenas o dono autenticado no servidor acessa reservas.

## Dados pessoais guardados e motivo

| Tabela | Campo | Motivo (LGPD: minimização) |
|--------|-------|---------------------------|
| reservas | nome_cliente | Identificar quem fez a reserva |
| reservas | telefone | Contato sobre a reserva (o dono pediu só telefone, sem e-mail nem CPF) |
| reservas | observacao | Informações adicionais opcionais do cliente sobre a reserva |
| usuarios | email | Login do painel do dono |
| usuarios | senha_hash | Autenticação do dono (apenas hash, nunca texto) |
| sessoes | codigo_aleatorio | Controle de sessão de login do painel |

## Dados iniciais (seed)

### Categorias

| Nome |
|------|
| Entradas |
| Pratos |
| Sobremesas |
| Bebidas |

### Pratos (do briefing.md)

| Categoria | Nome | Descrição | Preço | Destaque | Tem hoje? | Foto |
|-----------|------|-----------|-------|----------|-----------|------|
| Entradas | Bolinho de bacalhau | 6 unidades, com limão | 34,00 | Mais pedido | sim | imagens/cardapio/bolinho-bacalhau.jpg |
| Entradas | Bruschetta de tomate | Pão italiano, tomate e manjericão | 26,00 | Vegetariano | sim | imagens/cardapio/bruschetta.jpg |
| Pratos | Parmegiana de frango | Com arroz, fritas e molho da casa | 46,00 | Mais pedido | sim | imagens/cardapio/parmegiana.jpg |
| Pratos | Risoto de cogumelos | Cogumelos frescos e parmesão | 52,00 | Vegetariano | sim | imagens/cardapio/risoto-cogumelos.jpg |
| Pratos | Peixe grelhado | Legumes salteados e arroz de ervas | 58,00 | — | não | imagens/cardapio/peixe-grelhado.jpg |
| Sobremesas | Pudim de leite | Receita da família | 16,00 | Mais pedido | sim | imagens/cardapio/pudim.jpg |
| Sobremesas | Petit gâteau | Com sorvete de creme | 22,00 | — | sim | imagens/cardapio/petit-gateau.jpg |
| Bebidas | Limonada suíça | 500 ml | 14,00 | — | sim | imagens/cardapio/limonada-suica.jpg |

### Usuário inicial (apenas para a aula)

| Email | Senha (texto puro, só para gerar o hash) |
|-------|------------------------------------------|
| dono@cantina.exemplo | cantina2026 |

A senha é armazenada apenas como hash (pgcrypto, extensions.crypt(senha, extensions.gen_salt('bf'))). Nunca em texto puro.


## Critérios de aceite testáveis

- [ ] Tabela `categorias` tem as 4 categorias do briefing com nomes únicos.
- [ ] Tabela `pratos` tem os 8 pratos do briefing com preços exatos (ex: Bolinho de bacalhau R$ 34,00; Parmegiana de frango R$ 46,00).
- [ ] Prato "Peixe grelhado" tem `tem_hoje = false`.
- [ ] Cada prato tem `categoria_id` referenciando uma categoria existente (FK válida).
- [ ] Inserir reserva com mais de 5 pessoas falha (CHECK constraint).
- [ ] Inserir reserva sem nome, telefone, dia, horário ou quantidade de pessoas falha (NOT NULL).
- [ ] Status de reserva aceito apenas entre 'pendente', 'confirmada', 'cancelada', 'compareceu'.
- [ ] Preço de prato não pode ser negativo (CHECK).
- [ ] Usuário `dono@cantina.exemplo` existe com senha hash (não em texto puro).
- [ ] Sessão tem `expira_em` com validade de 8 horas e `codigo_aleatorio` único.
- [ ] Visitante (anon) não consegue fazer SELECT na tabela `reservas` (RLS ativa).
- [ ] Dono autenticado consegue fazer SELECT, INSERT, UPDATE, DELETE em `reservas`, `pratos`, `categorias`.
- [ ] Dados iniciais (categorias e pratos) carregam corretamente após a migration de seed.

## Pontos ambíguos e sugestões

| Ponto ambíguo | Sugestão |
|---------------|----------|
| O campo `destaque` na tabela `pratos` aceita texto livre ou valores fixos? | Sugiro texto livre (text), pois o briefing mostra valores variados ("Mais pedido", "Vegetariano", "—"). Pode evoluir para uma tabela separada se necessário. |
| A observação da reserva tem limite de 200 caracteres? | O briefing-02 diz "observação curta". Sugiro limitar a 200 caracteres via CHECK no banco ou validação no site. |
| O hash da senha usa qual algoritmo exatamente? | rules/08 diz pgcrypto com `extensions.crypt(senha, extensions.gen_salt('bf'))` (bcrypt). Sugiro usar exatamente isso. |
| Quem pode inserir dados iniciais (seed)? | Sugiro uma migration separada de seed, aplicada após a migration de estrutura, com INSERT nas tabelas categorias, pratos e usuarios. |
| O campo `foto` armazena apenas o caminho ou a URL completa? | Sugiro apenas o caminho relativo (ex: `imagens/cardapio/bolinho-bacalhau.jpg`), conforme o briefing. |
| Como o dono acessa o painel sem Supabase Auth? | Conforme rules/08: tabela de usuários e sessões no servidor, com cookie httpOnly. O banco armazena o hash e valida o login via função do banco. |
| Reserva para segunda-feira: o banco rejeita automaticamente? | Não (regra 07: depende da data de hoje). A validação fica no site. O banco só armazena o que for enviado. |

