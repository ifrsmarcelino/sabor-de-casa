const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })
const moedaCompacta = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", notation: "compact" })
const numero = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 3 })
const mes = new Intl.DateTimeFormat("pt-BR", { month: "short" })

export function formatarMoeda(valor: number) {
  return moeda.format(valor)
}

export function formatarMoedaCompacta(valor: number) {
  return moedaCompacta.format(valor)
}

export function formatarNumero(valor: number) {
  return numero.format(valor)
}

export function formatarData(data: string) {
  const [ano, mesDoAno, dia] = data.split("-")
  return `${dia}/${mesDoAno}/${ano}`
}

export function formatarMes(anoMes: string) {
  const [ano, mesDoAno] = anoMes.split("-").map(Number)
  return `${mes.format(new Date(ano, mesDoAno - 1)).replace(".", "")}/${String(ano).slice(2)}`
}

export function formatarTelefone(telefone: string) {
  const digitos = telefone.replace(/\D/g, "")
  if (digitos.length === 11) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`
  }
  if (digitos.length === 10) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`
  }
  return telefone
}

export function dataIso(data: Date) {
  const ano = data.getFullYear()
  const mesDoAno = String(data.getMonth() + 1).padStart(2, "0")
  const dia = String(data.getDate()).padStart(2, "0")
  return `${ano}-${mesDoAno}-${dia}`
}

export function hoje() {
  return dataIso(new Date())
}
