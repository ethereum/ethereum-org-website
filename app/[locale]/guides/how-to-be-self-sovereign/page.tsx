import type { Lang, PageParams, ToCItem } from "@/lib/types"

import BigNumber from "@/components/BigNumber"
import PageHero from "@/components/Hero/PageHero"
import InlineLink, { BaseLink } from "@/components/ui/Link"
import { Section } from "@/components/ui/section"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tag } from "@/components/ui/tag"

import { cn } from "@/lib/utils/cn"
import { getAppPageContributorInfo } from "@/lib/utils/contributors"
import { getMetadata } from "@/lib/utils/metadata"

import CommandBlock from "./_components/CommandBlock"
import Disclosure from "./_components/Disclosure"
import KitDiagram from "./_components/KitDiagram"
import PartCard, { ReadyTag, StatusTag } from "./_components/PartCard"
import {
  allParts,
  exitDrill,
  leaks,
  levels,
  limits,
  openQuestions,
  quickStart,
  requirements,
  stages,
} from "./_components/parts"

import { ContentLayout } from "@/layouts/ContentLayout"
import heroImg from "@/public/images/run-a-node/ethereum-inside.png"

const GIST_URL =
  "https://gist.github.com/austintgriffith/6c1d5db4126d1b3a3d152a95275ccf06"
const CROPS_URL =
  "https://github.com/austintgriffith/crops-lab/blob/main/docs/FINDINGS.md"

const partNumber = (id: string) => allParts.findIndex((p) => p.id === id) + 1
const levelNumber = (id: string) => levels.findIndex((l) => l.id === id) + 1

export default async function Page(props: { params: Promise<PageParams> }) {
  const { locale } = await props.params

  const { contributors, lastEditLocaleTimestamp } =
    await getAppPageContributorInfo(
      "guides/how-to-be-self-sovereign",
      locale as Lang
    )

  const tocItems: ToCItem[] = [
    {
      title: "What your wallet tells other people",
      url: "#what-your-wallet-tells",
    },
    { title: "What a full setup looks like", url: "#the-setup" },
    { title: "How far to go", url: "#start-small" },
    { title: "The shortcut: three commands", url: "#quick-start" },
    ...stages.map((stage) => ({
      title: stage.title,
      url: `#${stage.id}`,
    })),
    { title: "Prove it: the exit drill", url: "#exit-drill" },
    { title: "What this setup can't do yet", url: "#gaps" },
    { title: "Still being decided", url: "#open-questions" },
  ]

  return (
    <ContentLayout
      tocItems={tocItems}
      contributors={contributors}
      lastEditLocaleTimestamp={lastEditLocaleTimestamp}
      heroSection={
        <PageHero
          breadcrumbs={{ slug: "guides/how-to-be-self-sovereign" }}
          heroImg={heroImg}
          title="How to be self-sovereign on Ethereum"
          description="Run your wallet so it keeps working when every company's server is down, blocked or lying, and nobody sees what you look at or send."
          buttons={[
            { content: "Set it all up", href: "#quick-start", size: "lg" },
            {
              content: "See every part",
              href: "#look",
              size: "lg",
              variant: "outline",
              isSecondary: true,
            },
          ]}
        />
      }
    >
      <Section id="what-your-wallet-tells" className="flow">
        <h2>What your wallet tells other people</h2>
        <p>
          Holding your own keys doesn&apos;t make you independent. Your wallet
          looks like it talks straight to Ethereum, but to show a balance, a
          price or your history, and to send anything, it asks servers run by
          companies. Each one learns your address, usually your IP, and often
          what you&apos;re about to do. Any of them can go down, refuse you, or
          show you something that isn&apos;t true.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <BigNumber
            value="4,000+"
            sourceName="Mountain Man Kit testing"
            sourceUrl={GIST_URL}
          >
            calls to one node company from one idle wallet in 67 minutes
          </BigNumber>
          <BigNumber value="49" sourceName="crops-lab" sourceUrl={CROPS_URL}>
            servers reached by one ETH send from a popular browser wallet
          </BigNumber>
          <BigNumber value="23" sourceName="crops-lab" sourceUrl={CROPS_URL}>
            companies reached by supplying ETH to a lending app
          </BigNumber>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>The wallet needs</TableHead>
              <TableHead>Who usually answers</TableHead>
              <TableHead>What leaks to them</TableHead>
              <TableHead>Replace it with</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leaks.map((row) => {
              const part = allParts.find((p) => p.id === row.fix)
              return (
                <TableRow key={row.need}>
                  <TableCell>{row.need}</TableCell>
                  <TableCell>{row.who}</TableCell>
                  <TableCell>{row.learns}</TableCell>
                  <TableCell>
                    <InlineLink href={`#${row.fix}`}>{part?.title}</InlineLink>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </Section>

      <Section id="the-setup" className="flow">
        <h2>What a fully self-sovereign setup looks like</h2>
        <p>
          Your wallet runs on your own computer and asks only your own node,
          with a watcher checking that nothing else leaves. Every level below
          gets you closer to this. Every part is open source: use it, fork it,
          or swap any part for another.
        </p>
        <KitDiagram />
        <dl className="ms-0 mb-0 grid gap-x-4 gap-y-2 text-sm text-body-medium sm:grid-cols-[auto_1fr] sm:items-center">
          <dt>
            <StatusTag status="seen" />
          </dt>
          <dd className="m-0">
            Checked with the leak watcher running, so what it sends is known.
          </dd>
          <dt>
            <StatusTag status="built" />
          </dt>
          <dd className="m-0">
            Works, but nobody has checked yet what it sends.
          </dd>
          <dt>
            <Tag size="small" variant="subtle" status="tag-yellow">
              Not audited
            </Tag>
          </dt>
          <dd className="m-0">
            New code with no independent security review. Try it with small
            amounts.
          </dd>
        </dl>
      </Section>

      <Section id="start-small" className="flow">
        <h2>How far do you want to go?</h2>
        <p>
          You don&apos;t need all of this. Each level takes one more company or
          stranger out of the picture, and you can stop at any level and still
          be better off than you are today. Level 1 protects your money; privacy
          starts at level 2. The bar counts how many of the {leaks.length} leaks
          in the{" "}
          <InlineLink href="#what-your-wallet-tells">table above</InlineLink>{" "}
          are left.
        </p>
        <ol className="ms-0 mb-0 list-none divide-y rounded-2xl border p-0">
          {levels.map((level, i) => (
            <li
              key={level.title}
              className="m-0 grid gap-x-4 gap-y-2 p-5 sm:grid-cols-[4.5rem_1fr_auto] sm:items-start"
            >
              <span className="text-body-medium">Level {i + 1}</span>
              <div>
                <BaseLink
                  href={`#${level.id}`}
                  className="text-lg font-bold text-body no-underline hover:text-primary hover:underline lg:text-xl"
                >
                  {level.title}
                </BaseLink>
                <p className="m-0 mt-1 text-body-medium">{level.outcome}</p>
                <div className="mt-3 flex flex-col gap-1 text-sm">
                  <span className="flex items-center gap-2">
                    <span aria-hidden className="flex gap-0.5">
                      {leaks.map((_, n) => (
                        <span
                          key={n}
                          className={cn(
                            "h-2 w-2.5 rounded-xs",
                            n < level.leaks
                              ? "bg-warning"
                              : "bg-background-highlight outline outline-border"
                          )}
                        />
                      ))}
                    </span>
                    {level.leaks} of {leaks.length} still leak
                  </span>
                  <span className="text-body-medium">{level.effort}</span>
                </div>
              </div>
              <span className="sm:pt-0.5">
                <ReadyTag readiness={level.readiness} />
              </span>
            </li>
          ))}
        </ol>
        <p>
          <strong>Your first weekend:</strong> run the{" "}
          <InlineLink href="#leak-watcher">leak watcher</InlineLink> beside your
          normal wallet and read the list. Start a{" "}
          <InlineLink href="#node">node</InlineLink> syncing. Run the{" "}
          <InlineLink href="#local-wallet">wallet locally</InlineLink> against
          it. Turn on{" "}
          <InlineLink href="#no-external-traffic">
            No external traffic
          </InlineLink>{" "}
          and see what breaks.
        </p>
      </Section>

      <Section id="quick-start" className="flow">
        <h2>The shortcut: three commands</h2>
        <p>
          Comfortable in a terminal? These three commands install the same tools
          the levels walk through, with the settings used to test them: your own
          node (level 2), the wallet and its services on your computer (level
          3), and the leak watcher.
        </p>
        <p>
          Securing your keys (level 1), hiding where you are (level 4) and the
          exit drill (level 5) are steps of their own. Expect the node to take a
          few days to sync before the wallet can use it. Rather go one piece at
          a time? Start at <InlineLink href="#your-node">level 1</InlineLink>.
        </p>
        <Disclosure
          className="rounded-2xl border"
          triggerClassName="px-6 py-4"
          contentClassName="px-6 pb-6"
          headingLevel="h3"
          items={[
            {
              value: "hardware",
              title: "Hardware requirements",
              content: (
                <>
                  <dl className="ms-0 mb-0 grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
                    {requirements.map((row) => (
                      <div key={row.label} className="contents">
                        <dt className="font-bold">{row.label}</dt>
                        <dd className="ms-0 mb-2 sm:mb-0">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 mb-0 text-sm text-body-medium">
                    More on choosing hardware:{" "}
                    <InlineLink href="/run-a-node/">run a node</InlineLink> and
                    the{" "}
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
        <ol className="ms-0 mb-0 flex list-none flex-col gap-10 p-0">
          {quickStart.map((item, i) => (
            <li
              key={item.title}
              className="mb-0 grid grid-cols-[2.5rem_1fr] gap-x-4"
            >
              <span
                aria-hidden
                className="grid size-10 place-items-center rounded-full border-2 border-primary text-lg font-bold text-primary"
              >
                {i + 1}
              </span>
              <div className="min-w-0 pt-1.5">
                <h3 className="m-0 text-h5">
                  <span className="sr-only">{i + 1}. </span>
                  {item.title}
                </h3>
                <p className="mt-1 mb-0 text-body-medium">{item.where}</p>
                <div className="mt-4">
                  <CommandBlock code={item.code} />
                </div>
                {item.after && <p className="mt-3 mb-0">{item.after}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {stages.map((stage) => (
        <Section key={stage.id} id={stage.id} className="flow">
          <p className="m-0 font-bold text-primary">
            {stage.level
              ? `Level ${levelNumber(stage.id)}`
              : "Before you start (optional)"}
          </p>
          <h2 className="mt-1!">{stage.title}</h2>
          <p>{stage.intro}</p>
          {(stage.groups ?? [{ title: "", parts: stage.parts }]).map(
            (group) => (
              <div key={group.title} className="space-y-6">
                {group.title && (
                  <p className="m-0 font-bold text-body-medium">
                    {group.title}
                  </p>
                )}
                {group.parts.map((part) => (
                  <PartCard
                    key={part.id}
                    part={part}
                    number={partNumber(part.id)}
                  />
                ))}
              </div>
            )
          )}
        </Section>
      ))}

      <Section id="exit-drill" className="flow">
        <p className="m-0 font-bold text-primary">
          Level {levelNumber("exit-drill")}
        </p>
        <h2 className="mt-1!">Prove it: the exit drill</h2>
        <p>
          The final test. Block the wallet&apos;s own domains and its node
          company. Then, with only your own machine and node, do all five. Use a
          test account with a small amount.
        </p>
        <ol className="ms-0 mb-0 grid list-none gap-3 p-0 sm:grid-cols-5">
          {exitDrill.map((item, i) => (
            <li key={item.title} className="m-0 rounded-2xl border p-4">
              <p className="m-0 font-bold">
                {i + 1}. {item.title}
              </p>
              <p className="m-0 mt-1 text-sm text-body-medium">{item.text}</p>
            </li>
          ))}
        </ol>
        <p>
          Pass all five and nobody stands between you and your funds. In the
          reference setup, reading and sending work from the node alone today;
          the full drill hasn&apos;t been run.{" "}
          <InlineLink href="/guides/how-to-revoke-token-access/">
            How to revoke approvals
          </InlineLink>
          .
        </p>
      </Section>

      <Section id="gaps" className="flow">
        <h2>What this setup can&apos;t do yet</h2>
        <p>
          Even with every part running, a few things still go through someone
          else or stay visible.
        </p>
        <ul className="ms-0 mb-0 list-none divide-y rounded-2xl border p-0">
          {limits.map((limit) => (
            <li key={limit.title} className="m-0 px-6 py-4">
              <p className="m-0 font-bold">{limit.title}</p>
              <p className="m-0 mt-1 text-body-medium">{limit.text}</p>
            </li>
          ))}
        </ul>
        <p>
          See{" "}
          <InlineLink href="/privacy/ethereum/">privacy on Ethereum</InlineLink>{" "}
          for what&apos;s being built, and{" "}
          <InlineLink href="/roadmap/statelessness/">statelessness</InlineLink>{" "}
          for smaller nodes.
        </p>
      </Section>

      <Section id="open-questions" className="flow">
        <h2>Still being decided</h2>
        <ul>
          {openQuestions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <p className="text-body-medium">
          Based on the <InlineLink href={GIST_URL}>Mountain Man Kit</InlineLink>{" "}
          by Austin Griffith (December 2026). All of its code is public.
        </p>
      </Section>
    </ContentLayout>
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
