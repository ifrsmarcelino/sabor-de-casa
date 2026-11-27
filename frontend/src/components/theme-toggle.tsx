import { MoonIcon, SunIcon } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))

  function toggle() {
    const next = !dark
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("theme", next ? "dark" : "light")
    setDark(next)
  }

  return (
    <Button
      variant="outline"
      size="icon"
      className="size-9 text-muted-foreground"
      aria-label={dark ? "Usar tema claro" : "Usar tema escuro"}
      onClick={toggle}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </Button>
  )
}

export { ThemeToggle }
