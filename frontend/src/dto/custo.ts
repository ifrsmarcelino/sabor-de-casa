import { z } from "zod"

import { mensagensDeErro } from "@/dto/erro"

export const categoriaSchema = z.enum(
  ["INGREDIENTE", "EMBALAGEM", "GAS", "TRANSPORTE", "OUTROS"],
  mensagensDeErro.COST_CATEGORY_REQUIRED,
)

export type Categoria = z.infer<typeof categoriaSchema>

export const categorias: Record<Categoria, string> = {
  INGREDIENTE: "Ingrediente",
  EMBALAGEM: "Embalagem",
  GAS: "Gás",
  TRANSPORTE: "Transporte",
  OUTROS: "Outros",
}

export const unidadeSchema = z.enum(
  ["UNIDADE", "DUZIA", "PACOTE", "CAIXA", "QUILO", "GRAMA", "LITRO", "MILILITRO"],
  mensagensDeErro.COST_UNIT_REQUIRED,
)

export type Unidade = z.infer<typeof unidadeSchema>

export const unidades: Record<Unidade, { nome: string; sigla: string; unidadePreco: string }> = {
  UNIDADE: { nome: "Unidade", sigla: "un", unidadePreco: "un" },
  DUZIA: { nome: "Dúzia", sigla: "dz", unidadePreco: "dz" },
  PACOTE: { nome: "Pacote", sigla: "pct", unidadePreco: "pct" },
  CAIXA: { nome: "Caixa", sigla: "cx", unidadePreco: "cx" },
  QUILO: { nome: "Quilo", sigla: "kg", unidadePreco: "kg" },
  GRAMA: { nome: "Grama", sigla: "g", unidadePreco: "kg" },
  LITRO: { nome: "Litro", sigla: "l", unidadePreco: "l" },
  MILILITRO: { nome: "Mililitro", sigla: "ml", unidadePreco: "l" },
}

export const custoRequestSchema = z
  .object({
    produto: z.string(mensagensDeErro.COST_PRODUCT_REQUIRED).trim().min(1, mensagensDeErro.COST_PRODUCT_REQUIRED),
    quantidade: z.number(mensagensDeErro.QUANTITY_INVALID).positive(mensagensDeErro.QUANTITY_NOT_POSITIVE),
    dataCompra: z.iso.date(mensagensDeErro.COST_PURCHASE_DATE_INVALID).optional(),
    unidade: unidadeSchema,
    localCompra: z
      .string(mensagensDeErro.COST_PURCHASE_PLACE_REQUIRED)
      .trim()
      .min(1, mensagensDeErro.COST_PURCHASE_PLACE_REQUIRED),
    valorUnitario: z.number(mensagensDeErro.UNIT_PRICE_INVALID).nonnegative(mensagensDeErro.UNIT_PRICE_NEGATIVE).optional(),
    valorTotal: z.number(mensagensDeErro.TOTAL_PRICE_INVALID).nonnegative(mensagensDeErro.TOTAL_PRICE_NEGATIVE).optional(),
    categoria: categoriaSchema,
  })
  .refine((custo) => custo.valorUnitario !== undefined || custo.valorTotal !== undefined, {
    error: mensagensDeErro.PRICE_REQUIRED,
    path: ["valorTotal"],
  })

export type CustoRequest = z.infer<typeof custoRequestSchema>

export interface CustoResponse {
  id: number
  produto: string
  quantidade: number
  dataCompra: string
  unidade: Unidade
  localCompra: string
  valorUnitario: number
  valorTotal: number
  categoria: Categoria
}
