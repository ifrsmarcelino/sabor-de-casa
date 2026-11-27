type BrandHeroProps = {
  eyebrow?: string
  title: React.ReactNode
  description?: string
  children?: React.ReactNode
}

function BrandHero({ eyebrow, title, description, children }: BrandHeroProps) {
  return (
    <section className="relative mb-6 flex min-h-44 items-center justify-between overflow-hidden rounded-3xl bg-linear-to-r from-[#3b234e] via-[#301b40] to-[#4e2e5e] px-6 py-7 text-white md:px-9 dark:ring-1 dark:ring-border">
      <span aria-hidden="true" className="absolute right-[13%] size-72 rounded-full border border-white/8" />
      <span aria-hidden="true" className="absolute right-[5%] size-56 rounded-full border border-white/8" />
      <div className="relative">
        {eyebrow && (
          <div className="mb-2 text-[10px] font-extrabold tracking-[0.14em] text-[#e4b879] uppercase">
            {eyebrow}
          </div>
        )}
        <h2 className="mb-2 font-brand text-2xl leading-snug text-[#fff7ed] italic md:text-3xl">{title}</h2>
        {description && <p className="max-w-lg text-xs text-[#d4c1db]">{description}</p>}
      </div>
      {children && <div className="relative hidden md:block">{children}</div>}
    </section>
  )
}

export { BrandHero }
