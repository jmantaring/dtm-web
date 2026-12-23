import type { ReactNode } from "react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type LegalTableProps = {
  /** Read by screen readers; the visible heading sits above the table. */
  label: string
  columns: readonly string[]
  /** One array of cells per row, in column order. The first cell is the row's heading. */
  rows: readonly (readonly ReactNode[])[]
}

/**
 * The shadcn table, except that it turns into labelled stacks when its container is narrow, so
 * nobody has to scroll sideways. `display: block` drops table semantics in some browsers, hence the
 * explicit roles. Print always gets the real table.
 */
export function LegalTable({ label, columns, rows }: LegalTableProps) {
  return (
    <div className="@container">
      <Table role="table" aria-label={label} className="text-sm not-print:@max-2xl:block">
        <TableHeader role="rowgroup" className="not-print:@max-2xl:sr-only">
          <TableRow role="row" className="hover:bg-transparent">
            {columns.map((column) => (
              <TableHead
                key={column}
                role="columnheader"
                scope="col"
                className="px-4 text-xs font-normal text-muted-foreground uppercase"
              >
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody role="rowgroup" className="not-print:@max-2xl:block">
          {rows.map(([heading, ...cells], rowIndex) => (
            <TableRow
              key={rowIndex}
              role="row"
              className="break-inside-avoid hover:bg-transparent not-print:@max-2xl:block not-print:@max-2xl:py-3"
            >
              <TableHead
                role="rowheader"
                scope="row"
                className="h-auto px-4 py-3 align-top font-semibold wrap-anywhere whitespace-normal not-print:@max-2xl:block not-print:@max-2xl:py-1.5"
              >
                {heading}
              </TableHead>
              {cells.map((cell, index) => (
                <TableCell
                  key={columns[index + 1]}
                  role="cell"
                  className="px-4 py-3 align-top whitespace-normal text-muted-foreground not-print:@max-2xl:block not-print:@max-2xl:py-1.5 not-print:@max-2xl:text-foreground"
                >
                  <span
                    aria-hidden
                    className="hidden text-xs text-muted-foreground uppercase not-print:@max-2xl:block"
                  >
                    {columns[index + 1]}
                  </span>
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
