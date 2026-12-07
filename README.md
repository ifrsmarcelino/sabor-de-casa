# Sabor de Casa

Sistema web para gerenciar clientes, custos e vendas de uma produção artesanal de pães e doces, com relatórios de faturamento e lucro.

Trabalho final da disciplina de Desenvolvimento Web 2 (IFRS), feito com React, Spring Boot e PostgreSQL.

## Como executar

Pré-requisito: [Docker](https://docs.docker.com/get-docker/) com Docker Compose.

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/ifrsmarcelino/sabor-de-casa.git
   cd sabor-de-casa
   ```

2. Suba o banco, a API e o frontend:

   ```bash
   docker compose up -d --build
   ```

3. Acesse http://localhost:3000.

Na primeira execução o banco é criado e populado com dados de exemplo. A API fica disponível em http://localhost:8080/api.

Para parar tudo:

```bash
docker compose down
```

## Integrantes

- Marcelino Teixeira
- Rafaela Gil
