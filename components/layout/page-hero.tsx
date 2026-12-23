import type { ReactNode } from "react"

import { Badge } from "@/components/ui/badge"

type PageHeroProps = {
  /** Short text in the badge above the title. */
  label: string
  title: ReactNode
  description: ReactNode
  /** Small line under the description, e.g. "Last updated November 28, 2026". */
  meta?: ReactNode
  /** Buttons under the text. */
  actions?: ReactNode
  /** Anything else that belongs in the title area, such as a summary. */
  children?: ReactNode
}

/** Title area at the top of a page. */
export function PageHero({ label, title, description, meta, actions, children }: PageHeroProps) {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-16 pb-12 sm:px-6 sm:pt-24">
      <Badge variant="outline" className="h-6 px-3 uppercase">
        {label}
      </Badge>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </h1>
      <p className="max-w-2xl text-sm text-balance text-muted-foreground sm:text-base">
        {description}
      </p>
      {meta && <p className="text-xs uppercase text-muted-foreground">{meta}</p>}
      {actions && <div className="flex flex-wrap gap-3 print:hidden">{actions}</div>}
      {children}
    </section>
  )
}
