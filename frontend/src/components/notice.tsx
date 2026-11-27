import { InfoIcon } from "lucide-react"
import { cn } from "cn"

function Notice({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center gap-2 rounded-lg bg-muted px-3.5 py-3 text-[11px] text-muted-foreground", className)}
      {...props}
    >
      <InfoIcon className="size-4 shrink-0 text-brand" />
      <div>{children}</div>
    </div>
  )
}

export { Notice }
