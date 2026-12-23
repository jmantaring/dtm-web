import { legal, unconfirmed, type LegalKey } from "@/config/legal"

type LegalEntry =
  | string
  | null
  | { name: string; privacyUrl: string }
  | { days: number }
  | { months: number }
  | { years: number }

function entry(key: LegalKey): LegalEntry {
  const [group, name] = key.split(".")
  return (legal as unknown as Record<string, Record<string, LegalEntry>>)[group][name]
}

const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" })

/** A config value as the reader sees it: "Cloudflare", "24 months", "February 1, 2027". */
export function legalText(key: LegalKey): string | null {
  const value = entry(key)
  if (value === null) return null
  if (typeof value === "string") {
    return key === "policy.effectiveDate" ? longDate.format(new Date(value)) : value
  }
  if ("name" in value) return value.name
  const [unit, amount] = Object.entries(value)[0]
  return `${amount} ${amount === 1 ? unit.slice(0, -1) : unit}`
}

export function vendorPrivacyUrl(key: LegalKey): string | null {
  const value = entry(key)
  return value !== null && typeof value === "object" && "privacyUrl" in value
    ? value.privacyUrl
    : null
}

export function isUnconfirmed(key: LegalKey) {
  return unconfirmed.includes(key)
}
