import type { ReactNode } from "react"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { LegalTable } from "@/components/legal/legal-table"

const COLUMNS = ["What", "Why", "Who receives it", "How long"] as const

export type DataCardRow = {
  what: ReactNode
  why: ReactNode
  who: ReactNode
  howLong: ReactNode
}

export type DataCardProps = {
  /** Forms link straight to this id, so don't rename it once published. */
  id: string
  title: string
  rows: readonly DataCardRow[]
  note?: ReactNode
  source: string
  /** Categories as California law names them. */
  category: string
}

/** Everything about one kind of collection: what, why, who receives it and for how long. */
export function DataCard({ id, title, rows, note, source, category }: DataCardProps) {
  return (
    <Card
      id={id}
      role="region"
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-28 gap-0 pt-0 outline-offset-4 outline-primary target:outline-2 print:outline-none"
    >
      <CardHeader className="border-b bg-muted/40 pt-(--card-spacing) print:break-after-avoid">
        <CardTitle className="text-base font-semibold">
          <h3 id={`${id}-heading`}>{title}</h3>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <LegalTable
          label={title}
          columns={COLUMNS}
          rows={rows.map(({ what, why, who, howLong }) => [what, why, who, howLong])}
        />
        {note && <p className="px-4 pt-1 pb-4 text-sm text-muted-foreground">{note}</p>}
      </CardContent>
      <CardFooter className="text-muted-foreground">
        <p>
          <strong>Sold or shared for ads: No.</strong> Comes from: {source}. California category:{" "}
          {category}.
        </p>
      </CardFooter>
    </Card>
  )
}
