"use client"

import { useEffect, useState } from "react"
import { CaretDownIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export type TocItem = { id: string; title: string; children?: readonly TocItem[] }

/**
 * Pixels from the top. A section is current once its top passes this line. It must sit just below
 * where a linked section stops, so give sections `scroll-mt-24` to `scroll-mt-28` (96 to 112px).
 */
const READING_LINE = 128

/**
 * Sticky "On this page" rail for any long page. Each item's `id` must match the id of a section on
 * the page. Highlights the section in view so readers always know where they are. On phones, show
 * `TableOfContentsMenu` instead.
 */
export function TableOfContents({ items }: { items: readonly TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id)

  useEffect(() => {
    const all = items.flatMap((item) => [item, ...(item.children ?? [])])
    const top = (item: TocItem) =>
      document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity

    const update = () => {
      // The last sections can be too short to reach the reading line, so the end of the page is a
      // special case: highlight the section the reader jumped to if it's on screen, else the last.
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const current = atEnd
        ? (all.find((item) => `#${item.id}` === window.location.hash && top(item) >= 0) ??
          all.at(-1))
        : (all.findLast((item) => top(item) <= READING_LINE) ?? all[0])
      if (current) setActiveId(current.id)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("hashchange", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("hashchange", update)
    }
  }, [items])

  return (
    // The padding leaves room for focus outlines, which `overflow-y-auto` would cut off.
    <nav
      aria-label="On this page"
      className="sticky top-24 -m-1 flex max-h-[calc(100svh-7rem)] flex-col gap-3 overflow-y-auto p-1"
    >
      <p className="text-xs uppercase text-muted-foreground">On this page</p>
      <TocList items={items} activeId={activeId} />
    </nav>
  )
}

/** The same contents list as a collapsed menu, for phones. */
export function TableOfContentsMenu({ items }: { items: readonly TocItem[] }) {
  return (
    <Collapsible className="border">
      <CollapsibleTrigger
        render={
          <Button
            variant="ghost"
            className="h-11 w-full justify-between px-4 font-normal text-muted-foreground uppercase"
          />
        }
      >
        On this page
        <CaretDownIcon
          className="transition-transform group-aria-expanded/button:rotate-180"
          aria-hidden
        />
      </CollapsibleTrigger>
      <CollapsibleContent render={<nav aria-label="On this page" />} className="border-t p-4">
        <TocList items={items} />
      </CollapsibleContent>
    </Collapsible>
  )
}

type TocListProps = {
  items: readonly TocItem[]
  activeId?: string
}

/** The list both versions show. Children are indented one level. */
function TocList({ items, activeId }: TocListProps) {
  const link = (item: TocItem, className: string) => {
    const active = item.id === activeId
    return (
      <a
        href={`#${item.id}`}
        aria-current={active ? "true" : undefined}
        className={cn(
          "-ml-px block border-l py-1.5 text-sm transition-colors md:text-xs",
          className,
          active
            ? "border-foreground text-foreground"
            : "border-transparent text-muted-foreground hover:text-foreground"
        )}
      >
        {item.title}
      </a>
    )
  }

  return (
    <ol className="flex flex-col border-l">
      {items.map((item) => (
        <li key={item.id}>
          {link(item, "pl-3")}
          {item.children && item.children.length > 0 && (
            <ol>
              {item.children.map((child) => (
                <li key={child.id}>{link(child, "pl-7")}</li>
              ))}
            </ol>
          )}
        </li>
      ))}
    </ol>
  )
}
