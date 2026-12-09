BEGIN;
-- Migration: 002_seed_dados_iniciais
-- Insere dados iniciais: categorias, pratos e usuário inicial

-- Categorias
INSERT INTO categorias (nome) VALUES
    ('Entradas'),
    ('Pratos'),
    ('Sobremesas'),
    ('Bebidas');

-- Pratos (do briefing.md)
INSERT INTO pratos (categoria_id, nome, descricao, preco, destaque, tem_hoje, foto) VALUES
    ((SELECT id FROM categorias WHERE nome = 'Entradas'), 'Bolinho de bacalhau', '6 unidades, com limão', 34.00, 'Mais pedido', true, 'imagens/cardapio/bolinho-bacalhau.jpg'),
    ((SELECT id FROM categorias WHERE nome = 'Entradas'), 'Bruschetta de tomate', 'Pão italiano, tomate e manjericão', 26.00, 'Vegetariano', true, 'imagens/cardapio/bruschetta.jpg'),
    ((SELECT id FROM categorias WHERE nome = 'Pratos'), 'Parmegiana de frango', 'Com arroz, fritas e molho da casa', 46.00, 'Mais pedido', true, 'imagens/cardapio/parmegiana.jpg'),
    ((SELECT id FROM categorias WHERE nome = 'Pratos'), 'Risoto de cogumelos', 'Cogumelos frescos e parmesão', 52.00, 'Vegetariano', true, 'imagens/cardapio/risoto-cogumelos.jpg'),
    ((SELECT id FROM categorias WHERE nome = 'Pratos'), 'Peixe grelhado', 'Legumes salteados e arroz de ervas', 58.00, NULL, false, 'imagens/cardapio/peixe-grelhado.jpg'),
    ((SELECT id FROM categorias WHERE nome = 'Sobremesas'), 'Pudim de leite', 'Receita da família', 16.00, 'Mais pedido', true, 'imagens/cardapio/pudim.jpg'),
    ((SELECT id FROM categorias WHERE nome = 'Sobremesas'), 'Petit gâteau', 'Com sorvete de creme', 22.00, NULL, true, 'imagens/cardapio/petit-gateau.jpg'),
    ((SELECT id FROM categorias WHERE nome = 'Bebidas'), 'Limonada suíça', '500 ml', 14.00, NULL, true, 'imagens/cardapio/limonada-suica.jpg');

-- Usuário inicial (apenas para a aula) - senha como hash bcrypt
INSERT INTO usuarios (email, senha_hash) VALUES
    ('dono@cantina.exemplo', extensions.crypt('cantina2026', extensions.gen_salt('bf')));
COMMIT;
