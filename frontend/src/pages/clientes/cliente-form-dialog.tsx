import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { clienteRequestSchema, type ClienteRequest, type ClienteResponse } from "@/dto/cliente"
import { mensagemDoErro } from "@/lib/form"
import { formatarTelefone } from "@/lib/format"
import { clienteService } from "@/service/cliente"

type ClienteFormProps = {
  cliente?: ClienteResponse
  onSalvo: () => void
}

function ClienteForm({ cliente, onSalvo }: ClienteFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(clienteRequestSchema),
    defaultValues: {
      nome: cliente?.nome ?? "",
      telefone: cliente ? formatarTelefone(cliente.telefone) : "",
    },
  })

  async function salvar(dados: ClienteRequest) {
    try {
      if (cliente) {
        await clienteService.atualizar(cliente.id, dados)
        toast.success("Cliente atualizado.")
      } else {
        await clienteService.cadastrar(dados)
        toast.success("Cliente cadastrado.")
      }
      onSalvo()
    } catch (erro) {
      toast.error(mensagemDoErro(erro))
    }
  }

  return (
    <form onSubmit={handleSubmit(salvar)} noValidate>
      <FieldGroup>
        <Field data-invalid={!!errors.nome}>
          <FieldLabel htmlFor="nome">Nome</FieldLabel>
          <Input id="nome" autoFocus aria-invalid={!!errors.nome} {...register("nome")} />
          <FieldError errors={[errors.nome]} />
        </Field>

        <Field data-invalid={!!errors.telefone}>
          <FieldLabel htmlFor="telefone">Telefone</FieldLabel>
          <Input
            id="telefone"
            type="tel"
            placeholder="(51) 99999-9999"
            aria-invalid={!!errors.telefone}
            {...register("telefone", {
              onBlur: (event) => setValue("telefone", formatarTelefone(event.target.value)),
            })}
          />
          <FieldError errors={[errors.telefone]} />
        </Field>
      </FieldGroup>

      <DialogFooter className="mt-6">
        <DialogClose render={<Button type="button" variant="outline" />}>Cancelar</DialogClose>
        <Button type="submit" disabled={isSubmitting}>
          Salvar
        </Button>
      </DialogFooter>
    </form>
  )
}

type ClienteFormDialogProps = ClienteFormProps & {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function ClienteFormDialog({ open, onOpenChange, cliente, onSalvo }: ClienteFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{cliente ? "Editar cliente" : "Novo cliente"}</DialogTitle>
          <DialogDescription>Informe o nome e o telefone com DDD.</DialogDescription>
        </DialogHeader>
        <ClienteForm key={cliente?.id ?? "novo"} cliente={cliente} onSalvo={onSalvo} />
      </DialogContent>
    </Dialog>
  )
}

export { ClienteFormDialog }
