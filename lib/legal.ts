import { isValidElement, type ReactNode } from "react"

import { legal, unconfirmed, type LegalKey } from "@/config/legal"
import { terms, unconfirmedTerms, type TermsKey } from "@/config/terms"

/** Any value in `config/legal.ts` or `config/terms.ts`, as "group.name". Group names never repeat. */
export type FactKey = LegalKey | TermsKey

type Fact =
  | string
  | number
  | null
  | { name: string; privacyUrl: string }
  | { days: number }
  | { months: number }
  | { years: number }
  | { usd: number }

const facts = { ...legal, ...terms } as unknown as Record<string, Record<string, Fact>>
const unapproved: readonly FactKey[] = [...unconfirmed, ...unconfirmedTerms]

function fact(key: FactKey): Fact {
  const [group, name] = key.split(".")
  return facts[group][name]
}

const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" })

/** A config value as the reader sees it: "Cloudflare", "24 months", "$100", "February 1, 2027". */
export function legalText(key: FactKey): string | null {
  const value = fact(key)
  if (value === null) return null
  if (typeof value === "number") return String(value)
  if (typeof value === "string") {
    return key.endsWith(".effectiveDate") ? longDate.format(new Date(value)) : value
  }
  if ("name" in value) return value.name
  if ("usd" in value) return `$${value.usd}`
  const [unit, amount] = Object.entries(value)[0]
  return `${amount} ${amount === 1 ? unit.slice(0, -1) : unit}`
}

export function vendorPrivacyUrl(key: LegalKey): string | null {
  const value = fact(key)
  return value !== null && typeof value === "object" && "privacyUrl" in value
    ? value.privacyUrl
    : null
}

export function isUnconfirmed(key: FactKey) {
  return unapproved.includes(key)
}

function countWords(node: ReactNode): number {
  if (typeof node === "string") return node.split(/\s+/).filter(Boolean).length
  if (Array.isArray(node)) return node.reduce((sum: number, child) => sum + countWords(child), 0)
  if (isValidElement<{ children?: ReactNode }>(node)) return countWords(node.props.children)
  return 0
}

/**
 * Minutes to read some page text, at 265 words a minute. Only counts text written as children, not
 * text a component receives through other props, such as table rows.
 */
export function readingMinutes(...text: ReactNode[]) {
  return Math.max(1, Math.round(countWords(text) / 265))
}
