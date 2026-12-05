import { PencilIcon, PlusIcon, Trash2Icon, UsersIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { EmptyState } from "@/components/empty-state"
import { PageHeader } from "@/components/page-header"
import { SearchInput } from "@/components/search-input"
import { TableCard, TableCardFooter, TableToolbar } from "@/components/table-card"
import { TableLoading } from "@/components/table-loading"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { ClienteResponse } from "@/dto/cliente"
import { mensagemDoErro } from "@/lib/form"
import { formatarTelefone } from "@/lib/format"
import { ClienteFormDialog } from "@/pages/clientes/cliente-form-dialog"
import { clienteService } from "@/service/cliente"

function ClientesPage() {
  const [clientes, setClientes] = useState<ClienteResponse[]>()
  const [busca, setBusca] = useState("")
  const [formAberto, setFormAberto] = useState(false)
  const [editando, setEditando] = useState<ClienteResponse>()
  const [excluindo, setExcluindo] = useState<ClienteResponse>()

  async function carregar() {
    try {
      setClientes(await clienteService.listar())
    } catch (erro) {
      toast.error(mensagemDoErro(erro))
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  function abrirForm(cliente?: ClienteResponse) {
    setEditando(cliente)
    setFormAberto(true)
  }

  function aoSalvar() {
    setFormAberto(false)
    carregar()
  }

  async function excluir() {
    if (!excluindo) return
    try {
      await clienteService.excluir(excluindo.id)
      toast.success("Cliente excluído.")
      setExcluindo(undefined)
      carregar()
    } catch (erro) {
      toast.error(mensagemDoErro(erro))
    }
  }

  const termo = busca.trim().toLowerCase()
  const digitos = termo.replace(/\D/g, "")
  const filtrados = clientes?.filter(
    (cliente) => cliente.nome.toLowerCase().includes(termo) || (digitos !== "" && cliente.telefone.includes(digitos)),
  )

  return (
    <>
      <PageHeader eyebrow="Cadastros" title="Clientes" description="Quem compra os produtos da Sabor de Casa.">
        <Button onClick={() => abrirForm()}>
          <PlusIcon data-icon="inline-start" />
          Novo cliente
        </Button>
      </PageHeader>

      <TableCard>
        <TableToolbar>
          <SearchInput value={busca} onChange={setBusca} placeholder="Buscar por nome ou telefone" />
        </TableToolbar>

        {filtrados?.length === 0 ? (
          clientes?.length === 0 ? (
            <EmptyState icon={UsersIcon} title="Nenhum cliente cadastrado" description="Cadastre o primeiro cliente para registrar vendas.">
              <Button onClick={() => abrirForm()}>Cadastrar cliente</Button>
            </EmptyState>
          ) : (
            <EmptyState title="Nenhum cliente encontrado" description="Tente buscar por outro nome ou telefone." />
          )
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!filtrados && <TableLoading columns={3} />}
              {filtrados?.map((cliente) => (
                <TableRow key={cliente.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="size-8">
                        <AvatarFallback className="text-xs">{cliente.nome[0].toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <span className="font-semibold">{cliente.nome}</span>
                    </div>
                  </TableCell>
                  <TableCell>{formatarTelefone(cliente.telefone)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon-sm" aria-label={`Editar ${cliente.nome}`} onClick={() => abrirForm(cliente)}>
                      <PencilIcon />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="text-destructive hover:text-destructive"
                      aria-label={`Excluir ${cliente.nome}`}
                      onClick={() => setExcluindo(cliente)}
                    >
                      <Trash2Icon />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {filtrados && filtrados.length > 0 && (
          <TableCardFooter>
            {filtrados.length} de {clientes?.length} clientes
          </TableCardFooter>
        )}
      </TableCard>

      <ClienteFormDialog open={formAberto} onOpenChange={setFormAberto} cliente={editando} onSalvo={aoSalvar} />

      <ConfirmDialog
        open={!!excluindo}
        onOpenChange={(open) => !open && setExcluindo(undefined)}
        title="Excluir cliente"
        description={`Tem certeza que deseja excluir ${excluindo?.nome ?? "este cliente"}? Clientes com vendas não podem ser excluídos.`}
        confirmLabel="Excluir"
        destructive
        onConfirm={excluir}
      />
    </>
  )
}

export { ClientesPage }
