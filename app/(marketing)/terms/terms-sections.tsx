import type { ReactNode } from "react"
import Link from "next/link"

import { product } from "@/config/product"
import { terms, termsDrafts } from "@/config/terms"
import { Badge } from "@/components/ui/badge"
import type { LegalSection } from "@/components/legal/legal-sections"
import { LegalEmail, LegalValue } from "@/components/legal/legal-value"

/*
 * The text of the Terms of Service. Rules for editing it:
 *  - Facts (names, amounts, time limits) come from config/terms.ts and config/legal.ts, never typed
 *    here. Prices aren't facts of the Terms: say "the price shown before you pay".
 *  - Write plain <a>, <strong> and <h3>. LegalSections styles them.
 *  - Section ids are public links (checkout will point to them), so don't rename them.
 *  - Keep what it says about data in line with the privacy policy.
 */

const supportEmail = <LegalEmail name="contact.supportEmail" />

const { method } = terms.disputes

/** One way to solve a dispute. Framed and marked as a draft until `disputes.method` is chosen. */
function DisputeOption({ title, children }: { title: string; children: ReactNode }) {
  if (method) return children
  return (
    <div className="flex flex-col gap-3 border border-dashed p-4">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="pt-0!">{title}</h3>
        <Badge variant="outline">Draft</Badge>
      </div>
      {children}
    </div>
  )
}

export const termsSections: LegalSection[] = [
  {
    id: "scope",
    nav: "What this covers",
    title: "What do these terms cover?",
    summary: `The ${product.name} app, your account and any plan you buy.`,
    body: (
      <>
        <p>
          These Terms of Service (the &quot;Terms&quot;) are an agreement between you and{" "}
          <LegalValue name="company.legalName" /> (&quot;we&quot;, &quot;us&quot; and
          &quot;our&quot;). They cover the {product.name} app, the account you create and any plan
          you buy. You accept them when you tick the box at sign-up.
        </p>
        <p>
          Visiting this website is covered by the <Link href="/license">Website Usage License</Link>
          . Our <Link href="/privacy">Privacy Policy</Link> explains what we do with your
          information.
        </p>
        <p>
          If a court finds that one part of these Terms can&apos;t be enforced, the rest still
          applies. If we don&apos;t enforce a part right away, we can still do so later.
        </p>
      </>
    ),
  },
  {
    id: "eligibility",
    nav: "Who can use it",
    title: "Who can use Conversation Cue?",
    summary: (
      <>
        Anyone <LegalValue name="eligibility.minimumAge" /> or older, for personal use or for work.
      </>
    ),
    body: (
      <>
        <p>
          You must be at least <LegalValue name="eligibility.minimumAge" /> years old. You also need
          a supported Apple device.
        </p>
        <p>
          <strong>Your account is for one person.</strong> Use an email address that belongs to you
          and keep it secure, because we send your sign-in codes there. Tell us at {supportEmail} if
          you think someone else has used your account.
        </p>
        <p>
          You can use the app for work. If your employer has rules about apps like this one, follow
          them.
        </p>
      </>
    ),
  },
  {
    id: "recording",
    nav: "Recording other people",
    title: "Do I need permission from the other people?",
    summary: "Yes. Tell everyone and get their agreement before you start.",
    body: (
      <>
        <p>
          {product.name} listens to everyone who is speaking. California and several other states
          require <strong>everyone&apos;s agreement</strong> to record a confidential conversation.
        </p>
        <p>
          Before you use the app, tell the other people and get their agreement. If someone says no,
          don&apos;t use it in that conversation.
        </p>
        <p>
          You are responsible for following the laws that apply where you and the other people are.
        </p>
      </>
    ),
  },
  {
    id: "suggestions",
    nav: "AI suggestions",
    title: "Can I rely on what the app suggests?",
    summary: `${product.name} suggests. You decide.`,
    body: (
      <>
        <p>
          The app suggests replies, notes and cues. It uses AI, so a suggestion can be wrong,
          incomplete or out of date. <strong>Check anything important before you rely on it.</strong>{" "}
          Suggestions aren&apos;t legal, medical, financial or other professional advice.
        </p>
        <p>
          You choose whether to use a suggestion, and you are responsible for what you say, write or
          do with it.
        </p>
        <h3>Interviews and exams</h3>
        <p>
          You can use the app in both. Some employers, schools and exam providers don&apos;t allow
          outside help. It&apos;s up to you to check and follow their rules.
        </p>
        <h3>If you use it to hire</h3>
        <p>
          A suggestion is not a decision about a person. A person must make the decision, and you
          must follow the employment laws that apply to you.
        </p>
      </>
    ),
  },
  {
    id: "rules",
    nav: "Rules for using the app",
    title: "What can and can't I do with the app?",
    summary: "Use it for your own conversations. Don't use it to break the law or harm people.",
    body: (
      <>
        <p>
          While these Terms apply, we give you a{" "}
          <strong>personal, non-exclusive, non-transferable and revocable</strong> license to use
          the app on Apple devices you own or control. You must not:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>break the law, or violate someone&apos;s privacy or other rights;</li>
          <li>listen in on people who haven&apos;t agreed to it;</li>
          <li>deceive, defraud or impersonate anyone;</li>
          <li>threaten, harass, exploit or harm anyone, especially children;</li>
          <li>
            use it to work out someone&apos;s race, religion, health, sexual orientation or similar
            traits, or to predict whether they will commit a crime;
          </li>
          <li>
            let it decide something important about a person, such as a job, medical care, legal
            rights or money, without a person making the decision;
          </li>
          <li>get around the safety limits of the app or an AI model;</li>
          <li>attack or overload our systems, or access them without permission; or</li>
          <li>
            copy, resell or take apart the app, except where the law allows it no matter what these
            Terms say.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "content",
    nav: "Your content",
    title: "Who owns my conversations and files?",
    summary: "You do. We don't keep your conversations or use them to train AI models.",
    body: (
      <>
        <p>
          Your conversations, files, notes and recaps stay yours. We don&apos;t claim ownership of
          the suggestions the app gives you either, but other people may get similar ones.
        </p>
        <p>
          You allow us to process your content <strong>only to provide the service</strong>. That
          matters only if you choose an AI model we host: we pass the relevant text to the model,
          return its reply, then discard both. The Privacy Policy explains{" "}
          <a href="/privacy#conversations">what happens to your conversations</a>.
        </p>
        <p>
          Only add files you have the right to use. Files, transcripts and recaps are stored on your
          device, so keep your own backup. We don&apos;t have a copy to restore.
        </p>
        <p>
          The app itself, our name and our logos belong to us. If you send us ideas or feedback, we
          may use them without owing you anything.
        </p>
      </>
    ),
  },
  {
    id: "models",
    nav: "AI models",
    title: "Which AI model does the app use?",
    summary: "Apple's model on your device, unless you choose another one.",
    body: (
      <>
        <p>
          The default model runs on your device. If you switch to a hosted model, the app asks you
          before it first sends anything.
        </p>
        <p>
          <strong>If you connect your own AI account,</strong> that provider&apos;s terms, prices
          and privacy policy apply to what you send it. We don&apos;t control that service and
          aren&apos;t responsible for it.
        </p>
        <p>Models can change or stop being available. If that happens, you can choose another.</p>
      </>
    ),
  },
  {
    id: "purchases",
    nav: "Buying a plan",
    title: "How do paid plans work?",
    summary: "Paid plans renew until you cancel. You always see the price before you pay.",
    draft: termsDrafts.purchases,
    body: (
      <>
        <p>
          You can use the free plan without paying. If you choose a paid plan, we show the price,
          how often you pay and what you get before you confirm.
        </p>
        <h3>Renewal</h3>
        <p>
          <strong>Paid plans renew automatically</strong> at the end of each period, and we charge
          the same payment method, until you cancel. We ask you to agree to this separately before
          you pay. If your plan lasts a year or more, we email you{" "}
          <LegalValue name="billing.annualRenewalNotice" /> before it renews.
        </p>
        <h3>Price changes</h3>
        <p>
          If the price changes, we email you <LegalValue name="billing.priceChangeNotice" /> before
          it takes effect and tell you how to cancel. The new price starts at your next renewal.
        </p>
        <h3>Where you buy</h3>
        <p>
          <strong>On our website,</strong> <LegalValue name="vendors.payments" /> takes the payment
          for us.
        </p>
        <p>
          <strong>In the App Store,</strong> Apple takes the payment under its own terms. Apple also
          handles renewals, and notices about them and about price changes.
        </p>
        <p>
          Your plan works the same either way. Buy it in one place only, so you don&apos;t pay
          twice.
        </p>
        <h3>If a payment fails</h3>
        <p>
          We let you know so you can fix it. If it isn&apos;t fixed, your account moves to the free
          plan.
        </p>
      </>
    ),
  },
  {
    id: "refunds",
    nav: "Cancelling and refunds",
    title: "How do I cancel or get a refund?",
    summary: (
      <>
        Cancel anytime. If you bought on our website, you can get a full refund within{" "}
        <LegalValue name="refunds.window" /> of your first payment.
      </>
    ),
    body: (
      <>
        <h3>If you bought on our website</h3>
        <p>
          <strong>To cancel,</strong> go to Account &gt; Plan. You keep your paid plan until the end
          of the period you paid for, then move to the free plan.
        </p>
        <p>
          <strong>For a full refund,</strong> email {supportEmail} within{" "}
          <LegalValue name="refunds.window" /> of your first payment. You don&apos;t need to give a
          reason. We send the money back the way you paid within{" "}
          <LegalValue name="refunds.issuedWithin" />, and your paid plan ends.
        </p>
        <p>
          After that, we don&apos;t refund payments, except where these Terms say so or the law
          requires it.
        </p>
        <h3>If you bought in the App Store</h3>
        <p>
          Apple took the payment, so cancel in your Apple account settings and ask for a refund on{" "}
          <a href={terms.refunds.appStoreUrl}>Apple&apos;s refund page</a>. Apple decides, under its
          own rules.
        </p>
      </>
    ),
  },
  {
    id: "ending",
    nav: "Ending your account",
    title: "How can my account end?",
    summary: "You can leave anytime. We can close an account that seriously breaks these Terms.",
    body: (
      <>
        <h3>If you leave</h3>
        <p>
          You can delete your account on our website or in the app. This also cancels a plan you
          bought on our website. <strong>It doesn&apos;t cancel a plan you bought in the App Store,</strong>{" "}
          so cancel that with Apple first.
        </p>
        <h3>If we close it</h3>
        <p>
          We can suspend or close your account if you seriously or repeatedly break these Terms, if
          the law requires it, or to protect other people or the service. We&apos;ll email you the
          reason and, where we can, give you a chance to fix the problem first.
        </p>
        <h3>If we shut down the service</h3>
        <p>
          We&apos;ll email you at least <LegalValue name="notice.shutdown" /> before.
        </p>
        <p>
          If we shut down the service, or close your account when you didn&apos;t break these Terms,
          we refund the unused part of any plan you bought on our website.
        </p>
        <p>
          The sections on <a href="#content">your content</a>, <a href="#warranty">guarantees</a>,{" "}
          <a href="#liability">our responsibility</a> and <a href="#disputes">disputes</a> still
          apply after your account ends.
        </p>
      </>
    ),
  },
  {
    id: "testing",
    nav: "Test versions",
    title: "What if I'm using a test version?",
    summary: "Test versions can break, change or lose data. Don't depend on them.",
    body: (
      <p>
        We may invite you to try a version or feature before it&apos;s finished. It may have errors,
        lose data, or change or stop without notice, so don&apos;t rely on it for anything
        important. The rest of these Terms still apply.
      </p>
    ),
  },
  {
    id: "warranty",
    nav: "No guarantees",
    title: "Do you guarantee the app will work?",
    summary: "No. We work to make it good, but we provide it as it is.",
    body: (
      <>
        <p>
          To the extent the law allows, we provide the app and our services{" "}
          <strong>&quot;as is&quot; and &quot;as available&quot;</strong>. We don&apos;t promise that
          they will always work, be free of errors, work with every meeting app, or give correct
          suggestions, and we give no implied warranties, such as fitness for a particular purpose.
        </p>
        <p>
          The law gives you some rights that an agreement can&apos;t take away. Nothing in these
          Terms limits them.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    nav: "Our responsibility",
    title: "What do you owe me if something goes wrong?",
    summary: "There is a limit to what we owe you, except where the law doesn't allow one.",
    body: (
      <>
        <p>
          To the extent the law allows, we aren&apos;t responsible for indirect losses, such as lost
          profits or a missed opportunity.
        </p>
        <p>
          The most we owe you for all claims together is{" "}
          <LegalValue name="liability.minimumCap" /> or what you paid for {product.name} in the{" "}
          <LegalValue name="liability.feesPaidDuring" /> before the problem,{" "}
          <strong>whichever is larger</strong>.
        </p>
        <p>
          <strong>These limits don&apos;t apply</strong> to fraud, deliberate harm, gross
          negligence, or anything else the law doesn&apos;t let us limit.
        </p>
      </>
    ),
  },
  {
    id: "disputes",
    nav: "Solving a dispute",
    title: "What if we disagree?",
    summary: "Talk to us first. Most problems can be solved by email.",
    draft: method ? undefined : termsDrafts.disputes,
    body: (
      <>
        <p>
          This section covers disputes about using, paying for or getting access to {product.name}.
        </p>
        <p>
          <strong>Talk to us first.</strong> Email {supportEmail} and tell us what went wrong. We
          both agree to try to solve it within <LegalValue name="disputes.informalPeriod" /> before
          starting a case.
        </p>
        <p>
          <LegalValue name="disputes.governingLaw" /> law applies to these Terms. You keep any
          consumer protections that the law of your own state gives you.
        </p>
        {method !== "arbitration" && (
          <DisputeOption title="Option A: courts">
            <p>
              If we can&apos;t solve it, either of us can go to small claims court, or to the state
              or federal courts for <LegalValue name="disputes.county" /> County,{" "}
              <LegalValue name="disputes.governingLaw" />.
            </p>
          </DisputeOption>
        )}
        {method !== "courts" && (
          <DisputeOption title="Option B: arbitration">
            <p>
              If we can&apos;t solve it, a neutral arbitrator decides,{" "}
              <strong>instead of a judge or jury</strong>. The{" "}
              <LegalValue name="disputes.arbitrationProvider" /> runs the case under its rules for
              consumers. Either of us can use small claims court instead.
            </p>
            <p>
              The hearing can be by phone or video, or near where you live. You pay only the filing
              fee those rules set for consumers, and we pay the other arbitration fees.
            </p>
            <p>
              <strong>We each bring claims only for ourselves,</strong> not as part of a group or
              class action.
            </p>
            <p>
              <strong>You can opt out.</strong> Email {supportEmail} within{" "}
              <LegalValue name="disputes.arbitrationOptOut" /> of accepting these Terms. It
              won&apos;t affect your account.
            </p>
          </DisputeOption>
        )}
      </>
    ),
  },
  {
    id: "changes",
    nav: "Changes",
    title: "Can these terms change?",
    summary: "Yes. We'll email you before an important change and ask you to accept it.",
    body: (
      <>
        <p>
          We&apos;ll email you at least <LegalValue name="notice.termsChange" /> before an important
          change takes effect, and ask you to accept the new version when you next sign in or open
          the app. For small changes, such as fixing a typo, we only update the date at the top.
        </p>
        <p>
          If you don&apos;t agree with an important change, you can cancel and delete your account
          before it takes effect. We&apos;ll refund the unused part of any plan you bought on our
          website. A change never applies to a dispute that had already started.
        </p>
        <h3>Earlier versions</h3>
        {/* When these Terms change, keep the old text and link to it here. */}
        <p>This is the first version.</p>
      </>
    ),
  },
  {
    id: "apple",
    nav: "Apple's terms",
    title: "What does Apple require us to say?",
    summary: "Apple runs the App Store, but we are responsible for the app.",
    body: (
      <>
        <p>These points apply because you get the app from Apple&apos;s App Store:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Who the agreement is with.</strong> These Terms are between you and us, not
            Apple. We are responsible for the app and its content.
          </li>
          <li>
            <strong>Your license.</strong> You can use the app only on Apple devices you own or
            control, as the Usage Rules in the Apple Media Services Terms allow. People you share
            purchases with through Family Sharing or volume purchasing can use it too.
          </li>
          <li>
            <strong>Support.</strong> We provide support for the app. Apple doesn&apos;t have to.
          </li>
          <li>
            <strong>Warranty.</strong> If the app doesn&apos;t meet a warranty that applies, you can
            tell Apple, and Apple will refund what you paid for the app. To the extent the law
            allows, Apple has no other warranty duty. Any other claim about a warranty is ours to
            handle.
          </li>
          <li>
            <strong>Claims about the app.</strong> We, not Apple, handle claims from you or anyone
            else about the app. That includes product liability, legal requirements, consumer
            protection and privacy.
          </li>
          <li>
            <strong>Intellectual property.</strong> If someone says the app infringes their rights,
            we, not Apple, deal with that claim.
          </li>
          <li>
            <strong>Where you are.</strong> You confirm that you aren&apos;t in a country under a US
            government embargo or listed by it as supporting terrorism, and that you aren&apos;t on
            a US government list of restricted people.
          </li>
          <li>
            <strong>Other companies&apos; terms.</strong> Follow the terms of other services you use
            with the app, such as your meeting app or internet provider.
          </li>
          <li>
            <strong>Apple can enforce these Terms.</strong> Apple and its subsidiaries are
            third-party beneficiaries. Once you accept these Terms, Apple has the right to enforce
            them against you.
          </li>
        </ul>
        <p>
          Our name, address, phone number and email are under <a href="#contact">Contact</a>.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    nav: "Contact",
    title: "How do I contact you?",
    summary: "Email us with questions, complaints or legal notices.",
    body: (
      <address className="not-italic">
        <LegalValue name="company.legalName" />
        <br />
        <LegalValue name="company.mailingAddress" />
        <br />
        {supportEmail}
        <br />
        <LegalValue name="contact.phone" />
      </address>
    ),
  },
]
