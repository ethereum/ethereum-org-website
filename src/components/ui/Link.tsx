"use client"

import { AnchorHTMLAttributes, ComponentProps, forwardRef } from "react"
import { ExternalLink, Mail } from "lucide-react"
import NextLink from "next/link"
import { useTranslations } from "next-intl"

import { MatomoEventOptions } from "@/lib/types"

import { cn } from "@/lib/utils/cn"
import { trackCustomEvent } from "@/lib/utils/matomo"
import { getRelativePath } from "@/lib/utils/relativePath"
import * as url from "@/lib/utils/url"

import { DISCORD_URL } from "@/lib/constants"

import { ArrowNext } from "./arrow"

import { Link as I18nLink } from "@/i18n/navigation"
import { usePathname } from "@/i18n/navigation"

export const ExternalLinkIcon = ({ className }: { className?: string }) => (
  <ExternalLink
    data-label="arrow"
    className={cn(
      "ms-1 mb-0.5! inline-block size-[0.875em] max-h-4 max-w-4 shrink-0 rtl:-scale-x-100",
      className
    )}
  />
)

type BaseProps = {
  hideArrow?: boolean
  isPartiallyActive?: boolean
  activeClassName?: string
  customEventOptions?: MatomoEventOptions
  /** Opt out of `noreferrer` on external links so the destination gets attribution */
  sendReferrer?: boolean
}

export type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> &
  Omit<ComponentProps<typeof I18nLink>, "href">

/**
 * Link wrapper which handles:
 *
 * - Hashed links
 * e.g., <Link href="/page-2/#specific-section">
 *
 * - External links
 * e.g., <Link href="https://example.com/">
 *
 * - PDFs & static files (which open in a new tab)
 * e.g., <Link href="/eth-whitepaper.pdf">
 */
export const BaseLink = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  {
    href,
    children,
    className,
    hideArrow,
    isPartiallyActive = true,
    activeClassName = "text-primary",
    customEventOptions,
    sendReferrer,
    onClick,
    ...props
  }: LinkProps,
  ref
) {
  const t = useTranslations("common")
  const pathname = usePathname()
  if (!href) {
    // If troubleshooting this warning, check for multiple h1's in markdown content—these will result in broken id hrefs
    console.warn(`Link component missing href prop, pathname: ${pathname}`)
    return <a {...props} />
  }

  href = url.normalizeHref(href)

  const isActive = url.isHrefActive(href, pathname || "", isPartiallyActive)
  const isDiscordInvite = url.isDiscordInvite(href)
  const isFile = url.isFile(href)
  const isExternal = url.isExternal(href)
  const isMailto = url.isMailto(href)
  const isInternalFile = isFile && !isExternal
  const isHash = url.isHash(href)

  // Get proper download link for internally hosted files (ex: whitepaper.pdf)
  // Opens in separate window.
  if (isInternalFile && !href.startsWith("/")) {
    href = "/" + getRelativePath(pathname, href)
  }

  if (isDiscordInvite) {
    href = DISCORD_URL
  }

  const commonProps = {
    ref,
    ...props,
    className: cn(className, { [activeClassName]: isActive }),
    href,
  }

  // Create click handler that tracks events and calls any passed onClick
  const createClickHandler =
    (eventName: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      trackCustomEvent(
        customEventOptions ?? {
          eventCategory: "Link",
          eventAction: "Clicked",
          eventName: `${eventName} - ${href}`,
        }
      )
      onClick?.(e)
    }

  if (isExternal) {
    const { className, ...rest } = commonProps

    return (
      <a
        target="_blank"
        rel={sendReferrer ? "noopener" : "noopener noreferrer"}
        {...rest}
        onClick={createClickHandler("Clicked on external link")}
        className={cn("relative", className)}
      >
        {isMailto ? (
          <span className="text-nowrap">
            {!hideArrow && (
              <Mail className="me-1 !mb-0.5 inline-block size-[1em] shrink-0" />
            )}
            {children}
          </span>
        ) : (
          children
        )}
        <span className="sr-only select-none">
          &nbsp;
          {isMailto
            ? t("link-mailto-assistive-text")
            : t("link-external-assistive-text")}
        </span>
        {!hideArrow && !isMailto && <ExternalLinkIcon />}
      </a>
    )
  }

  if (isInternalFile) {
    return (
      <NextLink
        target="_blank"
        rel="noopener noreferrer"
        {...commonProps}
        onClick={createClickHandler("Clicked on internal PDF")}
      >
        {children}
      </NextLink>
    )
  }

  if (isHash) {
    // Use I18nLink for hash links to ensure proper browser history management
    // This prevents issues where back navigation from a subpage to a page with
    // a hash URL fails to re-render the page (the browser would interpret it
    // as a same-page scroll rather than a route change)
    return (
      <I18nLink
        {...commonProps}
        onClick={(e) => {
          e.stopPropagation()
          createClickHandler("Clicked on hash link")(e)
          // The router ignores a click on the hash already in the URL, so scroll ourselves
          if (
            !e.defaultPrevented &&
            e.button === 0 &&
            !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) &&
            window.location.hash === href
          ) {
            document
              .getElementById(decodeURIComponent(url.getIdFromHash(href)))
              ?.scrollIntoView()
          }
        }}
      >
        {children}
      </I18nLink>
    )
  }

  return (
    <I18nLink
      {...commonProps}
      onClick={createClickHandler("Clicked on internal link")}
    >
      {children}
    </I18nLink>
  )
})
BaseLink.displayName = "BaseLink"

export const LinkWithArrow = forwardRef<HTMLAnchorElement, LinkProps>(
  ({ children, className, ...props }: LinkProps, ref) => {
    // External links already end in BaseLink's external icon
    const isExternal =
      !!props.href && url.isExternal(props.href) && !url.isMailto(props.href)
    return (
      <BaseLink
        className={cn(
          "group block w-fit no-underline visited:text-primary-visited",
          className
        )}
        ref={ref}
        {...props}
      >
        <span className="group-hover:underline">{children}</span>
        {!isExternal && (
          <>
            &nbsp;
            <ArrowNext className="mb-1 inline size-[1em]" />
          </>
        )}
      </BaseLink>
    )
  }
)
LinkWithArrow.displayName = "LinkWithArrow"

const InlineLink = forwardRef<HTMLAnchorElement, LinkProps>(
  (props: LinkProps, ref) => {
    return (
      <BaseLink className="visited:text-primary-visited" ref={ref} {...props} />
    )
  }
)
InlineLink.displayName = "InlineLink"

export default InlineLink
