import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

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
import {
  categorias,
  custoRequestSchema,
  unidades,
  type CustoRequest,
  type CustoResponse,
  type Unidade,
} from "@/dto/custo"
import { mensagemDoErro, numeroOpcional, textoOpcional } from "@/lib/form"
import { hoje } from "@/lib/format"
import { custoService } from "@/service/custo"

const opcoesDeCategoria = opcoesDe(categorias)

const opcoesDeUnidade = (Object.keys(unidades) as Unidade[]).map((unidade) => ({
  value: unidade,
  label: `${unidades[unidade].nome} (${unidades[unidade].sigla})`,
}))

type CustoFormProps = {
  custo?: CustoResponse
  onSalvo: () => void
}

function CustoForm({ custo, onSalvo }: CustoFormProps) {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(custoRequestSchema),
    defaultValues: {
      produto: custo?.produto ?? "",
      quantidade: custo?.quantidade,
      dataCompra: custo?.dataCompra ?? hoje(),
      unidade: custo?.unidade,
      localCompra: custo?.localCompra ?? "",
      valorUnitario: custo?.valorUnitario,
      valorTotal: custo?.valorTotal,
      categoria: custo?.categoria,
    },
  })

  const unidade = watch("unidade")

  function limparTotal() {
    setValue("valorTotal", undefined)
  }

  async function salvar(dados: CustoRequest) {
    try {
      if (custo) {
        await custoService.atualizar(custo.id, dados)
        toast.success("Custo atualizado.")
      } else {
        await custoService.cadastrar(dados)
        toast.success("Custo cadastrado.")
      }
      onSalvo()
    } catch (erro) {
      toast.error(mensagemDoErro(erro))
    }
  }

  return (
    <form onSubmit={handleSubmit(salvar)} noValidate>
      <FieldGroup className="grid gap-5 sm:grid-cols-2">
        <Field data-invalid={!!errors.produto} className="sm:col-span-2">
          <FieldLabel htmlFor="produto">Produto</FieldLabel>
          <Input id="produto" autoFocus placeholder="Ex.: Farinha de trigo" aria-invalid={!!errors.produto} {...register("produto")} />
          <FieldError errors={[errors.produto]} />
        </Field>

        <Field data-invalid={!!errors.categoria}>
          <FieldLabel htmlFor="categoria">Categoria</FieldLabel>
          <Controller
            name="categoria"
            control={control}
            render={({ field }) => (
              <SearchableSelect
                id="categoria"
                options={opcoesDeCategoria}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                invalid={!!errors.categoria}
              />
            )}
          />
          <FieldError errors={[errors.categoria]} />
        </Field>

        <Field data-invalid={!!errors.dataCompra}>
          <FieldLabel htmlFor="dataCompra">Data da compra</FieldLabel>
          <Input
            id="dataCompra"
            type="date"
            aria-invalid={!!errors.dataCompra}
            {...register("dataCompra", { setValueAs: textoOpcional })}
          />
          <FieldError errors={[errors.dataCompra]} />
        </Field>

        <Field data-invalid={!!errors.quantidade}>
          <FieldLabel htmlFor="quantidade">Quantidade</FieldLabel>
          <Input
            id="quantidade"
            type="number"
            step="any"
            min="0"
            aria-invalid={!!errors.quantidade}
            {...register("quantidade", { setValueAs: numeroOpcional, onChange: limparTotal })}
          />
          <FieldError errors={[errors.quantidade]} />
        </Field>

        <Field data-invalid={!!errors.unidade}>
          <FieldLabel htmlFor="unidade">Unidade</FieldLabel>
          <Controller
            name="unidade"
            control={control}
            render={({ field }) => (
              <SearchableSelect
                id="unidade"
                options={opcoesDeUnidade}
                value={field.value}
                onChange={(valor) => {
                  field.onChange(valor)
                  limparTotal()
                }}
                onBlur={field.onBlur}
                invalid={!!errors.unidade}
              />
            )}
          />
          <FieldError errors={[errors.unidade]} />
        </Field>

        <Field data-invalid={!!errors.localCompra} className="sm:col-span-2">
          <FieldLabel htmlFor="localCompra">Local da compra</FieldLabel>
          <Input id="localCompra" placeholder="Ex.: Mercado do bairro" aria-invalid={!!errors.localCompra} {...register("localCompra")} />
          <FieldError errors={[errors.localCompra]} />
        </Field>

        <Field data-invalid={!!errors.valorUnitario}>
          <FieldLabel htmlFor="valorUnitario">
            Valor por {unidade ? unidades[unidade].unidadePreco : "unidade"} (R$)
          </FieldLabel>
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
        <Button type="submit" disabled={isSubmitting}>
          Salvar
        </Button>
      </DialogFooter>
    </form>
  )
}

type CustoFormDialogProps = CustoFormProps & {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function CustoFormDialog({ open, onOpenChange, custo, onSalvo }: CustoFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{custo ? "Editar custo" : "Novo custo"}</DialogTitle>
          <DialogDescription>Registre uma compra de ingrediente, embalagem ou outra despesa.</DialogDescription>
        </DialogHeader>
        <CustoForm key={custo?.id ?? "novo"} custo={custo} onSalvo={onSalvo} />
      </DialogContent>
    </Dialog>
  )
}

export { CustoFormDialog }
