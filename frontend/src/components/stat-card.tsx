import type { LucideIcon } from "lucide-react"
import { cn } from "cn"

import { Card } from "@/components/ui/card"

const tones = {
  purple: "bg-brand-soft text-brand",
  gold: "bg-gold-500/15 text-gold-600 dark:text-gold-400",
  green: "bg-success-soft text-success",
  pink: "bg-destructive-soft text-destructive",
}

type StatCardProps = {
  label: string
  value: string
  icon: LucideIcon
  tone?: keyof typeof tones
  footer?: React.ReactNode
}

function StatCard({ label, value, icon: Icon, tone = "purple", footer }: StatCardProps) {
  return (
    <Card className="min-h-36 gap-0 px-5">
      <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
        <span>{label}</span>
        <div className={cn("grid size-9 place-items-center rounded-xl", tones[tone])}>
          <Icon className="size-[18px]" />
        </div>
      </div>
      <div className="mt-3 text-2xl leading-tight font-extrabold tracking-tighter tabular-nums">{value}</div>
      {footer && <div className="mt-2 text-[10px] text-muted-foreground">{footer}</div>}
    </Card>
  )
}

export { StatCard }
