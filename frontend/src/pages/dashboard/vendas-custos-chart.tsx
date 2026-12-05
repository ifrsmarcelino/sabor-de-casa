import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import type { LucroMensal } from "@/dto/relatorio"
import { formatarMes, formatarMoeda, formatarMoedaCompacta } from "@/lib/format"

const config = {
  vendas: { label: "Vendas", color: "var(--chart-1)" },
  custos: { label: "Custos", color: "var(--chart-2)" },
} satisfies ChartConfig

function VendasCustosChart({ meses }: { meses: LucroMensal[] }) {
  const dados = meses.map((mes) => ({ mes: formatarMes(mes.mes), vendas: mes.vendas, custos: mes.custos }))

  return (
    <ChartContainer config={config} className="aspect-auto h-72 w-full">
      <BarChart data={dados} barGap={2} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="mes" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={72} tickFormatter={(valor: number) => formatarMoedaCompacta(valor)} />
        <ChartTooltip
          cursor={{ fill: "var(--muted)" }}
          content={
            <ChartTooltipContent
              formatter={(valor, nome) => (
                <div className="flex w-full items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <span className="size-2.5 rounded-[2px]" style={{ background: `var(--color-${nome})` }} />
                    {config[nome as keyof typeof config].label}
                  </span>
                  <span className="font-medium text-foreground tabular-nums">{formatarMoeda(Number(valor))}</span>
                </div>
              )}
            />
          }
        />
        <ChartLegend content={<ChartLegendContent />} itemSorter={null} />
        <Bar dataKey="vendas" fill="var(--color-vendas)" radius={[4, 4, 0, 0]} maxBarSize={28} />
        <Bar dataKey="custos" fill="var(--color-custos)" radius={[4, 4, 0, 0]} maxBarSize={28} />
      </BarChart>
    </ChartContainer>
  )
}

export { VendasCustosChart }
