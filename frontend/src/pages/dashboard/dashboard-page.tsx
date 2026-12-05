import { ArrowRightIcon, BadgeDollarSignIcon, ClockIcon, ReceiptTextIcon, TrendingUpIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { Link } from "react-router"
import { toast } from "sonner"

import { EmptyState } from "@/components/empty-state"
import { StatCard } from "@/components/stat-card"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { categorias } from "@/dto/custo"
import type {
  LucroMensal,
  Periodo,
  ResumoPeriodo,
  TotalPorCategoria,
  TotalPorCliente,
  TotalPorProduto,
} from "@/dto/relatorio"
import { produtos, type VendaResponse } from "@/dto/venda"
import { mensagemDoErro } from "@/lib/form"
import { formatarData, formatarMes, formatarMoeda, formatarNumero, hoje } from "@/lib/format"
import { Ranking } from "@/pages/dashboard/ranking"
import { VendasCustosChart } from "@/pages/dashboard/vendas-custos-chart"
import { relatorioService } from "@/service/relatorio"

type Relatorios = {
  resumo: ResumoPeriodo
  custosPorCategoria: TotalPorCategoria[]
  vendasPorCliente: TotalPorCliente[]
  produtosMaisVendidos: TotalPorProduto[]
  lucroPorMes: LucroMensal[]
  vendasNaoPagas: VendaResponse[]
}

function DashboardPage() {
  const [periodo, setPeriodo] = useState<Periodo>({ inicio: `${new Date().getFullYear()}-01-01`, fim: hoje() })
  const [relatorios, setRelatorios] = useState<Relatorios>()

  useEffect(() => {
    let ignorar = false

    async function carregar() {
      try {
        const [resumo, custosPorCategoria, vendasPorCliente, produtosMaisVendidos, lucroPorMes, vendasNaoPagas] =
          await Promise.all([
            relatorioService.resumo(periodo),
            relatorioService.custosPorCategoria(periodo),
            relatorioService.vendasPorCliente(periodo),
            relatorioService.produtosMaisVendidos(periodo),
            relatorioService.lucroPorMes(periodo),
            relatorioService.vendasNaoPagas(),
          ])
        if (!ignorar) {
          setRelatorios({ resumo, custosPorCategoria, vendasPorCliente, produtosMaisVendidos, lucroPorMes, vendasNaoPagas })
        }
      } catch (erro) {
        if (!ignorar) toast.error(mensagemDoErro(erro))
      }
    }

    carregar()
    return () => {
      ignorar = true
    }
  }, [periodo])

  const pendentes = relatorios?.vendasNaoPagas.length ?? 0
  const aReceber = relatorios?.vendasNaoPagas.reduce((soma, venda) => soma + venda.valorTotal, 0) ?? 0

  return (
    <>
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Resumo do período</h1>
          <p className="text-xs text-muted-foreground">
            {formatarData(periodo.inicio)} a {formatarData(periodo.fim)}
          </p>
        </div>
        <div className="flex gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="inicio">De</Label>
            <Input
              id="inicio"
              type="date"
              value={periodo.inicio}
              max={periodo.fim}
              onChange={(event) => {
                const inicio = event.target.value
                if (inicio && inicio <= periodo.fim) setPeriodo({ ...periodo, inicio })
              }}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="fim">Até</Label>
            <Input
              id="fim"
              type="date"
              value={periodo.fim}
              min={periodo.inicio}
              onChange={(event) => {
                const fim = event.target.value
                if (fim && fim >= periodo.inicio) setPeriodo({ ...periodo, fim })
              }}
            />
          </div>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total vendido"
          value={relatorios ? formatarMoeda(relatorios.resumo.totalVendido) : "…"}
          icon={TrendingUpIcon}
          tone="green"
          footer="Vendas no período"
        />
        <StatCard
          label="Total gasto"
          value={relatorios ? formatarMoeda(relatorios.resumo.totalGasto) : "…"}
          icon={ReceiptTextIcon}
          tone="pink"
          footer="Custos no período"
        />
        <StatCard
          label="Lucro"
          value={relatorios ? formatarMoeda(relatorios.resumo.lucro) : "…"}
          icon={BadgeDollarSignIcon}
          tone="purple"
          footer="Vendas menos custos"
        />
        <StatCard
          label="A receber"
          value={relatorios ? formatarMoeda(aReceber) : "…"}
          icon={ClockIcon}
          tone="gold"
          footer={pendentes === 1 ? "1 venda pendente, de qualquer data" : `${pendentes} vendas pendentes, de qualquer data`}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Vendas e custos por mês</CardTitle>
            <CardDescription>Comparativo mensal dentro do período.</CardDescription>
          </CardHeader>
          <CardContent>
            {!relatorios ? (
              <Skeleton className="h-72 w-full" />
            ) : relatorios.lucroPorMes.length === 0 ? (
              <EmptyState title="Sem movimento no período" description="Registre vendas ou custos para ver o gráfico." />
            ) : (
              <VendasCustosChart meses={relatorios.lucroPorMes} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Produtos mais vendidos</CardTitle>
            <CardDescription>Por valor vendido no período.</CardDescription>
          </CardHeader>
          <CardContent>
            {!relatorios ? (
              <Skeleton className="h-40 w-full" />
            ) : relatorios.produtosMaisVendidos.length === 0 ? (
              <EmptyState title="Nenhuma venda no período" />
            ) : (
              <Ranking
                itens={relatorios.produtosMaisVendidos.map((item) => ({
                  chave: item.produto,
                  nome: produtos[item.produto],
                  detalhe: `${formatarNumero(item.quantidade)} un.`,
                  valor: item.total,
                  valorFormatado: formatarMoeda(item.total),
                }))}
              />
            )}
          </CardContent>
        </Card>

        <Card className="gap-0 pb-0 lg:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle>Lucro por mês</CardTitle>
            <CardDescription>Resultado mensal e lucro acumulado no período.</CardDescription>
          </CardHeader>
          {!relatorios ? (
            <CardContent className="pb-(--card-spacing)">
              <Skeleton className="h-32 w-full" />
            </CardContent>
          ) : relatorios.lucroPorMes.length === 0 ? (
            <EmptyState title="Sem movimento no período" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mês</TableHead>
                  <TableHead className="text-right">Vendas</TableHead>
                  <TableHead className="text-right">Custos</TableHead>
                  <TableHead className="text-right">Lucro</TableHead>
                  <TableHead className="text-right">Acumulado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {relatorios.lucroPorMes.map((mes) => (
                  <TableRow key={mes.mes}>
                    <TableCell className="font-semibold capitalize">{formatarMes(mes.mes)}</TableCell>
                    <TableCell className="text-right">{formatarMoeda(mes.vendas)}</TableCell>
                    <TableCell className="text-right">{formatarMoeda(mes.custos)}</TableCell>
                    <TableCell className={mes.lucro < 0 ? "text-right text-destructive" : "text-right"}>
                      {formatarMoeda(mes.lucro)}
                    </TableCell>
                    <TableCell className={mes.lucroAcumulado < 0 ? "text-right font-semibold text-destructive" : "text-right font-semibold"}>
                      {formatarMoeda(mes.lucroAcumulado)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Custos por categoria</CardTitle>
            <CardDescription>Onde o dinheiro foi gasto.</CardDescription>
          </CardHeader>
          <CardContent>
            {!relatorios ? (
              <Skeleton className="h-40 w-full" />
            ) : relatorios.custosPorCategoria.length === 0 ? (
              <EmptyState title="Nenhum custo no período" />
            ) : (
              <Ranking
                itens={relatorios.custosPorCategoria.map((item) => ({
                  chave: item.categoria,
                  nome: categorias[item.categoria],
                  valor: item.total,
                  valorFormatado: formatarMoeda(item.total),
                }))}
              />
            )}
          </CardContent>
        </Card>

        <Card className="gap-0 pb-0 lg:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle>Quem está devendo</CardTitle>
            <CardDescription>Vendas ainda não pagas, das mais antigas para as mais recentes.</CardDescription>
            <CardAction>
              <Button variant="ghost" size="sm" render={<Link to="/vendas" />} nativeButton={false}>
                Ver vendas
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </CardAction>
          </CardHeader>
          {!relatorios ? (
            <CardContent className="pb-(--card-spacing)">
              <Skeleton className="h-32 w-full" />
            </CardContent>
          ) : relatorios.vendasNaoPagas.length === 0 ? (
            <EmptyState title="Nenhuma venda pendente" description="Todos os clientes estão em dia." />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Produto</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {relatorios.vendasNaoPagas.map((venda) => (
                  <TableRow key={venda.id}>
                    <TableCell>{formatarData(venda.dataVenda)}</TableCell>
                    <TableCell className="font-semibold">{venda.cliente.nome}</TableCell>
                    <TableCell>
                      {formatarNumero(venda.quantidade)}× {produtos[venda.produto]}
                    </TableCell>
                    <TableCell className="text-right font-semibold">{formatarMoeda(venda.valorTotal)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vendas por cliente</CardTitle>
            <CardDescription>Quem mais comprou no período.</CardDescription>
          </CardHeader>
          <CardContent>
            {!relatorios ? (
              <Skeleton className="h-40 w-full" />
            ) : relatorios.vendasPorCliente.length === 0 ? (
              <EmptyState title="Nenhuma venda no período" />
            ) : (
              <Ranking
                itens={relatorios.vendasPorCliente.map((item) => ({
                  chave: item.clienteId,
                  nome: item.cliente,
                  valor: item.total,
                  valorFormatado: formatarMoeda(item.total),
                }))}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </>
  )
}

export { DashboardPage }
