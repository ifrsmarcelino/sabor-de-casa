import { Fragment } from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

type TopbarProps = {
  path: string[]
  initials: string
}

function Topbar({ path }: TopbarProps) {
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
        <ThemeToggle />
        {/* <Avatar className="size-9 rounded-xl after:rounded-xl">
          <AvatarFallback className="rounded-xl">{initials}</AvatarFallback>
        </Avatar> */}
      </div>
    </header>
  )
}

export { Topbar }
