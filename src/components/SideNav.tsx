"use client"
import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { motion } from "motion/react"
import { useTranslations } from "next-intl"

import { ChildOnlyProp } from "@/lib/types"
import { DeveloperDocsLink } from "@/lib/interfaces"

import { cn } from "@/lib/utils/cn"

import docLinks from "../data/developer-docs-links.yaml"

import { HStack } from "./ui/flex"
import { BaseLink, LinkProps } from "./ui/Link"
import { ChevronNext } from "./Chevron"

type ToggleChevronProps = {
  isOpen: boolean
  contentNotTranslated?: boolean
}

export const ToggleChevron = ({
  isOpen,
  contentNotTranslated,
}: ToggleChevronProps) => {
  // Untranslated docs are laid out left-to-right even on RTL locales, where
  // `rtl:` variants still match because `<html>` keeps `dir="rtl"`
  const Chevron = contentNotTranslated ? ChevronRight : ChevronNext

  return (
    <Chevron
      className={cn(
        "size-6 shrink-0 text-body-medium transition-transform duration-400",
        isOpen && "rotate-90",
        isOpen && !contentNotTranslated && "rtl:-rotate-90"
      )}
    />
  )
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
    <HStack className="w-full justify-between py-2 ps-8 pe-4 hover:bg-background-highlight">
      {children}
    </HStack>
  )
}

const SideNavLink = ({ children, ...props }: LinkProps) => {
  return (
    <BaseLink
      className="w-full font-normal text-body no-underline hover:text-primary"
      {...props}
    >
      {children}
    </BaseLink>
  )
}

export type NavLinkProps = {
  item: DeveloperDocsLink
  path: string
  contentNotTranslated?: boolean
}

const normalizePath = (path: string) => path.replace(/\/$/, "")

const isPathMatch = (currentPath: string, targetPath?: string) => {
  if (!targetPath) return false

  const current = normalizePath(currentPath)
  const target = normalizePath(targetPath)

  return current === target || current.startsWith(`${target}/`)
}

const isItemInPath = (item: DeveloperDocsLink, path: string): boolean => {
  if (isPathMatch(path, item.href)) return true

  return item.items?.some((childItem) => isItemInPath(childItem, path)) ?? false
}

const NavLink = ({ item, path, contentNotTranslated }: NavLinkProps) => {
  const t = useTranslations("page-developers-docs")
  const isLinkInPath = isItemInPath(item, path)
  const [isOpen, setIsOpen] = useState<boolean>(isLinkInPath)

  useEffect(() => {
    setIsOpen(isLinkInPath)
  }, [isLinkInPath])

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
            <ToggleChevron
              isOpen={isOpen}
              contentNotTranslated={contentNotTranslated}
            />
          </button>
        </LinkContainer>
        <motion.div
          className="ms-4 text-sm leading-relaxed font-normal"
          key={item.id}
          animate={isOpen ? "open" : "closed"}
          variants={innerLinksVariants}
          initial={isOpen ? "open" : "closed"}
        >
          {item.items.map((childItem, idx) => (
            <NavLink
              item={childItem}
              path={path}
              contentNotTranslated={contentNotTranslated}
              key={idx}
            />
          ))}
        </motion.div>
      </div>
    )
  }
  return (
    <div>
      <LinkContainer>
        <SideNavLink href={item.href} isPartiallyActive={false}>
          {t(item.id)}
        </SideNavLink>
      </LinkContainer>
    </div>
  )
}

export const BackToDevelopersLink = ({
  contentNotTranslated,
}: {
  contentNotTranslated?: boolean
}) => {
  const tCommon = useTranslations("common")
  return (
    <BaseLink
      href="/developers/"
      isPartiallyActive={false}
      className="flex items-center gap-1 py-2 ps-7 pe-4 text-sm font-normal text-body-medium no-underline hover:text-primary"
    >
      <ChevronLeft
        className={cn("size-4", !contentNotTranslated && "rtl:rotate-180")}
      />
      {tCommon("back-to-developers")}
    </BaseLink>
  )
}

export interface SideNavProps {
  path: string
  contentNotTranslated?: boolean
}

const SideNav = ({ path, contentNotTranslated }: SideNavProps) => {
  const tCommon = useTranslations("common")

  return (
    <nav
      className="sticky top-19 h-[calc(100vh-80px)] w-[calc((100%-1448px)/2+256px)] min-w-64 overflow-y-auto border-e-2 bg-background pt-8 pb-16 transition-transform duration-200 max-lg:hidden"
      aria-label={tCommon("nav-developers-docs")}
    >
      <BackToDevelopersLink contentNotTranslated={contentNotTranslated} />
      {docLinks.map((item, idx) => (
        <NavLink
          item={item}
          path={path}
          contentNotTranslated={contentNotTranslated}
          key={idx}
        />
      ))}
    </nav>
  )
}

export default SideNav
