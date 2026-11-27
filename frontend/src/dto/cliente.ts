import { z } from "zod"

import { mensagensDeErro } from "@/dto/erro"

export const clienteRequestSchema = z.object({
  nome: z.string(mensagensDeErro.CUSTOMER_NAME_REQUIRED).trim().min(1, mensagensDeErro.CUSTOMER_NAME_REQUIRED),
  telefone: z
    .string(mensagensDeErro.CUSTOMER_PHONE_INVALID)
    .refine((telefone) => /^\d{10,11}$/.test(telefone.replace(/\D/g, "")), mensagensDeErro.CUSTOMER_PHONE_INVALID),
})

export type ClienteRequest = z.infer<typeof clienteRequestSchema>

export interface ClienteResponse {
  id: number
  nome: string
  telefone: string
}
