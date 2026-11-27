type PageHeaderProps = {
  eyebrow?: string
  title: string
  description?: string
  children?: React.ReactNode
}

function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row">
      <div>
        {eyebrow && (
          <div className="mb-2 text-[10px] font-extrabold tracking-[0.14em] text-brand uppercase">
            {eyebrow}
          </div>
        )}
        <h1 className="mb-2 text-3xl leading-tight font-bold tracking-tight">{title}</h1>
        {description && <p className="text-[13px] text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2.5">{children}</div>}
    </div>
  )
}

export { PageHeader }
