import { api } from "@/config/api"
import {
  periodoSchema,
  type LucroMensal,
  type Periodo,
  type ResumoPeriodo,
  type TotalPorCategoria,
  type TotalPorCliente,
  type TotalPorProduto,
} from "@/dto/relatorio"
import type { VendaResponse } from "@/dto/venda"
import { validar } from "@/service/validar"

async function resumo(periodo: Periodo) {
  const { data } = await api.get<ResumoPeriodo>("/relatorios/resumo", { params: validar(periodoSchema, periodo) })
  return data
}

async function custosPorCategoria(periodo: Periodo) {
  const { data } = await api.get<TotalPorCategoria[]>("/relatorios/custos-por-categoria", { params: validar(periodoSchema, periodo) })
  return data
}

async function vendasPorCliente(periodo: Periodo) {
  const { data } = await api.get<TotalPorCliente[]>("/relatorios/vendas-por-cliente", { params: validar(periodoSchema, periodo) })
  return data
}

async function produtosMaisVendidos(periodo: Periodo) {
  const { data } = await api.get<TotalPorProduto[]>("/relatorios/produtos-mais-vendidos", { params: validar(periodoSchema, periodo) })
  return data
}

async function lucroPorMes(periodo: Periodo) {
  const { data } = await api.get<LucroMensal[]>("/relatorios/lucro-por-mes", { params: validar(periodoSchema, periodo) })
  return data
}

async function vendasNaoPagas() {
  const { data } = await api.get<VendaResponse[]>("/relatorios/vendas-nao-pagas")
  return data
}

export const relatorioService = {
  resumo,
  custosPorCategoria,
  vendasPorCliente,
  produtosMaisVendidos,
  lucroPorMes,
  vendasNaoPagas,
}
