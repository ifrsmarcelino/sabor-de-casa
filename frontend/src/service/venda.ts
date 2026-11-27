import { api } from "@/config/api"
import { vendaRequestSchema, type VendaRequest, type VendaResponse } from "@/dto/venda"
import { validar } from "@/service/validar"

async function listar() {
  const { data } = await api.get<VendaResponse[]>("/vendas")
  return data
}

async function buscar(id: number) {
  const { data } = await api.get<VendaResponse>(`/vendas/${id}`)
  return data
}

async function cadastrar(venda: VendaRequest) {
  const { data } = await api.post<VendaResponse>("/vendas", validar(vendaRequestSchema, venda))
  return data
}

async function atualizar(id: number, venda: VendaRequest) {
  const { data } = await api.put<VendaResponse>(`/vendas/${id}`, validar(vendaRequestSchema, venda))
  return data
}

async function excluir(id: number) {
  await api.delete(`/vendas/${id}`)
}

async function marcarComoPaga(id: number) {
  const { data } = await api.patch<VendaResponse>(`/vendas/${id}/pagar`)
  return data
}

export const vendaService = { listar, buscar, cadastrar, atualizar, excluir, marcarComoPaga }
