import type { ReactNode } from "react"

import type { LegalKey } from "@/config/legal"
import { isUnconfirmed, legalText, vendorPrivacyUrl, type FactKey } from "@/lib/legal"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

/**
 * A fact from `config/legal.ts` or `config/terms.ts`. A missing value shows in brackets and an
 * unapproved one gets a dashed underline, until it's filled in or approved there.
 */
export function LegalValue({ name }: { name: FactKey }) {
  const text = legalText(name)
  if (text === null) return <MissingMark>{name}</MissingMark>
  if (isUnconfirmed(name)) return <UnconfirmedMark>{text}</UnconfirmedMark>
  return text
}

/** A company that receives data, linked to its own privacy policy. */
export function LegalVendor({ name }: { name: LegalKey }) {
  const url = vendorPrivacyUrl(name)
  if (!url) return <LegalValue name={name} />
  return (
    <a href={url}>
      <LegalValue name={name} />
    </a>
  )
}

/** An email address, linked so it opens a new message. */
export function LegalEmail({ name }: { name: FactKey }) {
  const address = legalText(name)
  if (!address) return <LegalValue name={name} />
  return (
    <a href={`mailto:${address}`}>
      <LegalValue name={name} />
    </a>
  )
}

/**
 * Explains the marks above. Remove it from a page when that page is published. Sticks below the
 * site header (3.5rem once scrolled). Keep it to one line, or it covers headings that links jump to.
 */
export function LegalDraftBanner() {
  return (
    <Alert
      role="note"
      className="sticky top-14 z-30 flex items-baseline justify-center gap-2 border-x-0 border-t-0 bg-muted print:static"
    >
      <AlertTitle>Draft, not in effect yet.</AlertTitle>
      <AlertDescription className="max-md:hidden">
        <MissingMark>Highlighted</MissingMark> values are missing,{" "}
        <UnconfirmedMark>dashed</UnconfirmedMark> ones aren&apos;t approved.
      </AlertDescription>
    </Alert>
  )
}

function MissingMark({ children }: { children: ReactNode }) {
  return <mark className="bg-primary/20 px-1 text-foreground">[{children}]</mark>
}

function UnconfirmedMark({ children }: { children: ReactNode }) {
  return <span className="border-b-2 border-dashed border-primary">{children}</span>
}
