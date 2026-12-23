/**
 * Values shown in the Terms of Service and, later, at checkout. Everything here is public: never put
 * secrets in this file. null = we don't know it yet.
 *
 * The company name, mailing address and vendors are shared with the privacy policy, so they stay in
 * `config/legal.ts`. Plan names and prices belong to the pricing page, not here: the Terms refer to
 * "the price shown at checkout", so a price change never needs a new version of the Terms.
 *
 * TODO: before publishing the Terms, fill in every null, approve the values in `unconfirmedTerms`
 * and settle the open decisions in `termsDrafts`.
 */
export const terms = {
  document: {
    /**
     * Date this version takes effect, as YYYY-MM-DD. It is also the version we save when someone
     * accepts the Terms, so change it with every new version. Suggested: the start of the private
     * alpha, because testers use the app before anyone can pay.
     */
    effectiveDate: "2027-04-01",
  },

  /** Apple requires an app's own terms to state a name, address, phone number and email. */
  contact: {
    /** Inbox for questions, refunds and legal notices. It must exist and be read. */
    supportEmail: "support@digitalthinkmedia.com",
    /** Business phone number. */
    phone: null,
  },

  eligibility: {
    /** Same age as the sign-up checkbox and the privacy policy. */
    minimumAge: 18,
  },

  /** Website purchases only. Apple decides refunds for App Store purchases. */
  refunds: {
    /** Full refund if asked for within this time of the first payment. */
    window: { days: 14 },
    /** How soon we send the money back. California's outer limit for cancelled services is 30 days. */
    issuedWithin: { days: 10 },
    /** Where people ask Apple for a refund. */
    appStoreUrl: "https://reportaproblem.apple.com",
  },

  /** When we warn subscribers. The emails must use these same numbers. */
  billing: {
    /** Before a price change. California allows 7 to 30 days, no earlier and no later. */
    priceChangeNotice: { days: 14 },
    /** Before a plan of a year or longer renews. California allows 15 to 45 days. */
    annualRenewalNotice: { days: 30 },
  },

  /** The most we would owe someone: the larger of these two amounts. */
  liability: {
    minimumCap: { usd: 100 },
    /** What the person paid us during this time before the problem. */
    feesPaidDuring: { months: 12 },
  },

  /** How long before it happens we tell people. */
  notice: {
    /** Before an important change to the Terms. */
    termsChange: { days: 30 },
    /** Before we shut down the service. */
    shutdown: { days: 30 },
  },

  disputes: {
    /**
     * "courts" or "arbitration". While it's null, the page shows both options, each marked as a
     * draft. Once it's set, the page shows only that option, without the draft note.
     */
    method: null as "courts" | "arbitration" | null,
    governingLaw: "California",
    /** County whose courts hear disputes, usually where the company has its main office. */
    county: null,
    /** Time to settle a problem by talking first, before either side starts a case. */
    informalPeriod: { days: 30 },
    /** Arbitration option only: who runs the case. */
    arbitrationProvider: "American Arbitration Association",
    /** Arbitration option only: time to opt out after accepting the Terms. */
    arbitrationOptOut: { days: 30 },
  },
} as const

type Terms = typeof terms
export type TermsKey = { [G in keyof Terms]: `${G}.${keyof Terms[G] & string}` }[keyof Terms]

/** Suggested values nobody has approved yet. Delete a line to approve it. */
export const unconfirmedTerms: TermsKey[] = [
  "document.effectiveDate",
  "contact.supportEmail",
  "refunds.issuedWithin",
  "billing.priceChangeNotice",
  "billing.annualRenewalNotice",
  "liability.minimumCap",
  "liability.feesPaidDuring",
  "notice.termsChange",
  "notice.shutdown",
  "disputes.governingLaw",
  "disputes.informalPeriod",
  "disputes.arbitrationProvider",
  "disputes.arbitrationOptOut",
]

/**
 * Sections whose rule isn't settled, by section id, with the reason shown under the "Draft" label.
 * The reasons are public. Delete an entry once the decision is made.
 */
export const termsDrafts: { purchases?: string; disputes?: string } = {
  purchases:
    "We haven't decided where the subscription is sold. Apple's rules don't let the app unlock a plan sold only on our website, so this text assumes both the website and the App Store.",
  disputes:
    "We haven't chosen between court and arbitration, and a lawyer needs to advise us. Both options are shown for review. Only one will be in the final Terms.",
}
