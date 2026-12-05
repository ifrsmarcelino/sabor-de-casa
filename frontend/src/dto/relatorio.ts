import { z } from "zod"

import type { Categoria } from "@/dto/custo"
import { mensagensDeErro } from "@/dto/erro"
import type { Produto } from "@/dto/venda"

export const periodoSchema = z
  .object({
    inicio: z.iso.date(mensagensDeErro.PERIOD_START_DATE_INVALID),
    fim: z.iso.date(mensagensDeErro.PERIOD_END_DATE_INVALID),
  })
  .refine((periodo) => periodo.inicio <= periodo.fim, {
    error: mensagensDeErro.INVALID_PERIOD,
    path: ["fim"],
  })

export type Periodo = z.infer<typeof periodoSchema>

export interface ResumoPeriodo {
  totalVendido: number
  totalGasto: number
  lucro: number
}

export interface TotalPorCategoria {
  categoria: Categoria
  total: number
}

export interface TotalPorCliente {
  clienteId: number
  cliente: string
  total: number
}

export interface TotalPorProduto {
  produto: Produto
  quantidade: number
  total: number
}

export interface LucroMensal {
  mes: string
  vendas: number
  custos: number
  lucro: number
  lucroAcumulado: number
}
