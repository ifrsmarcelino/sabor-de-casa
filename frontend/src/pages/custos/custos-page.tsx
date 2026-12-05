import { PencilIcon, PlusIcon, ReceiptTextIcon, Trash2Icon } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { EmptyState } from "@/components/empty-state"
import { PageHeader } from "@/components/page-header"
import { opcoesDe, SearchableSelect } from "@/components/searchable-select"
import { SearchInput } from "@/components/search-input"
import { TableCard, TableCardFooter, TableToolbar } from "@/components/table-card"
import { TableLoading } from "@/components/table-loading"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { categorias, unidades, type CustoResponse } from "@/dto/custo"
import { mensagemDoErro } from "@/lib/form"
import { formatarData, formatarMoeda, formatarNumero } from "@/lib/format"
import { CustoFormDialog } from "@/pages/custos/custo-form-dialog"
import { custoService } from "@/service/custo"

const opcoesDeFiltro = opcoesDe({ TODAS: "Todas as categorias", ...categorias })

function CustosPage() {
  const [custos, setCustos] = useState<CustoResponse[]>()
  const [busca, setBusca] = useState("")
  const [categoria, setCategoria] = useState("TODAS")
  const [formAberto, setFormAberto] = useState(false)
  const [editando, setEditando] = useState<CustoResponse>()
  const [excluindo, setExcluindo] = useState<CustoResponse>()

  async function carregar() {
    try {
      setCustos(await custoService.listar())
    } catch (erro) {
      toast.error(mensagemDoErro(erro))
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  function abrirForm(custo?: CustoResponse) {
    setEditando(custo)
    setFormAberto(true)
  }

  function aoSalvar() {
    setFormAberto(false)
    carregar()
  }

  async function excluir() {
    if (!excluindo) return
    try {
      await custoService.excluir(excluindo.id)
      toast.success("Custo excluído.")
      setExcluindo(undefined)
      carregar()
    } catch (erro) {
      toast.error(mensagemDoErro(erro))
    }
  }

  const termo = busca.trim().toLowerCase()
  const filtrados = custos?.filter(
    (custo) =>
      (categoria === "TODAS" || custo.categoria === categoria) &&
      (custo.produto.toLowerCase().includes(termo) || custo.localCompra.toLowerCase().includes(termo)),
  )
  const totalFiltrado = filtrados?.reduce((soma, custo) => soma + custo.valorTotal, 0) ?? 0

  return (
    <>
      <PageHeader eyebrow="Cadastros" title="Custos" description="Compras de ingredientes, embalagens e demais despesas.">
        <Button onClick={() => abrirForm()}>
          <PlusIcon data-icon="inline-start" />
          Novo custo
        </Button>
      </PageHeader>

      <TableCard>
        <TableToolbar>
          <SearchInput value={busca} onChange={setBusca} placeholder="Buscar por produto ou local" />
          <SearchableSelect
            options={opcoesDeFiltro}
            value={categoria}
            onChange={(valor) => setCategoria(valor ?? "TODAS")}
            aria-label="Filtrar por categoria"
            className="h-9 w-full sm:w-56"
          />
        </TableToolbar>

        {filtrados?.length === 0 ? (
          custos?.length === 0 ? (
            <EmptyState icon={ReceiptTextIcon} title="Nenhum custo cadastrado" description="Registre as compras para acompanhar o lucro.">
              <Button onClick={() => abrirForm()}>Cadastrar custo</Button>
            </EmptyState>
          ) : (
            <EmptyState title="Nenhum custo encontrado" description="Tente mudar a busca ou a categoria." />
          )
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead className="text-right">Quantidade</TableHead>
                <TableHead className="text-right">Valor unitário</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!filtrados && <TableLoading columns={7} />}
              {filtrados?.map((custo) => (
                <TableRow key={custo.id}>
                  <TableCell>{formatarData(custo.dataCompra)}</TableCell>
                  <TableCell>
                    <span className="block font-semibold">{custo.produto}</span>
                    <span className="block text-xs text-muted-foreground">{custo.localCompra}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{categorias[custo.categoria]}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {formatarNumero(custo.quantidade)} {unidades[custo.unidade].sigla}
                  </TableCell>
                  <TableCell className="text-right">
                    {formatarMoeda(custo.valorUnitario)}
                    <span className="text-muted-foreground"> / {unidades[custo.unidade].unidadePreco}</span>
                  </TableCell>
                  <TableCell className="text-right font-semibold">{formatarMoeda(custo.valorTotal)}</TableCell>
                  <TableCell className="text-right whitespace-nowrap">
                    <Button variant="ghost" size="icon-sm" aria-label={`Editar ${custo.produto}`} onClick={() => abrirForm(custo)}>
                      <PencilIcon />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="text-destructive hover:text-destructive"
                      aria-label={`Excluir ${custo.produto}`}
                      onClick={() => setExcluindo(custo)}
                    >
                      <Trash2Icon />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {filtrados && filtrados.length > 0 && (
          <TableCardFooter>
            <span>
              {filtrados.length} de {custos?.length} custos
            </span>
            <span>
              Total: <strong className="text-foreground tabular-nums">{formatarMoeda(totalFiltrado)}</strong>
            </span>
          </TableCardFooter>
        )}
      </TableCard>

      <CustoFormDialog open={formAberto} onOpenChange={setFormAberto} custo={editando} onSalvo={aoSalvar} />

      <ConfirmDialog
        open={!!excluindo}
        onOpenChange={(open) => !open && setExcluindo(undefined)}
        title="Excluir custo"
        description={`Tem certeza que deseja excluir a compra de ${excluindo?.produto ?? "este produto"}?`}
        confirmLabel="Excluir"
        destructive
        onConfirm={excluir}
      />
    </>
  )
}

export { CustosPage }
