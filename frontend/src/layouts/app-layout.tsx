import { LayoutDashboardIcon, ReceiptTextIcon, ShoppingBasketIcon, UsersIcon } from "lucide-react"
import { NavLink, Outlet, useLocation } from "react-router"

import { AppSidebar } from "@/components/app-sidebar"
import { Topbar } from "@/components/topbar"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar"

const paginas = [
  { caminho: "/", titulo: "Dashboard", icone: LayoutDashboardIcon },
  { caminho: "/vendas", titulo: "Vendas", icone: ShoppingBasketIcon },
  { caminho: "/clientes", titulo: "Clientes", icone: UsersIcon },
  { caminho: "/custos", titulo: "Custos", icone: ReceiptTextIcon },
]

function Navegacao() {
  const { pathname } = useLocation()
  const { setOpenMobile } = useSidebar()

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Gestão</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {paginas.map((pagina) => (
            <SidebarMenuItem key={pagina.caminho}>
              <SidebarMenuButton
                isActive={pathname === pagina.caminho}
                render={<NavLink to={pagina.caminho} end onClick={() => setOpenMobile(false)} />}
              >
                <pagina.icone />
                <span>{pagina.titulo}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

function AppLayout() {
  const { pathname } = useLocation()
  const pagina = paginas.find((item) => item.caminho === pathname)

  return (
    <SidebarProvider>
      <AppSidebar userName="Administrador" userDescription="Gestão da produção">
        <Navegacao />
      </AppSidebar>
      <SidebarInset>
        <Topbar path={["Sabor de Casa", pagina?.titulo ?? "Página não encontrada"]} initials="SC" />
        <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-9 md:py-8">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export { AppLayout }
