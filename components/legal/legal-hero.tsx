import type { ReactNode } from "react"

import { Badge } from "@/components/ui/badge"

type LegalHeroProps = {
  title: string
  description: string
  /** The date line, e.g. "Last updated November 28, 2026". */
  date: ReactNode
  /** Buttons shown under the date. */
  actions?: ReactNode
  children?: ReactNode
}

/** Title area shared by the legal pages. */
export function LegalHero({ title, description, date, actions, children }: LegalHeroProps) {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-16 pb-12 sm:px-6 sm:pt-24">
      <Badge variant="outline" className="h-6 px-3 uppercase">
        Legal
      </Badge>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </h1>
      <p className="max-w-2xl text-sm text-balance text-muted-foreground sm:text-base">
        {description}
      </p>
      <p className="text-xs uppercase text-muted-foreground">{date}</p>
      {actions && <div className="flex flex-wrap gap-3 print:hidden">{actions}</div>}
      {children}
    </section>
  )
}
