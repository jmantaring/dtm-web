import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  TableOfContents,
  TableOfContentsMenu,
  type TocItem,
} from "@/components/layout/table-of-contents"

export type LegalSection = {
  /** Public link to the section, so don't rename it once published. */
  id: string
  /** Short label for the table of contents. */
  nav: string
  /** Question-style heading, phrased the way visitors would ask it. */
  title: string
  /** One-line plain-language summary shown before the full text. */
  summary: ReactNode
  /** Why this section isn't settled yet. Shows a "Draft" note with this reason. */
  draft?: string
  /** Tables or cards, shown at full width before the text. */
  data?: ReactNode
  /** Plain HTML: links, bold text and h3 headings are styled here, not where they're written. */
  body?: ReactNode
  /** Parts of the section that get their own indented entry in the table of contents. */
  children?: readonly TocItem[]
}

/** Links and bold text inside a section. */
const inlineText =
  "[&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-foreground"

/**
 * Table of contents and full text of a legal page. Sections have no numbers, because numbers would
 * shift whenever a section is added. Refer to a section by name and link to its id instead.
 */
export function LegalSections({ sections }: { sections: readonly LegalSection[] }) {
  const tocItems = sections.map(({ id, nav, children }) => ({ id, title: nav, children }))

  return (
    <section className="border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[14rem_1fr] md:gap-12 print:block print:py-6">
        <aside className="hidden md:block print:hidden">
          <TableOfContents items={tocItems} />
        </aside>

        <div className="flex min-w-0 flex-col gap-12">
          <div className="md:hidden print:hidden">
            <TableOfContentsMenu items={tocItems} />
          </div>

          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="flex scroll-mt-24 flex-col gap-3"
            >
              <h2
                id={`${section.id}-heading`}
                className="text-xl font-semibold tracking-tight sm:text-2xl print:break-after-avoid"
              >
                <a href={`#${section.id}`} className="group/anchor inline-flex gap-2">
                  <span>{section.title}</span>
                  <span
                    aria-hidden
                    className="text-muted-foreground opacity-0 transition-opacity group-hover/anchor:opacity-100 group-focus-visible/anchor:opacity-100"
                  >
                    #
                  </span>
                </a>
              </h2>
              <p className="max-w-[68ch] border-l-2 pl-3 text-sm text-foreground sm:text-base">
                <strong>In short:</strong> {section.summary}
              </p>
              {section.draft && (
                // Same text size as the body, so that 68ch gives the same width.
                <Alert
                  role="note"
                  className="max-w-[68ch] gap-2 border-dashed border-primary p-4 text-sm sm:text-base"
                >
                  <AlertTitle>
                    <Badge>Draft</Badge>
                  </AlertTitle>
                  <AlertDescription className="text-sm text-pretty">
                    {section.draft}
                  </AlertDescription>
                </Alert>
              )}
              {section.data && (
                <div className={cn("flex flex-col gap-6 py-3", inlineText)}>{section.data}</div>
              )}
              {section.body && (
                <div
                  className={cn(
                    "flex max-w-[68ch] flex-col gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base",
                    "[&_h3]:pt-3 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground print:[&_h3]:break-after-avoid",
                    inlineText
                  )}
                >
                  {section.body}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
