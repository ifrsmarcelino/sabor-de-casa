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
        <div className="relative overflow-hidden rounded-2xl border border-[#614772] bg-linear-to-br from-[#4f325f] to-[#382343] p-4">
          <span aria-hidden="true" className="absolute -top-5 right-0 text-7xl text-gold-400/15">
            ✳
          </span>
          <div className="text-[10px] font-extrabold tracking-[0.12em] text-gold-500 uppercase">
            A essência da marca
          </div>
          <strong className="my-2 block font-brand text-lg leading-snug font-normal text-[#fff0dc] italic">
            Feito com carinho.
            <br />
            Gerido com clareza.
          </strong>
          <p className="text-[11px] leading-relaxed text-[#cbbad7]">
            Uma identidade acolhedora para decisões mais inteligentes.
          </p>
        </div>

        <div className="flex items-center gap-2.5 border-t border-sidebar-border px-2 pt-3">
          <Avatar>
            <AvatarFallback>{initials(userName)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <strong className="block truncate text-xs text-white">{userName}</strong>
            <span className="block truncate text-[10px] text-[#b7a5c5]">{userDescription}</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

export { AppSidebar }
