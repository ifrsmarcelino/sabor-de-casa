import { cn } from "cn"

function BrandMark({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-xl border border-gold-400/60 bg-[#3b2349] text-gold-400",
        className
      )}
    >
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="size-7">
        <rect x="11" y="12" width="26" height="27" rx="3" strokeWidth="2" />
        <rect x="15" y="23" width="18" height="11" rx="1.5" strokeWidth="2" />
        <path d="M11 20h26M16 8h16M18 17h1m5 0h1m5 0h1" strokeWidth="2.8" />
        <path d="M8 35c-5-8-6-15-2-19M40 35c5-8 6-15 2-19" strokeWidth="1.8" />
      </svg>
    </div>
  )
}

function BrandLogo() {
  return (
    <div className="flex items-center gap-3">
      <BrandMark />
      <div>
        <div className="font-brand text-2xl leading-none whitespace-nowrap text-gold-400 italic">
          Sabor de Casa
        </div>
        <div className="mt-1.5 text-2xs tracking-[0.12em] whitespace-nowrap text-[#ac98bd] uppercase">
          Gestão artesanal
        </div>
      </div>
    </div>
  )
}

export { BrandMark, BrandLogo }
