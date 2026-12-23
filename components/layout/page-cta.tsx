import type { ReactNode } from "react"

type PageCtaProps = {
  /** Short text above the title. */
  label?: string
  title: ReactNode
  description: ReactNode
  /** One or more buttons. */
  children: ReactNode
}

/** Closing band at the bottom of a page: what to do next, and the buttons to do it. */
export function PageCta({ label, title, description, children }: PageCtaProps) {
  return (
    <section className="border-t bg-muted/40 print:hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex max-w-2xl flex-col gap-2">
          {label && <p className="text-xs uppercase text-muted-foreground">{label}</p>}
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">{children}</div>
      </div>
    </section>
  )
}
