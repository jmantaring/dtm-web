import type { Metadata } from "next"

import { legal } from "@/config/legal"
import { siteConfig } from "@/config/site"
import { buttonVariants } from "@/components/ui/button"
import { PageCta } from "@/components/layout/page-cta"
import { PageHero } from "@/components/layout/page-hero"
import { LegalSections } from "@/components/legal/legal-sections"
import { LegalSummary } from "@/components/legal/legal-summary"
import { LegalValue, PrivacyDraftBanner } from "@/components/legal/legal-value"
import { PrintButton } from "@/components/legal/print-button"

import { privacySections } from "./privacy-sections"

export const metadata: Metadata = {
  title: "Privacy Policy (draft)",
  description: `What ${siteConfig.name} collects, why, and how to see or delete it.`,
  alternates: { canonical: "/privacy" },
  // Keep the draft out of search engines.
  robots: { index: false },
}

const weDo = [
  "Use your email to run the waitlist and send updates you can stop",
  "Read and answer the messages you send us",
  "Keep your account details while you have an account",
  "Keep invoices and payment records, but never your full card number",
  "Name the companies that help us",
  "Show, correct or delete your information when you ask",
]

const weDont = [
  "Keep your conversations",
  "Use your conversations to train AI models",
  "Sell your information or share it for ads",
  "Track you across other websites",
  "Use advertising or analytics cookies",
]

const requestLink = (
  <a href="#requests" className={buttonVariants({ size: "lg" })}>
    Make a privacy request
  </a>
)

export default function PrivacyPage() {
  return (
    <>
      <PrivacyDraftBanner />

      <PageHero
        label="Legal"
        title="Privacy Policy"
        description="What we collect, why we need it, and how to see or delete it."
        meta={
          <>
            Effective and last updated{" "}
            <time dateTime={legal.policy.effectiveDate}>
              <LegalValue name="policy.effectiveDate" />
            </time>
          </>
        }
        actions={
          <>
            {requestLink}
            <PrintButton />
          </>
        }
      >
        <LegalSummary
          yes={{ title: "What we do", items: weDo }}
          no={{ title: "What we don't do", items: weDont }}
          footnote="This summary is a guide. The sections below are the full policy."
        />
      </PageHero>

      <LegalSections sections={privacySections} />

      <PageCta
        title="Want to see or delete your information?"
        description="It's free, and you don't need an account."
      >
        {requestLink}
      </PageCta>
    </>
  )
}
