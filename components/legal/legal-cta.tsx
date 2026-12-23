import type { ReactNode } from "react"

/** Closing band on a legal page: a question and one button. */
export function LegalCta({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="border-t bg-muted/40 print:hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex max-w-xl flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
        </div>
        {children}
      </div>
    </section>
  )
}
