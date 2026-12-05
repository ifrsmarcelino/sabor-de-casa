import { CheckIcon, PencilIcon, PlusIcon, ShoppingBasketIcon, Trash2Icon } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { EmptyState } from "@/components/empty-state"
import { PageHeader } from "@/components/page-header"
import { SearchInput } from "@/components/search-input"
import { TableCard, TableCardFooter, TableToolbar } from "@/components/table-card"
import { TableLoading } from "@/components/table-loading"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { ClienteResponse } from "@/dto/cliente"
import { produtos, type VendaResponse } from "@/dto/venda"
import { mensagemDoErro } from "@/lib/form"
import { formatarData, formatarMoeda, formatarNumero } from "@/lib/format"
import { VendaFormDialog } from "@/pages/vendas/venda-form-dialog"
import { clienteService } from "@/service/cliente"
import { vendaService } from "@/service/venda"

type Situacao = "todas" | "pendentes" | "pagas"

function VendasPage() {
  const [vendas, setVendas] = useState<VendaResponse[]>()
  const [clientes, setClientes] = useState<ClienteResponse[]>([])
  const [busca, setBusca] = useState("")
  const [situacao, setSituacao] = useState<Situacao>("todas")
  const [formAberto, setFormAberto] = useState(false)
  const [editando, setEditando] = useState<VendaResponse>()
  const [pagando, setPagando] = useState<VendaResponse>()
  const [excluindo, setExcluindo] = useState<VendaResponse>()

  async function carregar() {
    try {
      const [listaDeVendas, listaDeClientes] = await Promise.all([vendaService.listar(), clienteService.listar()])
      setVendas(listaDeVendas)
      setClientes(listaDeClientes)
    } catch (erro) {
      toast.error(mensagemDoErro(erro))
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  function abrirForm(venda?: VendaResponse) {
    setEditando(venda)
    setFormAberto(true)
  }

  function aoSalvar() {
    setFormAberto(false)
    carregar()
  }

  async function marcarComoPaga() {
    if (!pagando) return
    try {
      await vendaService.marcarComoPaga(pagando.id)
      toast.success("Venda marcada como paga.")
      setPagando(undefined)
      carregar()
    } catch (erro) {
      toast.error(mensagemDoErro(erro))
    }
  }

  async function excluir() {
    if (!excluindo) return
    try {
      await vendaService.excluir(excluindo.id)
      toast.success("Venda excluída.")
      setExcluindo(undefined)
      carregar()
    } catch (erro) {
      toast.error(mensagemDoErro(erro))
    }
  }

  const termo = busca.trim().toLowerCase()
  const filtradas = vendas?.filter(
    (venda) =>
      (situacao === "todas" || venda.pago === (situacao === "pagas")) &&
      (venda.cliente.nome.toLowerCase().includes(termo) || produtos[venda.produto].toLowerCase().includes(termo)),
  )
  const totalFiltrado = filtradas?.reduce((soma, venda) => soma + venda.valorTotal, 0) ?? 0

  return (
    <>
      <PageHeader eyebrow="Movimento" title="Vendas" description="Pedidos dos clientes e o que ainda falta receber.">
        <Button onClick={() => abrirForm()}>
          <PlusIcon data-icon="inline-start" />
          Nova venda
        </Button>
      </PageHeader>

      <TableCard>
        <TableToolbar className="justify-between">
          <SearchInput value={busca} onChange={setBusca} placeholder="Buscar por cliente ou produto" />
          <Tabs value={situacao} onValueChange={(valor) => setSituacao(valor as Situacao)}>
            <TabsList>
              <TabsTrigger value="todas">Todas</TabsTrigger>
              <TabsTrigger value="pendentes">Pendentes</TabsTrigger>
              <TabsTrigger value="pagas">Pagas</TabsTrigger>
            </TabsList>
          </Tabs>
        </TableToolbar>

        {filtradas?.length === 0 ? (
          vendas?.length === 0 ? (
            <EmptyState icon={ShoppingBasketIcon} title="Nenhuma venda registrada" description="Registre a primeira venda para acompanhar o faturamento.">
              <Button onClick={() => abrirForm()}>Registrar venda</Button>
            </EmptyState>
          ) : (
            <EmptyState title="Nenhuma venda encontrada" description="Tente mudar a busca ou a situação." />
          )
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead className="text-right">Qtd.</TableHead>
                <TableHead className="text-right">Valor unitário</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Situação</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!filtradas && <TableLoading columns={8} />}
              {filtradas?.map((venda) => (
                <TableRow key={venda.id}>
                  <TableCell>{formatarData(venda.dataVenda)}</TableCell>
                  <TableCell className="font-semibold">{venda.cliente.nome}</TableCell>
                  <TableCell>{produtos[venda.produto]}</TableCell>
                  <TableCell className="text-right">{formatarNumero(venda.quantidade)}</TableCell>
                  <TableCell className="text-right">{formatarMoeda(venda.valorUnitario)}</TableCell>
                  <TableCell className="text-right font-semibold">{formatarMoeda(venda.valorTotal)}</TableCell>
                  <TableCell>
                    <Badge variant={venda.pago ? "success" : "warning"} dot>
                      {venda.pago ? "Paga" : "Pendente"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap">
                    {!venda.pago && (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-success hover:text-success"
                        aria-label={`Marcar venda de ${venda.cliente.nome} como paga`}
                        onClick={() => setPagando(venda)}
                      >
                        <CheckIcon />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Editar venda de ${venda.cliente.nome}`}
                      onClick={() => abrirForm(venda)}
                    >
                      <PencilIcon />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="text-destructive hover:text-destructive"
                      aria-label={`Excluir venda de ${venda.cliente.nome}`}
                      onClick={() => setExcluindo(venda)}
                    >
                      <Trash2Icon />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {filtradas && filtradas.length > 0 && (
          <TableCardFooter>
            <span>
              {filtradas.length} de {vendas?.length} vendas
            </span>
            <span>
              Total: <strong className="text-foreground tabular-nums">{formatarMoeda(totalFiltrado)}</strong>
            </span>
          </TableCardFooter>
        )}
      </TableCard>

      <VendaFormDialog
        open={formAberto}
        onOpenChange={setFormAberto}
        venda={editando}
        clientes={clientes}
        onSalvo={aoSalvar}
      />

      <ConfirmDialog
        open={!!pagando}
        onOpenChange={(open) => !open && setPagando(undefined)}
        title="Marcar como paga"
        description={
          pagando &&
          `Confirma o recebimento de ${formatarMoeda(pagando.valorTotal)} de ${pagando.cliente.nome}? Essa ação não pode ser desfeita.`
        }
        confirmLabel="Confirmar pagamento"
        onConfirm={marcarComoPaga}
      />

      <ConfirmDialog
        open={!!excluindo}
        onOpenChange={(open) => !open && setExcluindo(undefined)}
        title="Excluir venda"
        description={`Tem certeza que deseja excluir a venda de ${excluindo?.cliente.nome ?? "este cliente"}?`}
        confirmLabel="Excluir"
        destructive
        onConfirm={excluir}
      />
    </>
  )
}

export { VendasPage }
