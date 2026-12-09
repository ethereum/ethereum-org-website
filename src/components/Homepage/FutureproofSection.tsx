import { ArrowDown } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Alert } from "@/components/ui/alert"
import { ButtonLink } from "@/components/ui/buttons/Button"
import { LinkBox, LinkOverlay } from "@/components/ui/link-box"
import { Section, SectionHeader } from "@/components/ui/section"

import { cn } from "@/lib/utils/cn"

const PQ_SITE_URL = "https://pq.ethereum.org"

type PadlockProps = {
  // Unique per render: the banner and the section both draw the padlock
  id: string
  className?: string
  // Fill class for the padlock's faces; the lines use the text color
  surfaceClassName: string
  accentClassName: string
  // Line weight in screen pixels; the PQ site draws 1px lines at about 2.5x this size
  lineWidth?: number
}

// The padlock from pq.ethereum.org's hero (its hero-lock figure), at its final stage
const PadlockIllustration = ({
  id,
  className,
  surfaceClassName,
  accentClassName,
  lineWidth = 1,
}: PadlockProps) => (
  <svg
    viewBox="-5.6 -12.1 11.2 15.6"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <pattern
        id={`${id}-hatch`}
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
        patternTransform="scale(0.059)"
      >
        <rect width="5" height="5" className={surfaceClassName} />
        <path
          d="M0.5 0V5"
          className="stroke-current opacity-60"
          strokeWidth={0.5}
        />
      </pattern>
      <pattern
        id={`${id}-dots`}
        width="4.5"
        height="4.5"
        patternUnits="userSpaceOnUse"
        patternTransform="scale(0.059)"
      >
        <rect width="4.5" height="4.5" className={surfaceClassName} />
        <circle
          cx="2.25"
          cy="2.25"
          r="0.6"
          className="fill-current opacity-60"
        />
      </pattern>
    </defs>
    <g
      strokeWidth={lineWidth}
      strokeLinejoin="round"
      className="stroke-current [&>path]:[vector-effect:non-scaling-stroke]"
    >
      <path
        d="M-5.04-1.01l6.79 3.92 0-6.3-6.79-3.92z"
        fill={`url(#${id}-hatch)`}
      />
      <path
        d="M5.04 1.01l-3.29 1.9 0-6.3 3.29-1.9z"
        fill={`url(#${id}-dots)`}
      />
      <path
        d="M-1.75-9.21l6.79 3.92-3.29 1.9-6.79-3.92z"
        className={surfaceClassName}
      />
      <path
        d="M-5.04-7.31l3.29-1.9 6.79 3.92 0 6.3-3.29 1.9-6.79-3.92z"
        strokeWidth={lineWidth * 1.5}
      />
      <path
        d="M-1.65 -3.9L-2.53 -2.68L-1.65 -1.57L-0.76 -1.66ZM-2.53 -2.46L-1.65 -1.35L-0.76 -1.44L-1.65 -0.5Z"
        className={surfaceClassName}
        stroke="none"
      />
      <path
        d="M-1.65 -3.9L-2.53 -2.68L-1.65 -1.57L-0.76 -1.66ZM-2.53 -2.46L-1.65 -1.35L-0.76 -1.44L-1.65 -0.5Z"
        className={accentClassName}
      />
      <path
        d="M-2.04 -6.97L-2.04 -8.77L-2.03 -8.95L-2 -9.12L-1.97 -9.27L-1.91 -9.41L-1.85 -9.54L-1.77 -9.65L-1.67 -9.74L-1.57 -9.81L-0.7 -10.31L-0.81 -10.24L-0.9 -10.15L-0.98 -10.04L-1.05 -9.91L-1.1 -9.77L-1.14 -9.62L-1.16 -9.45L-1.17 -9.27L-1.17 -7.47Z"
        fill={`url(#${id}-dots)`}
        stroke="none"
      />
      <path
        d="M2.04 -4.62L2.04 -6.42L2.03 -6.71L2 -7.01L1.94 -7.31L1.86 -7.62L1.75 -7.94L1.63 -8.25L1.48 -8.56L1.32 -8.86L2.18 -9.36L2.35 -9.06L2.49 -8.75L2.62 -8.44L2.72 -8.12L2.8 -7.81L2.86 -7.51L2.9 -7.21L2.91 -6.92L2.91 -5.12Z"
        fill={`url(#${id}-dots)`}
        stroke="none"
      />
      <path
        d="M1.32 -8.86L1.11 -9.19L0.88 -9.51L0.64 -9.81L0.39 -10.08L0.12 -10.32L-0.16 -10.53L-0.43 -10.71L-0.71 -10.85L-0.98 -10.96L-1.25 -11.02L-1.51 -11.05L-1.75 -11.03L-1.98 -10.98L-2.18 -10.88L-1.32 -11.38L-1.11 -11.48L-0.88 -11.53L-0.64 -11.55L-0.39 -11.52L-0.12 -11.46L0.16 -11.35L0.43 -11.21L0.71 -11.03L0.98 -10.82L1.25 -10.58L1.51 -10.31L1.75 -10.01L1.98 -9.69L2.18 -9.36Z"
        className={surfaceClassName}
        stroke="none"
      />
      <path d="M-2.04 -6.97L-1.17 -7.47L-1.17 -9.27L-1.16 -9.45L-1.14 -9.62L-1.1 -9.77L-1.05 -9.91L-0.98 -10.04L-0.9 -10.15L-0.81 -10.24L-0.7 -10.31L-1.57 -9.81" />
      <path
        d="M2.04 -4.62L2.91 -5.12L2.91 -6.92L2.9 -7.21L2.86 -7.51L2.8 -7.81L2.72 -8.12L2.62 -8.44L2.49 -8.75L2.35 -9.06L2.18 -9.36L1.98 -9.69L1.75 -10.01L1.51 -10.31L1.25 -10.58L0.98 -10.82L0.71 -11.03L0.43 -11.21L0.16 -11.35L-0.12 -11.46L-0.39 -11.52L-0.64 -11.55L-0.88 -11.53L-1.11 -11.48L-1.32 -11.38L-2.18 -10.88"
        strokeWidth={lineWidth * 1.5}
      />
      <path
        d="M-2.91 -7.48L-2.91 -9.28L-2.89 -9.64L-2.83 -9.97L-2.72 -10.27L-2.58 -10.52L-2.4 -10.73L-2.18 -10.88L-1.94 -10.99L-1.67 -11.04L-1.38 -11.04L-1.07 -10.98L-0.76 -10.87L-0.43 -10.71L-0.11 -10.5L0.21 -10.24L0.51 -9.95L0.81 -9.61L1.07 -9.25L1.32 -8.86L1.53 -8.46L1.71 -8.04L1.86 -7.62L1.96 -7.21L2.02 -6.81L2.04 -6.42L2.04 -4.62L1.17 -5.12L1.17 -6.92L1.16 -7.17L1.11 -7.44L1.05 -7.7L0.95 -7.97L0.84 -8.24L0.7 -8.5L0.54 -8.75L0.37 -8.99L0.18 -9.21L-0.02 -9.4L-0.22 -9.56L-0.43 -9.7L-0.64 -9.8L-0.85 -9.88L-1.05 -9.91L-1.23 -9.91L-1.41 -9.88L-1.57 -9.81L-1.7 -9.71L-1.82 -9.58L-1.91 -9.41L-1.98 -9.22L-2.02 -9.01L-2.04 -8.77L-2.04 -6.97Z"
        fill={`url(#${id}-hatch)`}
      />
      <path
        d="M-2.91 -7.48L-2.91 -9.28L-2.89 -9.64L-2.83 -9.97L-2.72 -10.27L-2.58 -10.52L-2.4 -10.73L-2.18 -10.88L-1.94 -10.99L-1.67 -11.04L-1.38 -11.04L-1.07 -10.98L-0.76 -10.87L-0.43 -10.71L-0.11 -10.5L0.21 -10.24L0.51 -9.95L0.81 -9.61L1.07 -9.25L1.32 -8.86L1.53 -8.46L1.71 -8.04L1.86 -7.62L1.96 -7.21L2.02 -6.81L2.04 -6.42L2.04 -4.62L1.17 -5.12L1.17 -6.92L1.16 -7.17L1.11 -7.44L1.05 -7.7L0.95 -7.97L0.84 -8.24L0.7 -8.5L0.54 -8.75L0.37 -8.99L0.18 -9.21L-0.02 -9.4L-0.22 -9.56L-0.43 -9.7L-0.64 -9.8L-0.85 -9.88L-1.05 -9.91L-1.23 -9.91L-1.41 -9.88L-1.57 -9.81L-1.7 -9.71L-1.82 -9.58L-1.91 -9.41L-1.98 -9.22L-2.02 -9.01L-2.04 -8.77L-2.04 -6.97Z"
        strokeWidth={lineWidth * 1.5}
      />
    </g>
  </svg>
)

// Top-of-page banner, built like the Devcon VIII banner it replaces in that slot
export const FutureproofBanner = async ({
  eventCategory = "Homepage",
}: {
  eventCategory?: string
}) => {
  const t = await getTranslations("page-index")

  return (
    <LinkBox asChild>
      <Alert
        variant="banner"
        // The icons are decoration: pointer-events-none keeps them from catching clicks meant for the
        // link overlay once their hover nudge lifts them above it
        className="gap-x-3 py-3 max-sm:px-4 md:gap-x-4 [&_svg]:pointer-events-none hover:[&_svg.lucide-arrow-down]:translate-y-0.5"
      >
        <PadlockIllustration
          id="futureproof-banner-lock"
          className="h-9 w-7 shrink-0 text-white"
          surfaceClassName="fill-primary-action"
          accentClassName="fill-white stroke-white"
        />
        <LinkOverlay
          href="#futureproof"
          hideArrow
          className="text-start text-sm font-bold no-underline md:text-md"
          customEventOptions={{
            eventCategory,
            eventAction: "banner_click",
            eventName: "futureproof/scroll",
          }}
        >
          {t("page-index-futureproof-pill")}
        </LinkOverlay>
        <ArrowDown
          aria-hidden="true"
          className="size-4 shrink-0 motion-safe:transition-transform"
        />
      </Alert>
    </LinkBox>
  )
}

type FutureproofSectionProps = {
  className?: string
  eventCategory?: string
}

const FutureproofSection = async ({
  className,
  eventCategory = "Homepage",
}: FutureproofSectionProps) => {
  const t = await getTranslations("page-index")
  const tCommon = await getTranslations("common")

  const facts = [
    {
      label: t("page-index-futureproof-today-label"),
      value: t("page-index-futureproof-today-value"),
      description: t("page-index-futureproof-today-description"),
    },
    {
      label: t("page-index-futureproof-target-label"),
      value: t("page-index-futureproof-target-value"),
      description: t("page-index-futureproof-target-description"),
    },
    {
      label: t("page-index-futureproof-track-record-label"),
      value: t("page-index-futureproof-track-record-value"),
      description: t("page-index-futureproof-track-record-description"),
    },
  ]

  const secondaryCtas = [
    {
      href: "/security/",
      label: t("page-index-futureproof-cta-security"),
      eventName: "security",
    },
    {
      href: "/roadmap/security/quantum-resistance/",
      label: tCommon("quantum-resistance"),
      eventName: "quantum_resistance",
    },
  ]

  return (
    <Section
      id="futureproof"
      className={cn("mx-auto max-w-7xl", className, "max-md:pt-2")}
    >
      {/* Same card style as the homepage's "Direct ownership" feature card */}
      <div className="flex flex-col gap-6 rounded-3xl bg-gradient-to-b from-purple-700 to-purple-500 p-8 text-white shadow-xl md:gap-8 md:p-12">
        <div className="flex items-center justify-between gap-12">
          <div className="flex flex-col gap-3">
            <SectionHeader className="my-0 text-4xl leading-tight text-white lg:text-5xl">
              {t("page-index-futureproof-title")}
            </SectionHeader>
            <p className="max-w-3xl text-lg text-white/90">
              {t("page-index-futureproof-description")}
            </p>
          </div>
          <PadlockIllustration
            id="futureproof-section-lock"
            className="hidden w-32 shrink-0 text-white lg:block xl:w-40"
            surfaceClassName="fill-purple-700"
            accentClassName="fill-white stroke-white"
            lineWidth={0.75}
          />
        </div>

        <dl className="grid gap-x-8 border-t border-white/40 md:grid-cols-3">
          {facts.map(({ label, value, description }) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-x-4 border-b border-white/20 py-3 last:border-b-0 md:flex-col md:items-start md:justify-start md:gap-1 md:border-b-0 md:pt-4 md:pb-0"
            >
              <dt className="text-sm font-semibold tracking-wider text-white/70 uppercase">
                {label}
              </dt>
              <dd className="text-xl font-black md:text-2xl lg:text-3xl">
                {value}
              </dd>
              <dd className="hidden max-w-[34ch] text-sm text-white/80 md:block">
                {description}
              </dd>
            </div>
          ))}
        </dl>

        <p className="rounded-base bg-white/15 p-4 text-white/90">
          <strong className="text-white">
            {t("page-index-futureproof-holder-title")}
          </strong>{" "}
          {t("page-index-futureproof-scam-warning")}
        </p>

        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <ButtonLink
            href={PQ_SITE_URL}
            variant="outline"
            className="col-span-2 border-white bg-white text-purple-700 active:text-purple-700 hover-link:bg-white/90 hover-link:!text-purple-700"
            customEventOptions={{
              eventCategory,
              eventAction: "section_click",
              eventName: "futureproof/pq_site",
            }}
          >
            {t("page-index-futureproof-cta-primary")}
          </ButtonLink>
          {secondaryCtas.map(({ href, label, eventName }) => (
            <ButtonLink
              key={href}
              href={href}
              variant="outline"
              className="border-white px-3 text-center text-white active:text-white sm:px-6 hover-link:!text-white/80"
              customEventOptions={{
                eventCategory,
                eventAction: "section_click",
                eventName: `futureproof/${eventName}`,
              }}
            >
              {label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </Section>
  )
}

export default FutureproofSection
