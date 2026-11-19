CREATE TABLE clientes (
    id       BIGSERIAL    PRIMARY KEY,
    nome     VARCHAR(100) NOT NULL,
    telefone VARCHAR(20)  NOT NULL
);

CREATE TABLE custos (
    id              BIGSERIAL     PRIMARY KEY,
    produto         VARCHAR(100)  NOT NULL,
    quantidade      NUMERIC(10,2) NOT NULL CHECK (quantidade > 0),
    data_compra     DATE          NOT NULL,
    unidade         VARCHAR(20)   NOT NULL,
    local_compra    VARCHAR(100)  NOT NULL,
    valor_unitario  NUMERIC(10,2) CHECK (valor_unitario >= 0),
    valor_total     NUMERIC(10,2) NOT NULL CHECK (valor_total >= 0),
    -- Guarda o nome do enum Categoria do código Java
    categoria       VARCHAR(30)   NOT NULL
);

CREATE TABLE vendas (
    id              BIGSERIAL     PRIMARY KEY,
    data_venda      DATE          NOT NULL,
    -- Não deixa excluir um cliente que possua vendas
    cliente_id      BIGINT        NOT NULL REFERENCES clientes (id) ON DELETE RESTRICT,
    -- Guarda o nome do enum Produto do código Java
    produto         VARCHAR(30)   NOT NULL,
    quantidade      INTEGER       NOT NULL CHECK (quantidade > 0),
    valor_unitario  NUMERIC(10,2) CHECK (valor_unitario >= 0),
    valor_total     NUMERIC(10,2) NOT NULL CHECK (valor_total >= 0),
    pago            BOOLEAN       NOT NULL DEFAULT FALSE
);
