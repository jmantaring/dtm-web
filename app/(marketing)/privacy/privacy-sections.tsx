import { requestDeadlines } from "@/config/legal"
import { product } from "@/config/product"
import { siteConfig } from "@/config/site"
import { legalText } from "@/lib/legal"
import { Card } from "@/components/ui/card"
import { DataCard, type DataCardProps } from "@/components/legal/data-card"
import type { LegalSection } from "@/components/legal/legal-sections"
import { LegalTable } from "@/components/legal/legal-table"
import { LegalValue, LegalVendor } from "@/components/legal/legal-value"

/*
 * The text of the privacy policy. Rules for editing it:
 *  - Facts (names, vendors, time limits) come from config/legal.ts, never typed here.
 *  - Write plain <a>, <strong> and <h3>. LegalSections styles them.
 *  - Section and card ids are public links (forms point to them), so don't rename them.
 */

const email = legalText("privacy.email")
const privacyEmail = email ? (
  <a href={`mailto:${email}`}>
    <LegalValue name="privacy.email" />
  </a>
) : (
  <LegalValue name="privacy.email" />
)

const storedAndEmailed = (
  <>
    <LegalValue name="vendors.hosting" />, which stores it, and <LegalValue name="vendors.email" />,
    which sends our emails
  </>
)

const whileAccountOpen = (
  <>
    While you have an account, then deleted within <LegalValue name="retention.deletedAccount" />
  </>
)

type PolicyCard = DataCardProps & { nav: string }

const cards: PolicyCard[] = [
  {
    id: "visiting",
    nav: "Visiting the site",
    title: "When you visit this website",
    rows: [
      {
        what: "IP address, browser type and the pages requested",
        why: "To deliver the site, keep it secure and fix errors",
        who: (
          <>
            <LegalValue name="vendors.hosting" />, which hosts the site
          </>
        ),
        howLong: (
          <>
            Up to <LegalValue name="retention.websiteLogs" />
          </>
        ),
      },
    ],
    note: "If you switch between light and dark mode, your browser remembers that choice. It isn't sent to us.",
    source: "Your browser",
    category: "Identifiers; internet activity",
  },
  {
    id: "waitlist",
    nav: "Joining the waitlist",
    title: "When you join the waitlist",
    rows: [
      {
        what: "Your email address and the date you joined",
        why: "To invite you to early access and send product updates",
        who: storedAndEmailed,
        howLong: (
          <>
            Until you unsubscribe or ask us to delete it, and no later than{" "}
            <LegalValue name="retention.waitlistAfterLaunch" /> after {product.name} opens to
            everyone
          </>
        ),
      },
    ],
    note: "Every update has an unsubscribe link. If you use it, we keep only what we need to make sure we don't email you again.",
    source: "You",
    category: "Identifiers",
  },
  {
    id: "messages",
    nav: "Sending us a message",
    title: "When you send us a message",
    rows: [
      {
        what: "Your name, email address, subject and message",
        why: "To reply to you and keep track of the conversation",
        who: (
          <>
            <LegalValue name="vendors.email" />, which delivers it, and{" "}
            <LegalValue name="vendors.mailbox" />, which hosts our inbox
          </>
        ),
        howLong: (
          <>
            <LegalValue name="retention.messages" /> after our last reply
          </>
        ),
      },
    ],
    note: "Please don't send card numbers, passwords or other confidential details in a message.",
    source: "You",
    category: "Identifiers; customer records",
  },
  {
    id: "app-data",
    nav: "Using the app",
    title: `When you use ${product.name}`,
    rows: [
      {
        what: "Conversation text and matching passages from your files, only if you choose an AI model we host for you",
        why: "To get a reply from that model",
        who: (
          <>
            Our servers, then <LegalValue name="vendors.ai" />
          </>
        ),
        howLong: "Not kept. We discard it as soon as the reply is returned",
      },
      {
        what: "How many times you use features that have a limit. Numbers only, never content",
        why: "To apply your plan's limits",
        who: (
          <>
            <LegalValue name="vendors.hosting" />, which stores it
          </>
        ),
        howLong: <LegalValue name="retention.usageCounts" />,
      },
    ],
    note: (
      <>
        Your audio, files, transcripts and recaps stay on your device. See{" "}
        <a href="#conversations">what happens to your conversations</a>.
      </>
    ),
    source: "The app on your device",
    category: "Internet activity; audio, electronic or similar information",
  },
  {
    id: "account",
    nav: "Creating an account",
    title: "When you create an account",
    rows: [
      {
        what: "Your email address",
        why: "To send you sign-in codes and messages about your account",
        who: storedAndEmailed,
        howLong: whileAccountOpen,
      },
      {
        what: "Your plan and your settings",
        why: "To run your account",
        who: <LegalValue name="vendors.hosting" />,
        howLong: whileAccountOpen,
      },
      {
        what: "The version of the Terms you accepted, and when",
        why: "To show what was agreed",
        who: <LegalValue name="vendors.hosting" />,
        howLong: (
          <>
            While you have an account, plus <LegalValue name="retention.termsRecord" />
          </>
        ),
      },
    ],
    note: "There's no password. We email you a one-time code each time you sign in.",
    source: "You",
    category: "Identifiers; customer records",
  },
  {
    id: "billing",
    nav: "Paying for a plan",
    title: "When you pay for a plan",
    rows: [
      {
        what: "Card number, expiry date and security code",
        why: "To take your payment",
        who: (
          <>
            <LegalValue name="vendors.payments" />. <strong>It never reaches our servers</strong>
          </>
        ),
        howLong: (
          <>
            Kept by <LegalValue name="vendors.payments" /> under its own policy
          </>
        ),
      },
      {
        what: "Card type, last four digits and expiry date",
        why: "So you can recognize the card on your account",
        who: (
          <>
            <LegalValue name="vendors.payments" /> and <LegalValue name="vendors.hosting" />
          </>
        ),
        howLong: "Until you remove the card or delete your account",
      },
      {
        what: "Your plan, invoices, payment history and the address details needed for tax",
        why: "To bill you, handle refunds and keep tax records",
        who: <LegalValue name="vendors.payments" />,
        howLong: <LegalValue name="retention.invoices" />,
      },
      {
        what: "Your agreement to automatic renewal: plan, price, wording shown and time",
        why: "California requires us to keep proof",
        who: <LegalValue name="vendors.hosting" />,
        howLong: (
          <>
            At least <LegalValue name="retention.renewalProof" />, or 1 year after your subscription
            ends, whichever is longer
          </>
        ),
      },
      {
        what: "Device details and activity on the payment page, such as mouse movement",
        why: "To detect payment fraud",
        who: <LegalValue name="vendors.payments" />,
        howLong: (
          <>
            Kept by <LegalValue name="vendors.payments" /> under its own policy
          </>
        ),
      },
    ],
    note: (
      <>
        <LegalValue name="vendors.payments" />
        &apos;s fraud checks load only on the payment page, not on the rest of this site.
      </>
    ),
    source: "You, your device and our payment provider",
    category:
      "Identifiers; customer records; commercial information; internet activity; sensitive information (card number with security code, handled by our payment provider)",
  },
  {
    id: "request-records",
    nav: "Making a privacy request",
    title: "When you make a privacy request",
    rows: [
      {
        what: "Your request, its date and how we answered",
        why: "To answer you and show that we did",
        who: (
          <>
            <LegalValue name="vendors.hosting" /> and <LegalValue name="vendors.mailbox" />
          </>
        ),
        howLong: <LegalValue name="retention.privacyRequests" />,
      },
    ],
    source: "You, or someone acting for you",
    category: "Identifiers",
  },
]

const providers = "Hosting and email providers, payment provider"

export const privacySections: LegalSection[] = [
  {
    id: "scope",
    nav: "What this covers",
    title: "Who are we, and what does this cover?",
    summary: `${siteConfig.name}: this website, ${product.name} and your account.`,
    body: (
      <>
        <p>
          &quot;We&quot;, &quot;us&quot; and &quot;our&quot; mean{" "}
          <LegalValue name="company.legalName" />. This policy covers this website, the{" "}
          {product.name} app, and the accounts and subscriptions you create with us.
        </p>
        <p>
          It doesn&apos;t cover websites we link to, or an AI service you connect using your own
          account. They have their own policies.
        </p>
        <p>
          Everyone in the US gets the privacy choices in this policy, not only people in California.
        </p>
      </>
    ),
  },
  {
    id: "conversations",
    nav: "Your conversations",
    title: "What happens to my conversations?",
    summary:
      "We don't keep them. Audio, files and recaps stay on your device. Whether anything leaves it depends on the AI model you choose.",
    data: (
      <Card className="py-0">
        <LegalTable
          label="What leaves your device, by AI model"
          columns={[
            "The AI model you choose",
            "What leaves your device",
            "Do our servers receive it?",
            "Does anyone keep it?",
          ]}
          rows={[
            ["On your device (the default)", "Nothing", "No", "Only you, on your device"],
            [
              "Your own AI account",
              "The relevant conversation text and matching passages from your files, sent straight to your provider",
              "No",
              "Your provider may, under its terms with you",
            ],
            [
              `A hosted model included with ${product.name}`,
              <>
                The same, sent through our servers to <LegalValue name="vendors.ai" />
              </>,
              "Yes, only to pass it on. We discard it once the reply is returned",
              <>
                No. We don&apos;t, and neither does <LegalValue name="vendors.ai" />
              </>,
            ],
          ]}
        />
      </Card>
    ),
    body: (
      <>
        <p>
          <strong>We never use your conversations or files to train AI models</strong>, and we
          don&apos;t let the providers we hire do so.
        </p>
        <p>
          The app asks before it first sends anything to a hosted model, and shows which model is in
          use. You can switch back to the on-device model at any time.
        </p>
        <p>
          Recaps, transcripts and imported files are stored only on your device. You delete them in
          the app. We don&apos;t have a copy, so we can&apos;t recover them for you.
        </p>
        <h3>Other people in the conversation</h3>
        <p>
          The app hears everyone who is speaking. It tells voices apart on your device, and we
          don&apos;t receive voiceprints.
        </p>
        <p>
          If you use the app, tell the other people and get their agreement first. California law
          requires everyone&apos;s consent to record a confidential conversation.
        </p>
        <p>
          If you were in a conversation where someone else used the app, we don&apos;t hold a copy
          of it. Please contact that person.
        </p>
      </>
    ),
  },
  {
    id: "collection",
    nav: "What we collect",
    title: "What do you collect, and why?",
    summary:
      "Only what each part of the service needs. We don't sell any of it or share it for ads.",
    children: cards.map(({ id, nav }) => ({ id, title: nav })),
    data: cards.map(({ nav: _nav, ...card }) => <DataCard key={card.id} {...card} />),
  },
  {
    id: "recipients",
    nav: "Who receives it",
    title: "Who receives my information?",
    summary:
      "Companies that help us run the service, under contract. We don't sell your information.",
    data: (
      <Card className="py-0">
        <LegalTable
          label="Companies that receive information"
          columns={["Company", "What it does for us", "What it receives"]}
          rows={[
            [
              <LegalVendor name="vendors.hosting" />,
              "Hosts our website and stores our data",
              "Everything we hold on our servers",
            ],
            [
              <LegalVendor name="vendors.email" />,
              "Sends our emails and delivers contact form messages",
              "Your email address and the message",
            ],
            [
              <LegalVendor name="vendors.mailbox" />,
              "Hosts our inbox",
              "Messages and requests you send us",
            ],
            [
              <LegalVendor name="vendors.ai" />,
              "Runs the hosted AI model, if you choose it",
              "Conversation text and matching passages from your files",
            ],
            [
              <LegalVendor name="vendors.payments" />,
              "Takes payments and prevents fraud",
              "Card details, plan, billing details and payment page activity",
            ],
          ]}
        />
      </Card>
    ),
    body: (
      <>
        <p>
          We may also disclose information when the law requires it, to protect someone&apos;s
          safety or our legal rights, or as part of a sale or merger of the business. In a sale or
          merger, we&apos;ll tell you before your information falls under a different policy.
        </p>
        <p>
          In the past 12 months we have not sold personal information or shared it for advertising
          based on your activity across other websites. That includes people under 16. We don&apos;t
          give it to other companies for their own marketing.
        </p>
      </>
    ),
  },
  {
    id: "tracking",
    nav: "Cookies and tracking",
    title: "Do you use cookies or track me?",
    summary: "We don't use ad or analytics cookies, and we don't track you across other websites.",
    body: (
      <>
        <p>
          We use one essential cookie to keep you signed in. Your browser also remembers your light
          or dark mode choice. On the payment page, <LegalValue name="vendors.payments" /> uses
          cookies and similar technology to prevent fraud.
        </p>
        <h3>How we respond to Do Not Track and Global Privacy Control</h3>
        <p>
          These are browser settings that ask websites not to track you or sell your information. We
          don&apos;t do either, so everyone gets the same treatment whether the setting is on or
          off.
        </p>
        <p>
          We don&apos;t allow other companies to collect information here about what you do over
          time across different websites.
        </p>
        <p>
          If we ever start selling information or sharing it for ads, we&apos;ll update this policy
          first and treat a Global Privacy Control signal as your request to opt out.
        </p>
      </>
    ),
  },
  {
    id: "choices",
    nav: "Your choices and rights",
    title: "What choices do I have?",
    summary:
      "You can see, correct or delete your information, for free. We won't treat you differently for asking.",
    children: [{ id: "requests", title: "Make a request" }],
    body: (
      <>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>See it.</strong> Ask what we have about you, where it came from, why we have it,
            who received it, and for a copy.
          </li>
          <li>
            <strong>Correct it.</strong> Ask us to fix something that&apos;s wrong.
          </li>
          <li>
            <strong>Delete it.</strong> Ask us to delete it, including anything we received from
            someone else.
          </li>
          <li>
            <strong>Stop emails.</strong> Use the unsubscribe link in any product update.
          </li>
          <li>
            <strong>Delete your account.</strong> Do it yourself in Account settings or in the app.
            This also cancels your subscription.
          </li>
          <li>
            <strong>Opt out of sale or sharing, or limit sensitive information.</strong> You
            don&apos;t need to. We don&apos;t sell or share information, and we use sensitive
            information only to provide what you asked for.
          </li>
        </ul>
        <p>
          We don&apos;t use automated systems to make important decisions about you, such as
          decisions on credit, housing or jobs. We won&apos;t retaliate against you for using any of
          these rights.
        </p>
        <section
          id="requests"
          aria-labelledby="requests-heading"
          className="flex scroll-mt-28 flex-col gap-3 outline-offset-8 outline-primary target:outline-2 print:outline-none"
        >
          <h3 id="requests-heading">How to make a request</h3>
          <ol className="list-decimal space-y-1 pl-6">
            <li>Email {privacyEmail}. Tell us what you&apos;d like us to do.</li>
            <li>
              We&apos;ll confirm we received it within {requestDeadlines.confirmBusinessDays}{" "}
              business days, and check it&apos;s you by writing to the email address we already
              have. You don&apos;t need to send ID.
            </li>
            <li>
              We&apos;ll answer within {requestDeadlines.answerDays} days. If we need up to{" "}
              {requestDeadlines.extensionDays} more, we&apos;ll tell you why.
            </li>
          </ol>
          <p>
            <strong>Asking for someone else?</strong> Send us their signed permission. We may ask
            them to confirm it.
          </p>
          <p>
            <strong>What we may keep after deletion:</strong> payment and tax records, proof that
            you agreed to renewal, a record of your request, and the minimum needed to keep your
            information deleted or keep you unsubscribed. Deleted information can stay in our
            backups for up to <LegalValue name="retention.backups" /> more.
          </p>
        </section>
      </>
    ),
  },
  {
    id: "california",
    nav: "California details",
    title: "The details California asks for",
    summary: "The same facts as above, using the categories in California law.",
    data: (
      <Card className="py-0">
        <LegalTable
          label="Personal information by California category"
          columns={["California category", "Examples", "Disclosed to", "Sold or shared"]}
          rows={[
            ["Identifiers", "Name, email address, IP address, account ID", providers, "No"],
            ["Customer records", "Name, billing address, last four card digits", providers, "No"],
            [
              "Commercial information",
              "Plan, invoices, payment history",
              "Hosting and payment providers",
              "No",
            ],
            [
              "Internet activity",
              "Pages requested, counts of limited features, payment page activity",
              "Hosting provider, payment provider",
              "No",
            ],
            [
              "Audio, electronic or similar information",
              "Conversation text sent to a hosted AI model. Passed on, not kept",
              "AI provider",
              "No",
            ],
            [
              "Sensitive information",
              "Card number with security code, handled by our payment provider",
              "Payment provider",
              "No",
            ],
          ]}
        />
      </Card>
    ),
    body: (
      <>
        <p>
          We collected these categories in the past 12 months, or will collect them from this
          policy&apos;s effective date. The sources, reasons and time we keep each one are in{" "}
          <a href="#collection">What we collect</a>.
        </p>
        <p>
          We don&apos;t collect precise location, government ID numbers, health or genetic
          information, biometric information, or information about race, religion or sexual
          orientation. A conversation could mention these things. We don&apos;t look for them or
          keep them.
        </p>
      </>
    ),
  },
  {
    id: "security",
    nav: "Security",
    title: "How do you protect my information?",
    summary: "We collect little, limit who can see it and encrypt it on its way to us.",
    body: (
      <>
        <p>
          Connections to our website and services are encrypted. Only people who need your
          information to do their job can see it, and the companies that help us must protect it
          too.
        </p>
        <p>
          No system is perfectly secure. If a breach affects your information, we&apos;ll notify you
          as the law requires.
        </p>
      </>
    ),
  },
  {
    id: "children",
    nav: "Children",
    title: "Is this for children?",
    summary: "No. Our services are for people 18 and older.",
    body: (
      <p>
        We don&apos;t knowingly collect information from anyone under 18. If you think we have,
        contact us and we&apos;ll delete it.
      </p>
    ),
  },
  {
    id: "changes",
    nav: "Changes",
    title: "What if this policy changes?",
    summary: "We'll update the date, and email you before any important change takes effect.",
    body: (
      <>
        <p>
          We review this policy at least once a year. Before an important change takes effect,
          we&apos;ll email account holders and people on the waitlist and post a notice at the top
          of this page.
        </p>
        <h3>Earlier versions</h3>
        {/* When this policy changes, keep the old text and link to it here. */}
        <p>This is the first version.</p>
      </>
    ),
  },
  {
    id: "contact",
    nav: "Contact",
    title: "How do I contact you about privacy?",
    summary: "Email us. A person will reply.",
    body: (
      <address className="not-italic">
        <LegalValue name="privacy.contactRole" />
        <br />
        <LegalValue name="company.legalName" />
        <br />
        <LegalValue name="company.mailingAddress" />
        <br />
        {privacyEmail}
      </address>
    ),
  },
]
