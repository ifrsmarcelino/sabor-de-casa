import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { Link } from "react-router"
import { toast } from "sonner"

import { Notice } from "@/components/notice"
import { opcoesDe, SearchableSelect } from "@/components/searchable-select"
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
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import type { ClienteResponse } from "@/dto/cliente"
import { produtos, vendaRequestSchema, type VendaRequest, type VendaResponse } from "@/dto/venda"
import { mensagemDoErro, numeroOpcional, textoOpcional } from "@/lib/form"
import { hoje } from "@/lib/format"
import { vendaService } from "@/service/venda"

const opcoesDeProduto = opcoesDe(produtos)

type VendaFormProps = {
  venda?: VendaResponse
  clientes: ClienteResponse[]
  onSalvo: () => void
}

function VendaForm({ venda, clientes, onSalvo }: VendaFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(vendaRequestSchema),
    defaultValues: {
      dataVenda: venda?.dataVenda ?? hoje(),
      cliente: { id: venda?.cliente.id },
      produto: venda?.produto,
      quantidade: venda?.quantidade ?? 1,
      valorUnitario: venda?.valorUnitario,
      valorTotal: venda?.valorTotal,
    },
  })

  const opcoesDeCliente = clientes.map((cliente) => ({ value: cliente.id, label: cliente.nome }))
  const erroCliente = errors.cliente?.id ?? errors.cliente

  function limparTotal() {
    setValue("valorTotal", undefined)
  }

  async function salvar(dados: VendaRequest) {
    try {
      if (venda) {
        await vendaService.atualizar(venda.id, dados)
        toast.success("Venda atualizada.")
      } else {
        await vendaService.cadastrar(dados)
        toast.success("Venda registrada.")
      }
      onSalvo()
    } catch (erro) {
      toast.error(mensagemDoErro(erro))
    }
  }

  return (
    <form onSubmit={handleSubmit(salvar)} noValidate>
      {clientes.length === 0 && (
        <Notice className="mb-5">
          Nenhum cliente cadastrado.{" "}
          <Link to="/clientes" className="font-semibold text-brand underline-offset-2 hover:underline">
            Cadastre um cliente
          </Link>{" "}
          antes de registrar vendas.
        </Notice>
      )}

      <FieldGroup className="grid gap-5 sm:grid-cols-2">
        <Field data-invalid={!!erroCliente}>
          <FieldLabel htmlFor="cliente">Cliente</FieldLabel>
          <Controller
            name="cliente.id"
            control={control}
            render={({ field }) => (
              <SearchableSelect
                id="cliente"
                options={opcoesDeCliente}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                placeholder="Selecione o cliente"
                invalid={!!erroCliente}
              />
            )}
          />
          <FieldError errors={[erroCliente]} />
        </Field>

        <Field data-invalid={!!errors.dataVenda}>
          <FieldLabel htmlFor="dataVenda">Data da venda</FieldLabel>
          <Input
            id="dataVenda"
            type="date"
            aria-invalid={!!errors.dataVenda}
            {...register("dataVenda", { setValueAs: textoOpcional })}
          />
          <FieldError errors={[errors.dataVenda]} />
        </Field>

        <Field data-invalid={!!errors.produto}>
          <FieldLabel htmlFor="produto">Produto</FieldLabel>
          <Controller
            name="produto"
            control={control}
            render={({ field }) => (
              <SearchableSelect
                id="produto"
                options={opcoesDeProduto}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                invalid={!!errors.produto}
              />
            )}
          />
          <FieldError errors={[errors.produto]} />
        </Field>

        <Field data-invalid={!!errors.quantidade}>
          <FieldLabel htmlFor="quantidade">Quantidade</FieldLabel>
          <Input
            id="quantidade"
            type="number"
            step="1"
            min="1"
            aria-invalid={!!errors.quantidade}
            {...register("quantidade", { setValueAs: numeroOpcional, onChange: limparTotal })}
          />
          <FieldError errors={[errors.quantidade]} />
        </Field>

        <Field data-invalid={!!errors.valorUnitario}>
          <FieldLabel htmlFor="valorUnitario">Valor unitário (R$)</FieldLabel>
          <Input
            id="valorUnitario"
            type="number"
            step="0.01"
            min="0"
            placeholder="Calculado pelo total"
            aria-invalid={!!errors.valorUnitario}
            {...register("valorUnitario", { setValueAs: numeroOpcional, onChange: limparTotal })}
          />
          <FieldError errors={[errors.valorUnitario]} />
        </Field>

        <Field data-invalid={!!errors.valorTotal}>
          <FieldLabel htmlFor="valorTotal">Valor total (R$)</FieldLabel>
          <Input
            id="valorTotal"
            type="number"
            step="0.01"
            min="0"
            placeholder="Calculado pelo unitário"
            aria-invalid={!!errors.valorTotal}
            {...register("valorTotal", {
              setValueAs: numeroOpcional,
              onChange: () => setValue("valorUnitario", undefined),
            })}
          />
          <FieldError errors={[errors.valorTotal]} />
        </Field>

        <FieldDescription className="sm:col-span-2">
          Informe o valor unitário ou o total: o outro é calculado ao salvar.
        </FieldDescription>
      </FieldGroup>

      <DialogFooter className="mt-6">
        <DialogClose render={<Button type="button" variant="outline" />}>Cancelar</DialogClose>
        <Button type="submit" disabled={isSubmitting || clientes.length === 0}>
          Salvar
        </Button>
      </DialogFooter>
    </form>
  )
}

type VendaFormDialogProps = VendaFormProps & {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function VendaFormDialog({ open, onOpenChange, venda, clientes, onSalvo }: VendaFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{venda ? "Editar venda" : "Nova venda"}</DialogTitle>
          <DialogDescription>Cada venda registra um único produto. Novas vendas começam como pendentes.</DialogDescription>
        </DialogHeader>
        <VendaForm key={venda?.id ?? "nova"} venda={venda} clientes={clientes} onSalvo={onSalvo} />
      </DialogContent>
    </Dialog>
  )
}

export { VendaFormDialog }
