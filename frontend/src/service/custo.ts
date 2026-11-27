import { api } from "@/config/api"
import { custoRequestSchema, type CustoRequest, type CustoResponse } from "@/dto/custo"
import { validar } from "@/service/validar"

async function listar() {
  const { data } = await api.get<CustoResponse[]>("/custos")
  return data
}

async function buscar(id: number) {
  const { data } = await api.get<CustoResponse>(`/custos/${id}`)
  return data
}

async function cadastrar(custo: CustoRequest) {
  const { data } = await api.post<CustoResponse>("/custos", validar(custoRequestSchema, custo))
  return data
}

async function atualizar(id: number, custo: CustoRequest) {
  const { data } = await api.put<CustoResponse>(`/custos/${id}`, validar(custoRequestSchema, custo))
  return data
}

async function excluir(id: number) {
  await api.delete(`/custos/${id}`)
}

export const custoService = { listar, buscar, cadastrar, atualizar, excluir }
