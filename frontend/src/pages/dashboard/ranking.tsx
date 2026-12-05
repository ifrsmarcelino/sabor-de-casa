type ItemDoRanking = {
  chave: string | number
  nome: string
  detalhe?: string
  valor: number
  valorFormatado: string
}

function Ranking({ itens }: { itens: ItemDoRanking[] }) {
  const maior = Math.max(...itens.map((item) => item.valor), 0)

  return (
    <ul className="flex flex-col gap-4">
      {itens.map((item) => (
        <li key={item.chave}>
          <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
            <span className="truncate font-semibold">
              {item.nome}
              {item.detalhe && <span className="ml-1.5 font-normal text-muted-foreground">{item.detalhe}</span>}
            </span>
            <span className="font-semibold tabular-nums">{item.valorFormatado}</span>
          </div>
          <div className="h-1.5 rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${maior > 0 ? (item.valor / maior) * 100 : 0}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

export { Ranking }
