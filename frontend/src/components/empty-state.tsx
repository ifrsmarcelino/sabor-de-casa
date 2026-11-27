import { InboxIcon, type LucideIcon } from "lucide-react"

type EmptyStateProps = {
  title: string
  description?: string
  icon?: LucideIcon
  children?: React.ReactNode
}

function EmptyState({ title, description, icon: Icon = InboxIcon, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center px-5 py-12 text-center text-muted-foreground">
      <div className="mb-3 grid size-11 place-items-center rounded-xl bg-brand-soft text-brand">
        <Icon className="size-5" />
      </div>
      <strong className="text-sm text-foreground">{title}</strong>
      {description && <p className="mt-1 max-w-sm text-xs">{description}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}

export { EmptyState }
