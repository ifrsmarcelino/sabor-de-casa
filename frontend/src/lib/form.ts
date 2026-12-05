import { mensagensDeErro } from "@/dto/erro"

export function numeroOpcional(valor: string) {
  return valor === "" ? undefined : Number(valor)
}

export function textoOpcional(valor: string) {
  return valor === "" ? undefined : valor
}

export function mensagemDoErro(erro: unknown) {
  return erro instanceof Error ? erro.message : mensagensDeErro.UNEXPECTED_ERROR
}
