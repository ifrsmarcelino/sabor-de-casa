import { cn } from "cn"

import { Card } from "@/components/ui/card"

function TableCard({ className, ...props }: React.ComponentProps<"div">) {
  return <Card className={cn("gap-0 py-0", className)} {...props} />
}

function TableToolbar({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-wrap items-center gap-2.5 px-4.5 py-4", className)} {...props} />
}

function TableCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center justify-between gap-3 border-t px-5 py-4 text-[11px] text-muted-foreground", className)}
      {...props}
    />
  )
}

export { TableCard, TableToolbar, TableCardFooter }
