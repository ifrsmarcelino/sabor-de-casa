export type CodigoErro =
  | "CUSTOMER_NOT_FOUND"
  | "CUSTOMER_NAME_REQUIRED"
  | "CUSTOMER_PHONE_INVALID"
  | "CUSTOMER_HAS_SALES"
  | "COST_NOT_FOUND"
  | "COST_PRODUCT_REQUIRED"
  | "COST_PURCHASE_PLACE_REQUIRED"
  | "COST_CATEGORY_REQUIRED"
  | "COST_UNIT_REQUIRED"
  | "COST_PURCHASE_DATE_INVALID"
  | "SALE_NOT_FOUND"
  | "SALE_CUSTOMER_REQUIRED"
  | "SALE_PRODUCT_REQUIRED"
  | "SALE_ALREADY_PAID"
  | "SALE_DATE_INVALID"
  | "QUANTITY_INVALID"
  | "QUANTITY_NOT_POSITIVE"
  | "QUANTITY_NOT_INTEGER"
  | "UNIT_PRICE_INVALID"
  | "UNIT_PRICE_NEGATIVE"
  | "TOTAL_PRICE_INVALID"
  | "TOTAL_PRICE_NEGATIVE"
  | "PRICE_REQUIRED"
  | "INVALID_PERIOD"
  | "PERIOD_START_DATE_INVALID"
  | "PERIOD_END_DATE_INVALID"
  | "INVALID_REQUEST"
  | "NETWORK_ERROR"
  | "UNEXPECTED_ERROR"

export interface Erro {
  codigo: CodigoErro
}

export const mensagensDeErro: Record<CodigoErro, string> = {
  CUSTOMER_NOT_FOUND: "Cliente não encontrado.",
  CUSTOMER_NAME_REQUIRED: "Informe o nome do cliente.",
  CUSTOMER_PHONE_INVALID: "Telefone inválido: informe DDD + número (10 ou 11 dígitos).",
  CUSTOMER_HAS_SALES: "Este cliente possui vendas e não pode ser excluído.",
  COST_NOT_FOUND: "Custo não encontrado.",
  COST_PRODUCT_REQUIRED: "Informe o produto comprado.",
  COST_PURCHASE_PLACE_REQUIRED: "Informe o local da compra.",
  COST_CATEGORY_REQUIRED: "Informe a categoria.",
  COST_UNIT_REQUIRED: "Informe a unidade.",
  COST_PURCHASE_DATE_INVALID: "Data da compra inválida.",
  SALE_NOT_FOUND: "Venda não encontrada.",
  SALE_CUSTOMER_REQUIRED: "Informe o cliente.",
  SALE_PRODUCT_REQUIRED: "Informe o produto vendido.",
  SALE_ALREADY_PAID: "Esta venda já está paga.",
  SALE_DATE_INVALID: "Data da venda inválida.",
  QUANTITY_INVALID: "Quantidade inválida.",
  QUANTITY_NOT_POSITIVE: "A quantidade deve ser maior que zero.",
  QUANTITY_NOT_INTEGER: "A quantidade deve ser um número inteiro.",
  UNIT_PRICE_INVALID: "Valor unitário inválido.",
  UNIT_PRICE_NEGATIVE: "O valor unitário não pode ser negativo.",
  TOTAL_PRICE_INVALID: "Valor total inválido.",
  TOTAL_PRICE_NEGATIVE: "O valor total não pode ser negativo.",
  PRICE_REQUIRED: "Informe o valor unitário ou o valor total.",
  INVALID_PERIOD: "A data inicial deve ser anterior ou igual à data final.",
  PERIOD_START_DATE_INVALID: "Data inicial inválida.",
  PERIOD_END_DATE_INVALID: "Data final inválida.",
  INVALID_REQUEST: "Dados inválidos na requisição.",
  NETWORK_ERROR: "Não foi possível conectar ao servidor.",
  UNEXPECTED_ERROR: "Ocorreu um erro inesperado. Tente novamente.",
}
