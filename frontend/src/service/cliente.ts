import { api } from "@/config/api"
import { clienteRequestSchema, type ClienteRequest, type ClienteResponse } from "@/dto/cliente"
import { validar } from "@/service/validar"

async function listar() {
  const { data } = await api.get<ClienteResponse[]>("/clientes")
  return data
}

async function buscar(id: number) {
  const { data } = await api.get<ClienteResponse>(`/clientes/${id}`)
  return data
}

async function cadastrar(cliente: ClienteRequest) {
  const { data } = await api.post<ClienteResponse>("/clientes", validar(clienteRequestSchema, cliente))
  return data
}

async function atualizar(id: number, cliente: ClienteRequest) {
  const { data } = await api.put<ClienteResponse>(`/clientes/${id}`, validar(clienteRequestSchema, cliente))
  return data
}

async function excluir(id: number) {
  await api.delete(`/clientes/${id}`)
}

export const clienteService = { listar, buscar, cadastrar, atualizar, excluir }
