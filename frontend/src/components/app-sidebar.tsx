import { BrandLogo } from "@/components/brand-logo"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"

type AppSidebarProps = {
  children: React.ReactNode
  userName: string
  userDescription: string
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase()
}

function AppSidebar({ children, userName, userDescription }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="px-5 pt-7 pb-4">
        <BrandLogo />
      </SidebarHeader>

      <SidebarContent className="px-2">{children}</SidebarContent>

      <SidebarFooter className="gap-4 px-4 pb-4">
        <div className="flex items-center gap-2.5 border-t border-sidebar-border px-2 pt-3">
          <Avatar>
            <AvatarFallback>{initials(userName)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <strong className="block truncate text-sm text-white">{userName}</strong>
            <span className="block truncate text-xs text-[#b7a5c5]">{userDescription}</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

export { AppSidebar }
