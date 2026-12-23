import type { ReactNode } from "react"
import type { Icon } from "@phosphor-icons/react"
import { CheckIcon, XIcon } from "@phosphor-icons/react/ssr"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

type SummaryList = { title: string; items: readonly string[] }

type LegalSummaryProps = {
  yes: SummaryList
  no: SummaryList
  footnote: ReactNode
}

/** "The short version": two lists at the top of a legal page. */
export function LegalSummary({ yes, no, footnote }: LegalSummaryProps) {
  return (
    <Card className="mt-2 max-w-3xl gap-0 pt-0">
      <CardHeader className="border-b bg-muted/40 pt-(--card-spacing)">
        <CardTitle className="font-semibold">
          <h2>The short version</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid px-0 sm:grid-cols-2">
        <SummaryColumn {...yes} icon={CheckIcon} className="border-b sm:border-r sm:border-b-0" />
        <SummaryColumn {...no} icon={XIcon} iconClassName="text-destructive" />
      </CardContent>
      <CardFooter className="text-muted-foreground">
        <p>{footnote}</p>
      </CardFooter>
    </Card>
  )
}

type SummaryColumnProps = SummaryList & {
  icon: Icon
  iconClassName?: string
  className?: string
}

function SummaryColumn({ title, items, icon: Icon, iconClassName, className }: SummaryColumnProps) {
  return (
    <div className={cn("flex flex-col gap-3 p-4", className)}>
      <p className="text-xs uppercase text-muted-foreground">{title}</p>
      <ul className="flex flex-col gap-2 text-sm">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <Icon className={cn("mt-0.5 size-4 shrink-0", iconClassName)} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
