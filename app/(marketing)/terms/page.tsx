import type { Metadata } from "next"
import Link from "next/link"

import { product } from "@/config/product"
import { siteConfig } from "@/config/site"
import { terms } from "@/config/terms"
import { legalText, readingMinutes } from "@/lib/legal"
import { buttonVariants } from "@/components/ui/button"
import { PageCta } from "@/components/layout/page-cta"
import { PageHero } from "@/components/layout/page-hero"
import { LegalSections } from "@/components/legal/legal-sections"
import { LegalSummary } from "@/components/legal/legal-summary"
import { LegalDraftBanner, LegalValue } from "@/components/legal/legal-value"
import { PrintButton } from "@/components/legal/print-button"

import { termsSections } from "./terms-sections"

export const metadata: Metadata = {
  title: "Terms of Service (draft)",
  description: `The agreement for using ${product.name}: your account, plans, refunds and responsibilities.`,
  alternates: { canonical: "/terms" },
  // Keep the draft out of search engines.
  robots: { index: false },
}

const youCan = [
  "Use the app for personal conversations and for work",
  "Use it in interviews and exams, if their rules allow it",
  "Keep ownership of your conversations and files",
  "Cancel a paid plan anytime",
  `Get a full refund within ${legalText("refunds.window")} of your first payment on our website`,
]

const youCant = [
  "Use it without everyone's agreement",
  "Count on every suggestion being right",
  "Let it make decisions about people, such as who to hire",
  "Use it to deceive or harm anyone, or to break the law",
  `Use it if you're under ${legalText("eligibility.minimumAge")}`,
]

const minutes = readingMinutes(
  termsSections.map(({ title, summary, body }) => [title, " ", summary, " ", body])
)

export default function TermsPage() {
  return (
    <>
      <LegalDraftBanner />

      <PageHero
        label="Legal"
        title="Terms of Service"
        description={`The agreement between you and us when you use ${product.name}, in plain language.`}
        meta={
          <>
            Effective{" "}
            <time dateTime={terms.document.effectiveDate}>
              <LegalValue name="document.effectiveDate" />
            </time>
            , {minutes}-minute read
          </>
        }
        actions={
          <>
            <a href="#refunds" className={buttonVariants({ size: "lg" })}>
              Cancelling and refunds
            </a>
            <PrintButton />
          </>
        }
      >
        <LegalSummary
          yes={{ title: "You can", items: youCan }}
          no={{ title: "You can't", items: youCant }}
          footnote="This summary is a guide. The sections below are the full agreement."
        />
      </PageHero>

      <LegalSections sections={termsSections} />

      <PageCta
        title="Questions about these terms?"
        description="Ask us before you sign up or pay for anything."
      >
        <Link href={siteConfig.contactHref} className={buttonVariants({ size: "lg" })}>
          Contact us
        </Link>
      </PageCta>
    </>
  )
}
