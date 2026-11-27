import { BellIcon, SearchIcon } from "lucide-react"
import { Fragment } from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

type TopbarProps = {
  path: string[]
  initials: string
  hasNotifications?: boolean
}

function Topbar({ path, initials, hasNotifications = false }: TopbarProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-card/90 px-4 backdrop-blur md:h-20 md:px-9">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="md:hidden" />
        <Breadcrumb>
          <BreadcrumbList>
            {path.map((item, index) => (
              <Fragment key={index}>
                {index > 0 && <BreadcrumbSeparator>/</BreadcrumbSeparator>}
                <BreadcrumbItem>
                  {index === path.length - 1 ? <BreadcrumbPage>{item}</BreadcrumbPage> : item}
                </BreadcrumbItem>
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex items-center gap-3">
        <InputGroup className="hidden h-9 w-56 bg-muted/60 md:flex">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput placeholder="Buscar no sistema" aria-label="Buscar no sistema" className="text-xs" />
        </InputGroup>

        <ThemeToggle />

        <Button variant="outline" size="icon" className="relative size-9 text-muted-foreground" aria-label="Notificações">
          <BellIcon />
          {hasNotifications && (
            <span className="absolute top-2 right-2 size-1.5 rounded-full bg-gold-500 outline-2 outline-card" />
          )}
        </Button>

        <Avatar className="size-9 rounded-xl after:rounded-xl">
          <AvatarFallback className="rounded-xl">{initials}</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}

export { Topbar }
