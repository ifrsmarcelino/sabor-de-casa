-- Dados de exemplo; só são inseridos se o banco ainda estiver vazio.
-- As datas são relativas ao dia em que a migration roda (CURRENT_DATE - dias).
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM clientes) OR EXISTS (SELECT 1 FROM custos) OR EXISTS (SELECT 1 FROM vendas) THEN
        RETURN;
    END IF;

    INSERT INTO clientes (nome, telefone) VALUES
        ('Ana Souza', '51999481234'),
        ('Bruno Lima', '5133344455'),
        ('Carla Mendes', '51988127766'),
        ('Daniel Rocha', '51997653210'),
        ('Eduarda Pires', '51991238877'),
        ('Fernanda Alves', '5432215566'),
        ('Gustavo Kehl', '51996541122'),
        ('Helena Weber', '51984456633');

    INSERT INTO custos (produto, quantidade, data_compra, unidade, local_compra, valor_unitario, valor_total, categoria)
    SELECT
        c.produto,
        c.quantidade,
        CURRENT_DATE - c.dias,
        c.unidade,
        c.local_compra,
        c.valor_unitario,
        ROUND(c.quantidade * CASE WHEN c.unidade IN ('GRAMA', 'MILILITRO') THEN 0.001 ELSE 1 END * c.valor_unitario, 2),
        c.categoria
    FROM (VALUES
        (172, 'Farinha de trigo', 10, 'QUILO', 'Mercado Central', 5.90, 'INGREDIENTE'),
        (170, 'Fermento biológico', 500, 'GRAMA', 'Atacadão', 36.00, 'INGREDIENTE'),
        (165, 'Botijão de gás', 1, 'UNIDADE', 'Gás Rápido', 118.00, 'GAS'),
        (160, 'Sacos de papel', 2, 'PACOTE', 'Embalagens Sul', 12.90, 'EMBALAGEM'),
        (140, 'Açúcar', 5, 'QUILO', 'Mercado Central', 4.80, 'INGREDIENTE'),
        (138, 'Ovos', 3, 'DUZIA', 'Feira do produtor', 13.50, 'INGREDIENTE'),
        (130, 'Manteiga', 1000, 'GRAMA', 'Atacadão', 46.00, 'INGREDIENTE'),
        (112, 'Farinha de trigo', 10, 'QUILO', 'Mercado Central', 6.10, 'INGREDIENTE'),
        (108, 'Leite integral', 6, 'LITRO', 'Mercado Central', 5.20, 'INGREDIENTE'),
        (100, 'Caixas para bolo', 10, 'UNIDADE', 'Embalagens Sul', 3.50, 'EMBALAGEM'),
        (95, 'Frete das compras', 1, 'UNIDADE', 'Aplicativo de transporte', 22.00, 'TRANSPORTE'),
        (80, 'Botijão de gás', 1, 'UNIDADE', 'Gás Rápido', 120.00, 'GAS'),
        (76, 'Chocolate em pó', 800, 'GRAMA', 'Atacadão', 54.00, 'INGREDIENTE'),
        (70, 'Ovos', 4, 'DUZIA', 'Feira do produtor', 14.00, 'INGREDIENTE'),
        (52, 'Farinha de trigo', 15, 'QUILO', 'Mercado Central', 6.20, 'INGREDIENTE'),
        (48, 'Óleo de soja', 1800, 'MILILITRO', 'Mercado Central', 8.90, 'INGREDIENTE'),
        (45, 'Sacos de papel', 3, 'PACOTE', 'Embalagens Sul', 12.90, 'EMBALAGEM'),
        (40, 'Fitas e etiquetas', 1, 'CAIXA', 'Papelaria Centro', 27.50, 'OUTROS'),
        (25, 'Açúcar', 5, 'QUILO', 'Mercado Central', 4.95, 'INGREDIENTE'),
        (20, 'Fermento biológico', 500, 'GRAMA', 'Atacadão', 38.00, 'INGREDIENTE'),
        (15, 'Botijão de gás', 1, 'UNIDADE', 'Gás Rápido', 125.00, 'GAS'),
        (10, 'Caixas para bolo', 15, 'UNIDADE', 'Embalagens Sul', 3.60, 'EMBALAGEM'),
        (6, 'Manteiga', 1000, 'GRAMA', 'Atacadão', 48.00, 'INGREDIENTE'),
        (3, 'Frete das compras', 1, 'UNIDADE', 'Aplicativo de transporte', 24.00, 'TRANSPORTE')
    ) AS c (dias, produto, quantidade, unidade, local_compra, valor_unitario, categoria);

    INSERT INTO vendas (data_venda, cliente_id, produto, quantidade, valor_unitario, valor_total, pago)
    SELECT
        CURRENT_DATE - v.dias,
        cliente.id,
        v.produto,
        v.quantidade,
        v.valor_unitario,
        v.quantidade * v.valor_unitario,
        v.pago
    FROM (VALUES
        (168, 'Ana Souza', 'PAO_CASEIRO', 4, 12.00, true),
        (163, 'Bruno Lima', 'CUCA', 2, 25.00, true),
        (158, 'Carla Mendes', 'BOLO', 1, 60.00, true),
        (150, 'Daniel Rocha', 'BOLACHA', 3, 15.00, true),
        (144, 'Ana Souza', 'CUCA', 1, 25.00, true),
        (136, 'Eduarda Pires', 'PAO_CASEIRO', 6, 12.00, true),
        (129, 'Fernanda Alves', 'BOLO', 2, 60.00, true),
        (121, 'Gustavo Kehl', 'BOLACHA', 4, 15.00, true),
        (115, 'Bruno Lima', 'PAO_CASEIRO', 5, 12.00, true),
        (106, 'Helena Weber', 'CUCA', 3, 25.00, true),
        (98, 'Carla Mendes', 'BOLACHA', 2, 15.00, true),
        (91, 'Ana Souza', 'BOLO', 1, 60.00, true),
        (85, 'Daniel Rocha', 'PAO_CASEIRO', 8, 12.00, true),
        (77, 'Eduarda Pires', 'CUCA', 2, 25.00, true),
        (71, 'Gustavo Kehl', 'BOLO', 1, 60.00, true),
        (64, 'Fernanda Alves', 'PAO_CASEIRO', 4, 12.00, true),
        (58, 'Helena Weber', 'BOLACHA', 5, 15.00, true),
        (53, 'Bruno Lima', 'CUCA', 4, 25.00, true),
        (47, 'Ana Souza', 'PAO_CASEIRO', 6, 12.00, true),
        (42, 'Daniel Rocha', 'BOLO', 1, 60.00, false),
        (36, 'Carla Mendes', 'CUCA', 2, 25.00, true),
        (31, 'Eduarda Pires', 'BOLACHA', 3, 15.00, true),
        (26, 'Gustavo Kehl', 'PAO_CASEIRO', 10, 12.00, true),
        (21, 'Fernanda Alves', 'CUCA', 3, 25.00, true),
        (17, 'Helena Weber', 'BOLO', 2, 60.00, true),
        (12, 'Ana Souza', 'BOLACHA', 4, 15.00, false),
        (9, 'Bruno Lima', 'PAO_CASEIRO', 6, 12.00, true),
        (6, 'Carla Mendes', 'BOLO', 1, 60.00, false),
        (4, 'Daniel Rocha', 'CUCA', 2, 25.00, false),
        (2, 'Eduarda Pires', 'PAO_CASEIRO', 5, 12.00, false),
        (1, 'Helena Weber', 'BOLACHA', 2, 15.00, true),
        (0, 'Gustavo Kehl', 'CUCA', 1, 25.00, false)
    ) AS v (dias, cliente, produto, quantidade, valor_unitario, pago)
    JOIN clientes cliente ON cliente.nome = v.cliente;
END $$;
