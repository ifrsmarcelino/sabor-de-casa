import axios, { type AxiosError } from "axios"

import { mensagensDeErro, type Erro } from "@/dto/erro"

export const api = axios.create({
  baseURL: "/api",
})

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<Erro>) => {
    if (!error.response) {
      return Promise.reject(new Error(mensagensDeErro.NETWORK_ERROR))
    }

    const codigo = error.response.data?.codigo
    const mensagem = (codigo && mensagensDeErro[codigo]) || mensagensDeErro.UNEXPECTED_ERROR
    return Promise.reject(new Error(mensagem))
  },
)
