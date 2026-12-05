import { CompassIcon } from "lucide-react"
import { Link } from "react-router"

import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

function NaoEncontradaPage() {
  return (
    <Card>
      <EmptyState icon={CompassIcon} title="Página não encontrada" description="O endereço acessado não existe.">
        <Button render={<Link to="/" />} nativeButton={false}>
          Voltar ao dashboard
        </Button>
      </EmptyState>
    </Card>
  )
}

export { NaoEncontradaPage }
