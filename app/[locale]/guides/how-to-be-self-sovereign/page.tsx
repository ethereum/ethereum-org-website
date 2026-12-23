import {
  AppWindow,
  ArrowLeftRight,
  AtSign,
  Building2,
  CircleCheck,
  CircleDollarSign,
  Coins,
  Eye,
  FileText,
  FlaskConical,
  HardDrive,
  History,
  KeyRound,
  type LucideIcon,
  Radio,
  ScanEye,
  Send,
  Wallet,
} from "lucide-react"
import type { StaticImageData } from "next/image"
import type { ReactNode } from "react"

import type { Lang, PageParams } from "@/lib/types"

import BigNumber from "@/components/BigNumber"
import ContentFeedback from "@/components/ContentFeedback"
import FileContributors from "@/components/FileContributors"
import { Image } from "@/components/Image"
import MainArticle from "@/components/MainArticle"
import { ButtonLink } from "@/components/ui/buttons/Button"
import InlineLink, { BaseLink, LinkWithArrow } from "@/components/ui/Link"
import { Section } from "@/components/ui/section"
import { Tag } from "@/components/ui/tag"

import { cn } from "@/lib/utils/cn"
import { getAppPageContributorInfo } from "@/lib/utils/contributors"
import { getMetadata } from "@/lib/utils/metadata"

import CollapsibleList from "./_components/CollapsibleList"
import CommandBlock from "./_components/CommandBlock"
import Disclosure from "./_components/Disclosure"
import { DoneCard } from "./_components/DoneToggle"
import KitDiagram from "./_components/KitDiagram"
import LevelProgress from "./_components/LevelProgress"
import PartList, { type PartRowItem } from "./_components/PartList"
import {
  allParts,
  exitDrill,
  exitDrillLevel,
  leaks,
  type LevelInfo,
  levels,
  limits,
  openQuestions,
  type Part,
  quickStart,
  requirements,
  stages,
} from "./_components/parts"
import { partSections } from "./_components/PartSections"

import campfireImg from "@/public/images/community-campfire-people-robot-cut-out.png"
import heroImg from "@/public/images/heroes/garden.jpg"
import nodeImg from "@/public/images/infrastructure_transparent.png"
import hideImg from "@/public/images/privacy-curtains-woman-cat-computer.png"
import watchImg from "@/public/images/security/friends-inspecting-coin-baited-hook.png"
import keysImg from "@/public/images/security/person-plugging-security-key-into-laptop-with-dog.png"
import drillImg from "@/public/images/security/team-guarding-eth-diamond-with-key-and-magnifier.png"

const GIST_URL =
  "https://gist.github.com/austintgriffith/6c1d5db4126d1b3a3d152a95275ccf06"
const CROPS_URL =
  "https://github.com/austintgriffith/crops-lab/blob/main/docs/FINDINGS.md"

const wrap = "mx-auto w-full max-w-7xl px-page"

const illustration: Record<string, StaticImageData> = {
  look: watchImg,
  "your-node": nodeImg,
  "your-wallet": keysImg,
  hide: hideImg,
  "exit-drill": drillImg,
}

const levelTint: Record<string, string> = {
  "your-node": "bg-blue-100 dark:bg-blue-900/40",
  "your-wallet": "bg-orange-100 dark:bg-orange-900/40",
  hide: "bg-teal-100 dark:bg-teal-900/40",
  "exit-drill": "bg-pink-50 dark:bg-pink-900/40",
}

const leakIcons: LucideIcon[] = [
  Wallet,
  Coins,
  CircleDollarSign,
  History,
  FlaskConical,
  Send,
  AtSign,
  FileText,
  ArrowLeftRight,
  AppWindow,
]

const limitIcons: LucideIcon[] = [Building2, Radio, Eye, KeyRound, HardDrive]

const drillId = (title: string) => `drill-${title.toLowerCase()}`

const partNumber = (id: string) => allParts.findIndex((p) => p.id === id) + 1
const levelNumber = (id: string) => levels.findIndex((l) => l.id === id) + 1

const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1)

const toRow = (part: Part): PartRowItem => ({
  id: part.id,
  number: partNumber(part.id),
  title: part.title,
  does: part.does,
  needsNode: part.needsNode,
  summary: (
    <dl
      key={`${part.id}-summary`}
      className="ms-0 mb-0 grid gap-x-6 gap-y-2 sm:grid-cols-[6rem_1fr]"
    >
      <dt className="font-bold">Replaces</dt>
      <dd className="m-0">{part.replaces}</dd>
      <dt className="font-bold">Uses</dt>
      <dd className="m-0 flex flex-wrap items-center gap-x-4 gap-y-1">
        {part.uses.map((tool) => (
          <span key={tool.name} className="inline-flex items-center gap-2">
            <InlineLink href={tool.href}>{tool.name}</InlineLink>
            {tool.unaudited && <UnauditedTag />}
          </span>
        ))}
      </dd>
    </dl>
  ),
  sections: partSections(part),
})

const UnauditedTag = () => (
  <Tag size="small" variant="subtle" status="tag-yellow">
    Not audited
  </Tag>
)

const Effort = ({ text }: { text: string }) => {
  const [grade, ...rest] = text.split(": ")
  return (
    <span>
      <strong>{grade}</strong>
      {rest.length > 0 && (
        <span className="text-body-medium"> · {rest.join(": ")}</span>
      )}
    </span>
  )
}

const LevelSummary = ({ level, ids }: { level: LevelInfo; ids: string[] }) => (
  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl bg-background-highlight px-5 py-4 text-sm">
    <Effort text={level.effort} />
    <span className="flex items-center gap-2 font-bold text-primary">
      <CircleCheck className="size-4 shrink-0" aria-hidden />
      {level.gain}
    </span>
    <LevelProgress ids={ids} />
  </div>
)

const TimelineStep = ({
  marker,
  isLast,
  children,
}: {
  marker: ReactNode
  isLast?: boolean
  children: ReactNode
}) => (
  <li className="relative m-0 grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 md:gap-x-8">
    <div className="relative flex justify-center">
      <span className="z-10 grid size-11 place-items-center rounded-full border-2 border-primary bg-background text-lg font-bold text-primary">
        {marker}
      </span>
      {!isLast && (
        <span
          aria-hidden
          className="absolute top-11 bottom-0 w-0.5 bg-primary-low-contrast"
        />
      )}
    </div>
    <div className={cn("min-w-0", !isLast && "pb-space-3x")}>{children}</div>
  </li>
)

const StepHeader = ({
  id,
  eyebrow,
  title,
  lead,
  intro,
}: {
  id: string
  eyebrow: string
  title: string
  lead?: string
  intro: ReactNode
}) => (
  <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_15rem]">
    <div className="flow">
      <p className="font-bold text-primary">{eyebrow}</p>
      <h2 className="mt-1!">{title}</h2>
      {lead && <p className="text-xl">{lead}</p>}
      <p className="text-body-medium">{intro}</p>
    </div>
    {illustration[id] && (
      <Image
        src={illustration[id]}
        alt=""
        sizes="240px"
        className="hidden h-auto w-full lg:block"
      />
    )}
  </div>
)

export default async function Page(props: { params: Promise<PageParams> }) {
  const { locale } = await props.params

  const { contributors, lastEditLocaleTimestamp } =
    await getAppPageContributorInfo(
      "guides/how-to-be-self-sovereign",
      locale as Lang
    )

  return (
    <div>
      <div className="relative h-56 w-full overflow-hidden md:h-80 lg:h-112">
        <Image
          src={heroImg}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_72%]"
        />
      </div>
      <header className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-page py-space-2x text-center">
        <h1>How to be self-sovereign on Ethereum</h1>
        <p className="text-lg text-body-medium md:text-xl">
          Run your wallet so it keeps working when every company&apos;s server
          is down, blocked or lying, and nobody sees what you look at or send.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <ButtonLink href="#what-your-wallet-tells" size="lg">
            Get started
          </ButtonLink>
          <ButtonLink href="#quick-start" size="lg" variant="outline">
            Set it all up
          </ButtonLink>
        </div>
      </header>

      <main className="border-t">
        <MainArticle>
          <Section
            id="what-your-wallet-tells"
            className={cn(wrap, "py-space-3x")}
          >
            <div className="flow mx-auto max-w-3xl text-center">
              <h2>What your wallet tells other people</h2>
              <p className="text-lg text-body-medium">
                Holding your own keys doesn&apos;t make you independent. Your
                wallet looks like it talks straight to Ethereum, but to show a
                balance, a price or your history, and to send anything, it asks
                servers run by companies.
              </p>
              <p className="text-lg text-body-medium">
                Each one learns your address, usually your IP, and often what
                you&apos;re about to do. Any of them can go down, refuse you, or
                show you something that isn&apos;t true.
              </p>
            </div>

            <div className="my-space-3x grid gap-y-10 sm:grid-cols-3 sm:divide-x [&_[data-label=big-number]>div:last-child]:mx-auto [&_[data-label=big-number]>div:last-child]:max-w-60 [&>*]:w-full">
              <BigNumber
                value="4,000+"
                sourceName="Mountain Man Kit testing"
                sourceUrl={GIST_URL}
              >
                calls to one node company from one idle wallet in 67 minutes
              </BigNumber>
              <BigNumber
                value="49"
                sourceName="crops-lab"
                sourceUrl={CROPS_URL}
              >
                servers reached by one ETH send from a popular browser wallet
              </BigNumber>
              <BigNumber
                value="23"
                sourceName="crops-lab"
                sourceUrl={CROPS_URL}
              >
                companies reached by supplying ETH to a lending app
              </BigNumber>
            </div>

            <CollapsibleList
              total={leaks.length}
              header={
                <div
                  aria-hidden
                  className="hidden grid-cols-[16rem_minmax(0,1fr)_16rem] gap-6 bg-background-highlight px-6 py-3 text-sm font-bold text-body-medium md:grid"
                >
                  <span>The wallet needs</span>
                  <span>Who answers, and what leaks to them</span>
                  <span>Replace it with</span>
                </div>
              }
            >
              {leaks.map((row, i) => {
                const Icon = leakIcons[i] ?? Wallet
                const part = allParts.find((p) => p.id === row.fix)
                return (
                  <li
                    key={row.need}
                    className="m-0 grid gap-x-6 gap-y-2 px-6 py-4 md:grid-cols-[16rem_minmax(0,1fr)_16rem] md:items-center"
                  >
                    <span className="flex items-center gap-3 font-bold">
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-low-contrast text-primary">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      {row.need}
                    </span>
                    <span className="text-body-medium">
                      {capitalize(row.who)} learns {row.learns}.
                    </span>
                    <LinkWithArrow href={`#${row.fix}`}>
                      {part?.title}
                    </LinkWithArrow>
                  </li>
                )
              })}
            </CollapsibleList>
          </Section>

          <div className="w-full bg-radial-primary">
            <Section id="the-setup" className={cn(wrap, "py-space-3x")}>
              <div className="flow mx-auto max-w-3xl text-center">
                <h2>What a fully self-sovereign setup looks like</h2>
                <p className="text-lg text-body-medium">
                  Your wallet runs on your own computer and asks only your own
                  node, with a watcher checking that nothing else leaves. Every
                  level below gets you closer to this. Every part is open
                  source: use it, fork it, or swap any part for another.
                </p>
              </div>
              <div className="mx-auto mt-space-2x max-w-5xl">
                <KitDiagram />
              </div>
            </Section>
          </div>

          <Section id="start-small" className={cn(wrap, "py-space-3x")}>
            <div className="flow mx-auto max-w-3xl text-center">
              <h2>How far do you want to go?</h2>
              <p className="text-lg text-body-medium">
                You don&apos;t need all of this. Each level takes one more
                company or stranger out of the picture, and you can stop at any
                level and still be better off than you are today.
              </p>
            </div>
            <ol className="ms-0 mt-space-2x mb-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {levels.map((level, i) => (
                <li key={level.id} className="m-0 flex">
                  <BaseLink
                    href={`#${level.id}`}
                    className="group flex w-full flex-col overflow-hidden rounded-2xl border bg-background text-body no-underline hover:border-primary hover:text-body"
                  >
                    <span
                      className={cn(
                        "relative block h-32",
                        levelTint[level.id] ?? "bg-background-highlight"
                      )}
                    >
                      <Image
                        src={illustration[level.id]}
                        alt=""
                        fill
                        sizes="240px"
                        className="object-contain px-6 py-5"
                      />
                    </span>
                    <span className="flex flex-1 flex-col gap-2 p-5">
                      <span className="text-sm text-body-medium">
                        Level {i + 1}
                      </span>
                      <span className="text-lg leading-snug font-black group-hover:text-primary">
                        {level.title}
                      </span>
                      <span className="text-sm text-body-medium">
                        {level.why}
                      </span>
                      <span className="mt-auto flex flex-col gap-1 pt-3 text-sm">
                        <span className="flex items-center gap-2 font-bold text-primary">
                          <CircleCheck
                            className="size-4 shrink-0"
                            aria-hidden
                          />
                          {level.gain}
                        </span>
                        <span>
                          <span className="text-body-medium">Effort: </span>
                          <strong>{level.effort.split(": ")[0]}</strong>
                        </span>
                      </span>
                    </span>
                  </BaseLink>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="quick-start" className={cn(wrap, "py-space-2x")}>
            <div className="grid gap-10 rounded-4xl bg-background-highlight p-6 md:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:p-14">
              <div className="flow">
                <h2>The shortcut: three commands</h2>
                <p>
                  Comfortable in a terminal? These three commands set up levels
                  1 and 2 in one go, with the settings used to test them: your
                  own node, the wallet and its services on your computer, and
                  the leak watcher.
                </p>
                <p>
                  The wallet and the leak watcher haven&apos;t been audited, so
                  start with a small amount.
                </p>
                <p>
                  The commands don&apos;t do everything. Hiding where you are
                  (level 3) and the exit drill (level 4) are separate steps, and
                  the node takes a few days to sync before the wallet can use
                  it. Rather go one piece at a time? Start at{" "}
                  <InlineLink href="#your-node">level 1</InlineLink>.
                </p>
                <Disclosure
                  className="rounded-2xl border bg-background"
                  triggerClassName="px-5 py-4"
                  contentClassName="px-5 pb-5"
                  headingLevel="h3"
                  items={[
                    {
                      value: "hardware",
                      title: "Hardware requirements",
                      content: (
                        <>
                          <dl className="ms-0 mb-0 flex flex-col gap-3">
                            {requirements.map((row) => (
                              <div key={row.label}>
                                <dt className="font-bold">{row.label}</dt>
                                <dd className="m-0">{row.value}</dd>
                              </div>
                            ))}
                          </dl>
                          <p className="mt-4 mb-0 text-sm text-body-medium">
                            More on choosing hardware:{" "}
                            <InlineLink href="/run-a-node/">
                              run a node
                            </InlineLink>{" "}
                            and the{" "}
                            <InlineLink href="https://docs.rocketpool.net/guides/node/local/hardware">
                              Rocket Pool hardware guide
                            </InlineLink>
                            .
                          </p>
                        </>
                      ),
                    },
                  ]}
                />
              </div>
              <ol className="ms-0 mb-0 flex list-none flex-col gap-8 rounded-2xl bg-background p-6 md:p-8">
                {quickStart.map((item, i) => (
                  <li
                    key={item.title}
                    className="m-0 grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4"
                  >
                    <span
                      aria-hidden
                      className="grid size-9 place-items-center rounded-full border-2 border-primary font-bold text-primary"
                    >
                      {i + 1}
                    </span>
                    <div className="pt-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="m-0 text-h5">
                          <span className="sr-only">{i + 1}. </span>
                          {item.title}
                        </h3>
                        {item.unaudited && <UnauditedTag />}
                      </div>
                      <p className="mt-1 mb-0 text-body-medium">{item.where}</p>
                      <div className="mt-4">
                        <CommandBlock code={item.code} />
                      </div>
                      {item.after && <p className="mt-3 mb-0">{item.after}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Section>

          <div className={cn(wrap, "py-space-3x")}>
            <ol className="ms-0 mb-0 list-none p-0">
              {stages.map((stage) => {
                const ids = stage.parts.map((p) => p.id)
                const groups = stage.groups ?? [
                  { title: "", parts: stage.parts },
                ]
                return (
                  <TimelineStep
                    key={stage.id}
                    marker={
                      stage.level ? (
                        levelNumber(stage.id)
                      ) : (
                        <ScanEye className="size-5" aria-hidden />
                      )
                    }
                  >
                    <Section id={stage.id}>
                      <StepHeader
                        id={stage.id}
                        eyebrow={
                          stage.level
                            ? `Level ${levelNumber(stage.id)}`
                            : "Before you start (optional)"
                        }
                        title={stage.title}
                        lead={stage.level?.outcome}
                        intro={stage.intro}
                      />
                      {stage.level && (
                        <div className="mt-6">
                          <LevelSummary level={stage.level} ids={ids} />
                        </div>
                      )}
                      <div className="mt-8 flex flex-col gap-6">
                        {groups.map((group) => (
                          <div
                            key={group.title}
                            className="flex flex-col gap-3"
                          >
                            {group.title && (
                              <p className="m-0 font-bold text-body-medium">
                                {group.title}
                              </p>
                            )}
                            <PartList items={group.parts.map(toRow)} />
                          </div>
                        ))}
                      </div>
                    </Section>
                  </TimelineStep>
                )
              })}

              <TimelineStep marker={levelNumber("exit-drill")} isLast>
                <Section id="exit-drill">
                  <StepHeader
                    id="exit-drill"
                    eyebrow={`Level ${levelNumber("exit-drill")}`}
                    title={exitDrillLevel.title}
                    lead={exitDrillLevel.outcome}
                    intro={
                      <>
                        The final test. Block the wallet&apos;s own domains and
                        its node company. Then, with only your own machine and
                        node, do all five. Use a test account with a small
                        amount. Rotate and Recover need a{" "}
                        <InlineLink href="#account">smart account</InlineLink>.
                      </>
                    }
                  />
                  <ol className="ms-0 mt-8 mb-0 grid list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-5">
                    {exitDrill.map((step) => (
                      <li key={step.title} className="m-0">
                        <DoneCard id={drillId(step.title)} name={step.title}>
                          <span className="text-xl font-black">
                            {step.title}
                          </span>
                          <span className="text-body-medium">{step.text}</span>
                        </DoneCard>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 mb-0">
                    In the reference setup, reading and sending work from the
                    node alone today. Revoke can&apos;t pass yet, because the
                    wallet still asks Safe&apos;s servers for your approvals.
                    The full drill hasn&apos;t been run.{" "}
                    <InlineLink href="/guides/how-to-revoke-token-access/">
                      How to revoke approvals
                    </InlineLink>
                    .
                  </p>
                </Section>
              </TimelineStep>
            </ol>
          </div>

          <div className="w-full bg-background-highlight">
            <Section id="gaps" className={cn(wrap, "py-space-3x")}>
              <div className="flow mx-auto max-w-3xl text-center">
                <h2>What this setup can&apos;t do yet</h2>
                <p className="text-lg text-body-medium">
                  Even with every part running, a few things still go through
                  someone else or stay visible.
                </p>
              </div>
              <ul className="ms-0 mt-space-2x mb-0 flex list-none flex-wrap justify-center gap-4 p-0">
                {limits.map((limit, i) => {
                  const Icon = limitIcons[i] ?? Eye
                  return (
                    <li
                      key={limit.title}
                      className="m-0 flex w-full flex-col gap-3 rounded-2xl bg-background p-6 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)]"
                    >
                      <Icon className="size-7 text-primary" aria-hidden />
                      <span className="text-lg font-black">{limit.title}</span>
                      {limit.items ? (
                        <ul className="ms-0 mb-0 flex list-none flex-col gap-1.5 p-0 text-body-medium">
                          {limit.items.map((item) => (
                            <li key={item} className="m-0 flex gap-3">
                              <span
                                aria-hidden
                                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-body-medium">{limit.text}</span>
                      )}
                      {limit.coming && (
                        <p className="mt-auto mb-0 border-t pt-4 text-sm leading-relaxed">
                          <strong>What&apos;s coming: </strong>
                          <span className="text-body-medium">
                            {limit.coming}
                          </span>
                        </p>
                      )}
                    </li>
                  )
                })}
              </ul>
              <p className="mx-auto mt-space-2x mb-0 max-w-3xl text-center">
                See{" "}
                <InlineLink href="/privacy/ethereum/">
                  privacy on Ethereum
                </InlineLink>{" "}
                for what&apos;s being built.
              </p>
            </Section>
          </div>

          <Section id="open-questions" className={cn(wrap, "py-space-3x")}>
            <div className="grid items-center gap-10 md:grid-cols-2">
              <Image
                src={campfireImg}
                alt=""
                sizes="(min-width: 768px) 600px, 100vw"
                className="h-auto w-full"
              />
              <div className="flow">
                <h2>Still being decided</h2>
                <ul>
                  {openQuestions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          <div className={cn(wrap, "pb-page")}>
            <FileContributors
              contributors={contributors}
              lastEditLocaleTimestamp={lastEditLocaleTimestamp}
              variant="compact"
            />
            <ContentFeedback />
          </div>
        </MainArticle>
      </main>
    </div>
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await props.params
  return await getMetadata({
    locale,
    slug: ["guides", "how-to-be-self-sovereign"],
    title: "How to be self-sovereign on Ethereum",
    description:
      "Run your own node, wallet and services so your Ethereum wallet depends on nobody: every part, with commands, other options and AI prompts.",
  })
}
