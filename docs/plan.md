# GERENCIAMENTO DE VENDAS - SABOR DE CASA

- CRUD de clientes;
- CRUD de custos;
- CRUD de vendas;
- Relatórios;

## MODELO DE DADOS

### CLIENTES:
- Nome;
- Número de telefone;

### CUSTOS:
- Produto;
- Quantidade;
- Data da compra;
- Unidade;
- Local da compra;
- Valor unitário (opcional);
- Valor total;
- Categoria (enum no código);

### VENDAS:
- Data da venda;
- Cliente (FK → clientes);
- Produto (enum no código);
- Quantidade;
- Valor unitário (opcional);
- Valor total;
- Pago (booleano);

## DECISÕES

- Uma venda corresponde a um único tipo de produto, com quantidade de uma ou mais unidades. Se o cliente leva tipos diferentes, registra-se uma venda para cada tipo.
- Valores monetários em `NUMERIC(10,2)`; datas em `DATE`.
- Não é permitido excluir um cliente que possua vendas (`ON DELETE RESTRICT`).

## RELATÓRIOS

- Total gasto por período (e por categoria);
- Total vendido por período;
- Lucro do período (vendas - custos);
- Total vendido por cliente;
- Vendas não pagas (quem está devendo);
