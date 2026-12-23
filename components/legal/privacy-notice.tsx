type PrivacyNoticeProps = {
  /** What we do with the details, in one sentence. */
  children: string
  /** Id of the matching part of the privacy policy. */
  section: "waitlist" | "messages"
  linkText: string
}

/**
 * The line under a form that says how its details are used.
 * Uses a plain link, not `next/link`: only a real page load highlights the card it points to.
 */
export function PrivacyNotice({ children, section, linkText }: PrivacyNoticeProps) {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground">
      {children}{" "}
      <a
        href={`/privacy#${section}`}
        className="text-foreground underline underline-offset-4"
      >
        {linkText}
      </a>
    </p>
  )
}
