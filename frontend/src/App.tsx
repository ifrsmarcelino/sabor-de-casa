import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"

import { AppLayout } from "@/layouts/app-layout"
import { ClientesPage } from "@/pages/clientes/clientes-page"
import { CustosPage } from "@/pages/custos/custos-page"
import { DashboardPage } from "@/pages/dashboard/dashboard-page"
import { NaoEncontradaPage } from "@/pages/nao-encontrada-page"
import { VendasPage } from "@/pages/vendas/vendas-page"

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <DashboardPage /> },
      { path: "/vendas", element: <VendasPage /> },
      { path: "/clientes", element: <ClientesPage /> },
      { path: "/custos", element: <CustosPage /> },
      { path: "*", element: <NaoEncontradaPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
