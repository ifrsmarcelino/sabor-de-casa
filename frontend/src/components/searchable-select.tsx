import { cn } from "cn"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

type Opcao<T> = {
  value: T
  label: string
}

type SearchableSelectProps<T> = {
  id?: string
  options: Opcao<T>[]
  value: T | null | undefined
  onChange: (value: T | undefined) => void
  onBlur?: () => void
  placeholder?: string
  invalid?: boolean
  className?: string
  "aria-label"?: string
}

function SearchableSelect<T extends string | number>({
  id,
  options,
  value,
  onChange,
  onBlur,
  placeholder = "Selecione",
  invalid = false,
  className,
  "aria-label": ariaLabel,
}: SearchableSelectProps<T>) {
  const selecionada = options.find((opcao) => opcao.value === value) ?? null

  return (
    <Combobox
      items={options}
      value={selecionada}
      onValueChange={(opcao) => onChange(opcao?.value)}
      itemToStringLabel={(opcao) => opcao.label}
      isItemEqualToValue={(a, b) => a.value === b.value}
    >
      <ComboboxInput
        id={id}
        placeholder={placeholder}
        aria-label={ariaLabel}
        aria-invalid={invalid}
        onBlur={onBlur}
        className={cn("w-full text-foreground", className)}
      />
      <ComboboxContent>
        <ComboboxEmpty>Nenhum resultado encontrado.</ComboboxEmpty>
        <ComboboxList>
          {(opcao: Opcao<T>) => (
            <ComboboxItem key={opcao.value} value={opcao}>
              {opcao.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

function opcoesDe<T extends string>(rotulos: Record<T, string>): Opcao<T>[] {
  return (Object.entries(rotulos) as [T, string][]).map(([value, label]) => ({ value, label }))
}

export { SearchableSelect, opcoesDe, type Opcao }
