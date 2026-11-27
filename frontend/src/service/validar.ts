import { z } from "zod"

z.config(z.locales.pt())

export function validar<T extends z.ZodType>(schema: T, dados: unknown): z.infer<T> {
  const resultado = schema.safeParse(dados)
  if (!resultado.success) {
    throw new Error(resultado.error.issues[0].message)
  }
  return resultado.data
}
