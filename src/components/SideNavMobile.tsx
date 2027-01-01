"use client"
import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { useTranslations } from "next-intl"

import type { ChildOnlyProp, TranslationKey } from "@/lib/types"
import { DeveloperDocsLink } from "@/lib/interfaces"

import { cn } from "@/lib/utils/cn"

import docLinks from "@/data/developer-docs-links.yaml"

import { HStack } from "./ui/flex"
import { BaseLink, LinkProps } from "./ui/Link"
import {
  BackToDevelopersLink,
  type NavLinkProps as SideNavLinkProps,
  ToggleChevron,
} from "./SideNav"

// Traverse all links to find page id
const getPageTitleId = (
  href: string,
  links: Array<DeveloperDocsLink>
): TranslationKey => {
  for (const link of links) {
    if (link.href === href) {
      return link.id
    }
    if (link.items) {
      const pageTitle = getPageTitleId(href, link.items)
      if (pageTitle) {
        return pageTitle
      }
    }
  }
  return "" as TranslationKey
}

const innerLinksVariants = {
  open: {
    opacity: 1,
    display: "block",
  },
  closed: {
    opacity: 0,
    display: "none",
  },
}

const LinkContainer = ({ children }: ChildOnlyProp) => {
  return (
    <HStack className="w-full justify-between py-2 ps-2 pe-8 hover:bg-background">
      {children}
    </HStack>
  )
}

const SideNavLink = ({ children, ...props }: LinkProps) => {
  return (
    <BaseLink
      className="w-full text-body no-underline hover:text-primary"
      {...props}
    >
      {children}
    </BaseLink>
  )
}

export type NavLinkProps = SideNavLinkProps & {
  toggle: () => void
}

const NavLink = ({ item, path, toggle }: NavLinkProps) => {
  const t = useTranslations("page-developers-docs")
  const [isOpen, setIsOpen] = useState<boolean>(false)

  if (item.items) {
    return (
      <div>
        <LinkContainer>
          {item.href && (
            <SideNavLink href={item.href} isPartiallyActive={false}>
              {t(item.id)}
            </SideNavLink>
          )}
          <button
            type="button"
            className={cn(
              "flex items-center justify-between gap-2 text-start",
              !item.href && "w-full"
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={item.href ? t(item.id) : undefined}
          >
            {!item.href && t(item.id)}
            <ToggleChevron isOpen={isOpen} />
          </button>
        </LinkContainer>
        <motion.div
          className="ps-4 text-sm leading-relaxed font-normal"
          key={item.id}
          animate={isOpen ? "open" : "closed"}
          variants={innerLinksVariants}
          initial="closed"
        >
          {item.items.map((childItem, idx) => (
            <NavLink item={childItem} path={path} key={idx} toggle={toggle} />
          ))}
        </motion.div>
      </div>
    )
  }
  return (
    <div onClick={toggle}>
      <LinkContainer>
        <SideNavLink href={item.href} isPartiallyActive={false}>
          {t(item.id)}
        </SideNavLink>
      </LinkContainer>
    </div>
  )
}

export type SideNavMobileProps = {
  path: string
}

// TODO consolidate into SideNav
const SideNavMobile = ({ path }: SideNavMobileProps) => {
  const t = useTranslations("page-developers-docs")
  const tCommon = useTranslations("common")

  const [isOpen, setIsOpen] = useState<boolean>(false)

  const pageTitleId = getPageTitleId(path, docLinks)

  return (
    <div className="sticky top-[75px] z-sticky flex max-h-[calc(100dvh-75px)] w-full flex-col bg-background-highlight lg:hidden">
      <button
        type="button"
        className="flex w-full shrink-0 items-center justify-center gap-2 border-b bg-background-highlight px-8 py-4 font-medium text-primary"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        {pageTitleId ? t(pageTitleId) : tCommon("nav-developers-docs")}
        <ToggleChevron isOpen={isOpen} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="min-h-0 overflow-x-hidden overflow-y-auto border-b p-2"
            key="nav"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              display: "block",
              transition: {
                duration: 1,
              },
            }}
            exit={{
              opacity: 0,
              transition: {
                duration: 0.4,
              },
            }}
          >
            <BackToDevelopersLink />
            {docLinks.map((item, idx) => (
              <NavLink
                item={item}
                path={path}
                key={idx}
                toggle={() => setIsOpen(false)}
              />
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SideNavMobile
