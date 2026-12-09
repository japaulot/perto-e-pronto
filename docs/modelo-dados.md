# Modelo de dados — Perto e Pronto

Este documento descreve, em linguagem simples, as tabelas do banco de dados Supabase (PostgreSQL), os campos de cada uma, quem pode fazer o quê e as regras de segurança ativadas. Foi criado depois de aplicar e verificar as migrations no banco remoto, conforme a rules/07.

## Tabelas

### categorias
Guarda as categorias do cardápio.

| Campo | Tipo | Obrigatório? | Descrição |
|-------|------|--------------|-----------|
| id | uuid | Sim | Identificador da categoria (gerado automaticamente) |
| nome | texto | Sim | Nome da categoria (único): Entradas, Pratos, Sobremesas, Bebidas |
| criado_em | data/hora | Sim | Data e hora de criação |

### pratos
Guarda os pratos do cardápio, vinculados a uma categoria.

| Campo | Tipo | Obrigatório? | Descrição |
|-------|------|--------------|-----------|
| id | uuid | Sim | Identificador do prato (gerado automaticamente) |
| categoria_id | uuid | Sim | Categoria à qual o prato pertence (referencia categorias.id) |
| nome | texto | Sim | Nome do prato |
| descricao | texto | Sim | Descrição do prato |
| preco | número (10,2) | Sim | Preço em reais (não pode ser negativo) |
| destaque | texto | Não | Destaque do prato (ex: "Mais pedido", "Vegetariano") ou vazio |
| tem_hoje | verdadeiro/falso | Sim | Indica se o prato está disponível hoje (padrão: verdadeiro) |
| foto | texto | Sim | Caminho da foto (pasta imagens/cardapio/) |
| criado_em | data/hora | Sim | Data e hora de criação |

### reservas
Guarda as reservas feitas pelos clientes pelo site.

| Campo | Tipo | Obrigatório? | Descrição |
|-------|------|--------------|-----------|
| id | uuid | Sim | Identificador da reserva (gerado automaticamente) |
| nome_cliente | texto | Sim | Nome de quem reservou |
| telefone | texto | Sim | Telefone de contato |
| dia_reserva | data | Sim | Dia da reserva |
| horario_reserva | hora | Sim | Horário da reserva |
| quantidade_pessoas | inteiro | Sim | Quantidade de pessoas (entre 1 e 5) |
| observacao | texto | Não | Observação opcional (até 200 caracteres) |
| status | texto | Sim | Status da reserva: pendente, confirmada, cancelada ou compareceu (padrão: pendente) |
| criado_em | data/hora | Sim | Data e hora de criação |

### usuarios (painel do dono)
Guarda o usuário do painel administrativo. Todo usuário é dono. Não existe cadastro pelo site.

| Campo | Tipo | Obrigatório? | Descrição |
|-------|------|--------------|-----------|
| id | uuid | Sim | Identificador do usuário (gerado automaticamente) |
| email | texto | Sim | E-mail de login do painel (único) |
| senha_hash | texto | Sim | Hash da senha (pgcrypto). Nunca guardada em texto puro |
| criado_em | data/hora | Sim | Data e hora de criação |

### sessoes (login do painel)
Guarda as sessões de login do painel administrativo.

| Campo | Tipo | Obrigatório? | Descrição |
|-------|------|--------------|-----------|
| id | uuid | Sim | Identificador da sessão (gerado automaticamente) |
| usuario_id | uuid | Sim | Usuário dono da sessão (referencia usuarios.id) |
| codigo_aleatorio | texto | Sim | Código aleatório da sessão (único) |
| expira_em | data/hora | Sim | Data e hora de expiração (8 horas após criação) |
| criado_em | data/hora | Sim | Data e hora de criação |
## Relacionamentos

| Tabela origem | Tabela destino | Tipo | Descrição |
|---------------|----------------|------|-----------|
| categorias | pratos | 1:N | Uma categoria tem vários pratos; um prato pertence a exatamente uma categoria |
| usuarios | sessoes | 1:N | Um usuário tem várias sessões; uma sessão pertence a um usuário |

## Regras de negócio garantidas pelo banco

- Quantidade de pessoas no máximo 5 e no mínimo 1 (restrição CHECK em reservas).
- Campos obrigatórios não podem ficar vazios (NOT NULL em nome, telefone, dia, horário e quantidade de pessoas).
- Status da reserva aceito apenas entre: pendente, confirmada, cancelada, compareceu (restrição CHECK).
- Preço do prato não pode ser negativo (restrição CHECK).
- Cada prato pertence a exatamente uma categoria (chave estrangeira NOT NULL).
- Segundo-feira, dia a partir de amanhã, máximo 30 dias de antecedência e horários permitidos são regras de negócio do site, não do banco (conforme a rules/07, regras que dependem da data de hoje ficam na aplicação).

## Quem pode o quê

| Tabela | Visitante (anon) | Dono (servidor, com sessão válida) |
|--------|------------------|------------------------------------|
| categorias | Somente leitura (para exibir o cardápio) | Leitura, inserção, atualização e exclusão |
| pratos | Somente leitura (para exibir o cardápio) | Leitura, inserção, atualização e exclusão |
| reservas | Sem acesso (não lê dados pessoais) | Leitura, inserção, atualização e exclusão |
| usuarios | Sem acesso | Somente servidor (operações limitadas de login e sessão) |
| sessoes | Sem acesso | Somente servidor (operações limitadas de login e sessão) |

O visitante nunca lê dados pessoais de reservas. Apenas o dono autenticado no servidor acessa reservas.

## Dados pessoais guardados e motivo

| Tabela | Campo | Motivo (LGPD: minimização) |
|--------|-------|---------------------------|
| reservas | nome_cliente | Identificar quem fez a reserva |
| reservas | telefone | Contato sobre a reserva (o dono pediu só telefone, sem e-mail nem CPF) |
| reservas | observacao | Informações adicionais opcionais do cliente sobre a reserva |
| usuarios | email | Login do painel do dono |
| usuarios | senha_hash | Autenticação do dono (apenas hash, nunca texto puro) |
| sessoes | codigo_aleatorio | Controle de sessão de login do painel |

## Dados iniciais (seed)

Foram inseridos automaticamente na primeira aplicação:

- **4 categorias**: Entradas, Pratos, Sobremesas, Bebidas.
- **8 pratos** (do briefing): Bolinho de bacalhau, Bruschetta de tomate, Parmegiana de frango, Risoto de cogumelos, Peixe grelhado (indisponível hoje), Pudim de leite, Petit gâteau, Limonada suíça.
- **1 usuário didático**: `dono@cantina.exemplo`, com senha guardada somente como hash.

## Segurança (obrigatório em toda tabela do schema public)

- RLS (Row Level Security) ativado em todas as tabelas.
- Policies pelo menor privilégio: cada papel faz apenas o que o modelo permite.
- GRANT explícito apenas aos papéis necessários (anon e authenticated).
- A chave secreta (`SUPABASE_SECRET_KEY`) é usada apenas em código de servidor, nunca no navegador.