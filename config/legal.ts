/**
 * Facts shown on the legal pages. Everything here is public: never put secrets in this file.
 * null = we don't know it yet.
 *
 * TODO: update and verify these values before publishing the privacy policy.
 *  - Fill in the missing ones (null): company.mailingAddress now, vendors.ai before the app launches.
 *  - Verify every value listed in `unconfirmed` below. They are suggestions, not confirmed facts.
 *    Once one is verified, delete its line there.
 */
export const legal = {
  /** Who runs the site. Shown under "What this covers" and "Contact". */
  company: {
    /** Registered company name, including any "LLC" or "Inc." */
    legalName: "Digital Think Media",
    /**
     * Postal address, on one line. Use the street address the business is run from, not a PO box: a
     * California law on internet sellers asks for it before a customer pays.
     */
    mailingAddress: null,
  },

  /** Where privacy questions and requests go. Shown under "Make a request" and "Contact". */
  privacy: {
    /** Inbox for privacy requests. It must exist and be read: we promise a reply in 10 business days. */
    email: "privacy@digitalthinkmedia.com",
    /** Job title of whoever answers. A role, not a person's name, so it stays right if they change. */
    contactRole: "Privacy Contact",
  },

  policy: {
    /** Date this version takes effect, as YYYY-MM-DD. Shown at the top. Change it with every new version. */
    effectiveDate: "2027-02-01",
  },

  /**
   * Companies that receive personal data. `name` is shown on the page, and `privacyUrl` links to
   * that company's own privacy policy. Update these whenever we switch provider.
   */
  vendors: {
    /** Hosts the website and stores our data. */
    hosting: { name: "Cloudflare", privacyUrl: "https://www.cloudflare.com/privacypolicy/" },
    /** Sends our emails: waitlist updates, contact form messages and, later, sign-in codes. */
    email: { name: "Resend", privacyUrl: "https://resend.com/legal/privacy-policy" },
    /** Hosts the inbox where we read messages and privacy requests. */
    mailbox: { name: "Namecheap", privacyUrl: "https://www.namecheap.com/legal/general/privacy-policy/" },
    /** Runs the AI model we host. Use the same { name, privacyUrl } format. */
    ai: null,
    /** Takes payments and stores card details. */
    payments: { name: "Stripe", privacyUrl: "https://stripe.com/privacy" },
  },

  /**
   * How long we keep each kind of data. Write one of { days: n }, { months: n } or { years: n }.
   * The page promises these limits, so something must really delete the data on time.
   */
  retention: {
    /** Visitor logs: IP address, browser type and pages requested. */
    websiteLogs: { days: 30 },
    /** Waitlist emails, counted from the day Conversation Cue opens to everyone. */
    waitlistAfterLaunch: { months: 12 },
    /** Contact form messages, counted from our last reply. */
    messages: { months: 24 },
    /** Records of privacy requests and our answers. California's minimum is 24 months. */
    privacyRequests: { months: 24 },
    /** How much longer deleted data can remain in backups. */
    backups: { days: 30 },
    /** Counts of how often someone uses features that have a plan limit. */
    usageCounts: { months: 12 },
    /** Time to erase someone's data after they delete their account. */
    deletedAccount: { days: 30 },
    /** Proof of which Terms someone accepted, counted from the account closing. */
    termsRecord: { years: 4 },
    /** Invoices, payment history and tax details. */
    invoices: { years: 7 },
    /** Proof that someone agreed to automatic renewal. California's minimum is 3 years. */
    renewalProof: { years: 3 },
  },
} as const

/** How fast we promise to handle a privacy request. These are California's limits. */
export const requestDeadlines = {
  confirmBusinessDays: 10,
  answerDays: 45,
  /** Extra days we can take, if we explain why. */
  extensionDays: 45,
} as const

type Legal = typeof legal
export type LegalKey = { [G in keyof Legal]: `${G}.${keyof Legal[G] & string}` }[keyof Legal]

/** TODO: verify these. Suggested values nobody has approved yet. Delete a line to approve it. */
export const unconfirmed: LegalKey[] = [
  "company.legalName",
  "privacy.email",
  "privacy.contactRole",
  "policy.effectiveDate",
  "vendors.email",
  "vendors.payments",
  "retention.websiteLogs",
  "retention.waitlistAfterLaunch",
  "retention.messages",
  "retention.backups",
  "retention.usageCounts",
  "retention.deletedAccount",
  "retention.termsRecord",
  "retention.invoices",
]
