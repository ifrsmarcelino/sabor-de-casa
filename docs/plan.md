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
- Unidade (enum no código);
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
- Em custos, a quantidade é informada na unidade da compra (ex.: 120 g), mas o valor unitário é sempre cobrado por kg, litro ou item. Cada unidade do enum guarda a unidade de preço e o fator de conversão (g → kg = 0,001; ml → l = 0,001; demais = 1).
- Telefone do cliente é salvo somente com dígitos e deve ter DDD + número (10 ou 11 dígitos).
- Data vazia assume o dia atual (custos e vendas); quantidade vazia na venda assume 1.
- Uma venda pode ser marcada como paga; não é possível marcar novamente uma venda já paga.
- Deve-se informar o valor unitário ou o valor total; o outro é calculado. Se ambos forem informados, prevalece o total e o unitário é recalculado. Valores arredondados para 2 casas (`HALF_UP`).

## RELATÓRIOS

- Total gasto por período (e por categoria);
- Total vendido por período;
- Lucro do período (vendas - custos);
- Total vendido por cliente;
- Vendas não pagas (quem está devendo);
- Produtos mais vendidos;
- Lucro por mês com lucro acumulado;
