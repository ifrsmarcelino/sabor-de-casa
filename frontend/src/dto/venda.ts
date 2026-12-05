import { z } from "zod"

import type { ClienteResponse } from "@/dto/cliente"
import { mensagensDeErro } from "@/dto/erro"

export const produtoSchema = z.enum(["PAO_CASEIRO", "CUCA", "BOLO", "BOLACHA"], mensagensDeErro.SALE_PRODUCT_REQUIRED)

export type Produto = z.infer<typeof produtoSchema>

export const produtos: Record<Produto, string> = {
  PAO_CASEIRO: "Pão caseiro",
  CUCA: "Cuca",
  BOLO: "Bolo",
  BOLACHA: "Bolacha",
}

export const vendaRequestSchema = z
  .object({
    dataVenda: z.iso.date(mensagensDeErro.SALE_DATE_INVALID).optional(),
    cliente: z.object(
      { id: z.number(mensagensDeErro.SALE_CUSTOMER_REQUIRED).int(mensagensDeErro.SALE_CUSTOMER_REQUIRED).positive(mensagensDeErro.SALE_CUSTOMER_REQUIRED) },
      mensagensDeErro.SALE_CUSTOMER_REQUIRED,
    ),
    produto: produtoSchema,
    quantidade: z
      .number(mensagensDeErro.QUANTITY_INVALID)
      .int(mensagensDeErro.QUANTITY_NOT_INTEGER)
      .positive(mensagensDeErro.QUANTITY_NOT_POSITIVE)
      .optional(),
    valorUnitario: z.number(mensagensDeErro.UNIT_PRICE_INVALID).nonnegative(mensagensDeErro.UNIT_PRICE_NEGATIVE).optional(),
    valorTotal: z.number(mensagensDeErro.TOTAL_PRICE_INVALID).nonnegative(mensagensDeErro.TOTAL_PRICE_NEGATIVE).optional(),
  })
  .refine((venda) => venda.valorUnitario !== undefined || venda.valorTotal !== undefined, {
    error: mensagensDeErro.PRICE_REQUIRED,
    path: ["valorTotal"],
  })

export type VendaRequest = z.infer<typeof vendaRequestSchema>

export interface VendaResponse {
  id: number
  dataVenda: string
  cliente: ClienteResponse
  produto: Produto
  quantidade: number
  valorUnitario: number
  valorTotal: number
  pago: boolean
}
