import type { KeyboardEvent } from "react"
import { Link as NavigationMenuLink } from "@radix-ui/react-navigation-menu"

import type { MatomoEventOptions } from "@/lib/types"

import { ChevronNext } from "@/components/Chevron"
import {
  Card,
  CardContent,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import Eyebrow from "@/components/ui/eyebrow"
import { BaseLink } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"
import { isHrefActive } from "@/lib/utils/url"

import type {
  NavFeatured,
  NavGroup,
  NavLink,
  NavSectionDetail,
  NavSectionKey,
} from "../types"
import { NAV_SECTION_ICONS } from "../useNavigation"

export type TrackLink = (href: string) => MatomoEventOptions

// Cards are named apart from list links, which may share their destination
const trackCard = (track: TrackLink, card: string, href: string) => ({
  ...track(href),
  eventName: `${card} - ${href}`,
})

type HubCardProps = {
  sectionKey: NavSectionKey
  hub: NavSectionDetail["hub"]
  track: TrackLink
  className?: string
}

export const HubCard = ({
  sectionKey,
  hub,
  track,
  className,
  ...props
}: HubCardProps) => {
  const Icon = NAV_SECTION_ICONS[sectionKey]
  return (
    <Card
      href={hub.href}
      size="md"
      hoverLift={false}
      customEventOptions={trackCard(track, "Hub card", hub.href)}
      className={cn("bg-tint-primary", className)}
      {...props}
    >
      <CardContent className="space-y-2">
        <Icon className="size-7 text-primary" aria-hidden />
        <CardTitle asChild size="sm" spacing="none">
          <span className="flex items-center gap-1 font-bold">
            {hub.label}
            <ChevronNext className="size-4 shrink-0 text-primary transition-transform group-hover/link:translate-x-0.5 motion-reduce:transition-none rtl:group-hover/link:-translate-x-0.5" />
          </span>
        </CardTitle>
        <CardParagraph size="sm" textColor="body">
          {hub.description}
        </CardParagraph>
      </CardContent>
    </Card>
  )
}

type FeaturedCardProps = {
  featured: NavFeatured
  track: TrackLink
  className?: string
}

export const FeaturedCard = ({
  featured,
  track,
  className,
  ...props
}: FeaturedCardProps) => (
  <Card
    href={featured.href}
    variant="nested"
    size="md"
    border
    hoverLift={false}
    customEventOptions={trackCard(track, "Featured card", featured.href)}
    className={className}
    {...props}
  >
    <CardContent className="space-y-1">
      <Eyebrow>{featured.eyebrow}</Eyebrow>
      <CardTitle asChild size="sm" spacing="none">
        <span className="font-bold">{featured.label}</span>
      </CardTitle>
      <CardParagraph size="sm">{featured.description}</CardParagraph>
    </CardContent>
  </Card>
)

// Block-level flex for both variants: an inline-flex link would sit on the parent's taller line box
const headingClasses =
  "flex w-fit items-center gap-1 text-sm font-bold tracking-wider text-body-medium uppercase"

type GroupHeadingProps = {
  group: NavGroup
  headingId: string
  track: TrackLink
}

/** Group label; links to the group's hub page when it has one */
export const GroupHeading = ({
  group,
  headingId,
  track,
  ...props
}: GroupHeadingProps) =>
  group.href ? (
    <BaseLink
      id={headingId}
      href={group.href}
      isPartiallyActive={false}
      activeClassName="text-primary"
      customEventOptions={track(group.href)}
      className={cn(
        headingClasses,
        "group/heading no-underline hover:text-primary focus-visible:text-primary"
      )}
      {...props}
    >
      {group.label}
      <ChevronNext className="size-3.5 transition-transform group-hover/heading:translate-x-0.5 motion-reduce:transition-none rtl:group-hover/heading:-translate-x-0.5" />
    </BaseLink>
  ) : (
    <p id={headingId} className={headingClasses}>
      {group.label}
    </p>
  )

// Tighter than the panel's own radius so the cards nest inside its corners
const nestedCardClasses = "rounded-lg [--card-pad:--spacing(3)]"

const COLUMN_SELECTOR = "[data-nav-column]"

const overlapsVertically = (a: DOMRect, b: DOMRect) =>
  a.top < b.bottom && a.bottom > b.top

/**
 * Left/Right hop to the neighbouring column in the same row, landing on the link nearest
 * the current one. Works from on-screen positions, so it follows RTL and the stacked layout.
 */
const hopColumn = (
  panel: HTMLElement,
  current: Element,
  column: Element,
  toRight: boolean
) => {
  const from = column.getBoundingClientRect()
  const row = current.getBoundingClientRect()
  const beside = [...panel.querySelectorAll(COLUMN_SELECTOR)]
    .map((el) => {
      const box = el.getBoundingClientRect()
      return {
        el,
        box,
        gap: toRight ? box.left - from.right : from.left - box.right,
      }
    })
    .filter(({ gap, box }) => gap >= -1 && overlapsVertically(box, from))
  const level = beside.filter(({ box }) => overlapsVertically(box, row))
  const pool = level.length ? level : beside
  const nearest = Math.min(...pool.map(({ gap }) => gap))
  const links = pool
    .filter(({ gap }) => gap <= nearest + 1)
    .flatMap(({ el }) =>
      el.matches("a") ? [el] : [...el.querySelectorAll("a")]
    )
  const distance = (link: Element) =>
    Math.abs(link.getBoundingClientRect().top - row.top)
  return links.sort((a, b) => distance(a) - distance(b))[0]
}

/** With the cards side by side above the columns, Down skips from the hub card to the first column */
const stepPastCards = (panel: HTMLElement, current: Element) => {
  const [hub, featured] = panel.querySelectorAll(`a${COLUMN_SELECTOR}`)
  if (
    current !== hub ||
    !featured ||
    !overlapsVertically(
      hub.getBoundingClientRect(),
      featured.getBoundingClientRect()
    )
  )
    return null
  return panel.querySelector(`${COLUMN_SELECTOR} a`)
}

const overlapX = (a: DOMRect, b: DOMRect) =>
  Math.min(a.right, b.right) - Math.max(a.left, b.left)

/**
 * Up from the top link of a column: the link straight above it, or the open section's
 * trigger from the top row. Radix keeps the panel open while focus stays in the menu.
 */
const stepUp = (panel: HTMLElement, current: Element, column: Element) => {
  if (column !== current && column.querySelector("a") !== current) return null
  const box = current.getBoundingClientRect()
  const [above] = [...panel.querySelectorAll("a")]
    .map((el) => ({ el, rect: el.getBoundingClientRect() }))
    .filter(({ rect }) => rect.bottom <= box.top + 1 && overlapX(rect, box) > 0)
    .sort(
      (a, b) =>
        b.rect.bottom - a.rect.bottom ||
        overlapX(b.rect, box) - overlapX(a.rect, box)
    )
  if (above) return above.el
  const triggerId = panel
    .closest("[aria-labelledby]")
    ?.getAttribute("aria-labelledby")
  return triggerId ? document.getElementById(triggerId) : null
}

const handleArrowKeys = (event: KeyboardEvent<HTMLDivElement>) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const panel = event.currentTarget
  const current = document.activeElement
  const column = current?.closest(COLUMN_SELECTOR)
  if (!current || !column) return

  let target: Element | null | undefined
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    target = hopColumn(panel, current, column, event.key === "ArrowRight")
  } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    target =
      event.key === "ArrowUp"
        ? stepUp(panel, current, column)
        : stepPastCards(panel, current)
    if (!target) return
  } else return

  // Radix treats arrow keys as previous/next link; it skips a prevented event
  event.preventDefault()
  if (target instanceof HTMLElement) target.focus()
}

type MenuPanelProps = {
  sectionKey: NavSectionKey
  section: NavSectionDetail
  pathname: string
  track: TrackLink
}

/** Desktop mega menu panel: hub and featured cards beside the link groups */
const MenuPanel = ({
  sectionKey,
  section,
  pathname,
  track,
}: MenuPanelProps) => {
  const isActive = (href: string) => isHrefActive(href, pathname, false)

  const renderLink = ({ label, href }: NavLink) => (
    <li key={href} className="mb-0">
      <NavigationMenuLink asChild active={isActive(href)}>
        <BaseLink
          href={href}
          isPartiallyActive={false}
          activeClassName=""
          customEventOptions={track(href)}
          className={cn(
            "-mx-2 block rounded-md px-2 py-1.5 text-body no-underline",
            "hover:bg-background-highlight hover:text-primary focus-visible:bg-background-highlight focus-visible:text-primary",
            "data-active:bg-background-highlight data-active:text-primary"
          )}
        >
          {label}
        </BaseLink>
      </NavigationMenuLink>
    </li>
  )

  return (
    <div
      onKeyDownCapture={handleArrowKeys}
      className="flex gap-6 p-4 max-xl:flex-col xl:gap-8"
    >
      <div className="grid shrink-0 auto-rows-min gap-3 max-xl:grid-cols-2 xl:w-64">
        <NavigationMenuLink
          asChild
          data-nav-column
          active={isActive(section.hub.href)}
        >
          <HubCard
            sectionKey={sectionKey}
            hub={section.hub}
            track={track}
            className={nestedCardClasses}
          />
        </NavigationMenuLink>
        {section.featured && (
          <NavigationMenuLink
            asChild
            data-nav-column
            active={isActive(section.featured.href)}
          >
            <FeaturedCard
              featured={section.featured}
              track={track}
              className={nestedCardClasses}
            />
          </NavigationMenuLink>
        )}
      </div>

      {/* Headings share a subgrid row, so one that wraps doesn't push its list below the others */}
      <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-6 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:grid-rows-[auto_1fr] lg:gap-y-3">
        {section.groups.map((group) => {
          const headingId = `nav-${group.id.replace("/", "-")}`
          return (
            <div
              key={group.id}
              data-nav-column
              className="min-w-0 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:items-start"
            >
              {group.href ? (
                <NavigationMenuLink asChild active={isActive(group.href)}>
                  <GroupHeading
                    group={group}
                    headingId={headingId}
                    track={track}
                  />
                </NavigationMenuLink>
              ) : (
                <GroupHeading
                  group={group}
                  headingId={headingId}
                  track={track}
                />
              )}
              <ul
                aria-labelledby={headingId}
                className="m-0 mt-3 list-none space-y-0.5 lg:mt-0"
              >
                {group.items.map(renderLink)}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MenuPanel
