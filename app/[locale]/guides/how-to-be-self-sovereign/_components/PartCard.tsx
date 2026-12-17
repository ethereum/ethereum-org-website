import { Info } from "lucide-react"
import type { ReactNode } from "react"

import InlineLink from "@/components/ui/Link"
import { Tag } from "@/components/ui/tag"

import CommandBlock from "./CommandBlock"
import Disclosure, { type DisclosureItem } from "./Disclosure"
import type { Part, Status } from "./parts"
import PromptBlock from "./PromptBlock"

const statusLabel: Record<Status, string> = {
  seen: "Leak-tested",
  built: "Not leak-tested yet",
  partly: "Partly leak-tested",
  plan: "Planned",
}

// Tags render as spans so they stay valid inside links and buttons.
export type Readiness = "ready" | "mostly" | "partly" | "not-yet"

export const ReadyTag = ({ readiness }: { readiness: Readiness }) => (
  <Tag
    size="small"
    variant="subtle"
    status={
      readiness === "ready" || readiness === "mostly"
        ? "tag-green"
        : readiness === "partly"
          ? "tag-yellow"
          : "normal"
    }
    asChild
  >
    <span>
      {readiness === "ready"
        ? "Ready today"
        : readiness === "mostly"
          ? "Mostly ready"
          : readiness === "partly"
            ? "Partly ready"
            : "Not ready yet"}
    </span>
  </Tag>
)

export const StatusTag = ({ status }: { status: Status }) => (
  <Tag
    size="small"
    variant="subtle"
    status={
      status === "seen"
        ? "tag-green"
        : status === "plan"
          ? "normal"
          : "tag-yellow"
    }
    asChild
  >
    <span>{statusLabel[status]}</span>
  </Tag>
)

export const NodeTag = ({ needsNode }: { needsNode: boolean }) => (
  <Tag size="small" variant="outline" status="normal" asChild>
    <span>{needsNode ? "Node required" : "No node required"}</span>
  </Tag>
)

export const partSections = (part: Part): DisclosureItem[] => [
  {
    value: "setup",
    title: "Set it up",
    content: (
      <div className="flex flex-col gap-6">
        <div className="flow">
          {part.setup.map((item, i) =>
            typeof item === "string" ? (
              <p key={i}>{item}</p>
            ) : (
              <div key={i}>{item}</div>
            )
          )}
        </div>
        {part.commands && (
          <ol className="ms-0 mb-0 flex list-none flex-col gap-5 p-0">
            {part.commands.map((command, i, all) => (
              <li key={command.code} className="m-0 flex flex-col gap-2">
                {command.label && (
                  <span className="flex items-center gap-2 text-sm font-bold">
                    {all.length > 1 && (
                      <span
                        aria-hidden
                        className="grid size-5 place-items-center rounded-full bg-primary-low-contrast text-xs text-primary"
                      >
                        {i + 1}
                      </span>
                    )}
                    {command.label}
                  </span>
                )}
                <CommandBlock code={command.code} />
              </li>
            ))}
          </ol>
        )}
        {part.needs && (
          <div className="flex gap-3 rounded-xl bg-background-highlight p-4 text-sm leading-relaxed">
            <Info
              className="mt-0.5 size-4 shrink-0 text-body-medium"
              aria-hidden
            />
            <p className="mb-0">
              <strong>Needs: </strong>
              {part.needs}
            </p>
          </div>
        )}
        {part.prompt && (
          <div className="flex flex-col gap-4 border-t pt-6">
            <h4 className="m-0 text-base font-bold">Or have AI build it</h4>
            <PromptBlock prompt={part.prompt} />
            {part.promptNote && (
              <p className="mb-0 text-sm leading-relaxed text-body-medium">
                {part.promptNote}
              </p>
            )}
          </div>
        )}
      </div>
    ),
  },
  {
    value: "options",
    title: "Other options",
    content: (
      <div className="flex flex-col gap-5">
        <ul className="ms-0 mb-0 list-none divide-y rounded-xl border p-0">
          {part.options.map((option) => (
            <li
              key={option.name}
              className="m-0 grid gap-x-6 gap-y-1 px-5 py-3.5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-baseline"
            >
              {option.href ? (
                <InlineLink href={option.href} className="w-fit font-bold">
                  {option.name}
                </InlineLink>
              ) : (
                <strong>{option.name}</strong>
              )}
              {option.note && (
                <span className="text-sm leading-relaxed text-body-medium">
                  {option.note}
                </span>
              )}
            </li>
          ))}
        </ul>
        {part.optionsNote && (
          <p className="mb-0 text-sm leading-relaxed text-body-medium">
            {part.optionsNote}
          </p>
        )}
      </div>
    ),
  },
  {
    value: "learned",
    title: "What we learned",
    content: (
      <ul className="ms-0 mb-0 flex list-none flex-col gap-4 p-0">
        {part.learned.map((item, i) => (
          <li key={i} className="m-0 flex gap-4 leading-relaxed">
            <span
              aria-hidden
              className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ),
  },
]

const PartCard = ({
  part,
  number,
  action,
}: {
  part: Part
  number: number
  action?: ReactNode
}) => (
  <article
    id={part.id}
    className="scroll-mt-36 rounded-2xl border bg-background"
  >
    <div className="flow p-6 md:p-8">
      <div className="flex items-start gap-4">
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-primary font-bold text-primary"
        >
          {number}
        </span>
        <div className="flow flex-1">
          <h3 className="text-h4">{part.title}</h3>
          <div className="flex flex-wrap gap-2">
            <NodeTag needsNode={part.needsNode} />
            <StatusTag status={part.status} />
          </div>
        </div>
        {action}
      </div>

      <dl className="m-0 grid gap-x-6 gap-y-2 sm:grid-cols-[6rem_1fr]">
        <dt className="font-bold">Does</dt>
        <dd className="m-0">{part.does}</dd>
        <dt className="font-bold">Replaces</dt>
        <dd className="m-0">{part.replaces}</dd>
        <dt className="font-bold">Uses</dt>
        <dd className="m-0 flex flex-wrap items-center gap-x-4 gap-y-1">
          {part.uses.map((tool) => (
            <span key={tool.name} className="inline-flex items-center gap-2">
              <InlineLink href={tool.href}>{tool.name}</InlineLink>
              {tool.unaudited && (
                <Tag size="small" variant="subtle" status="tag-yellow">
                  Not audited
                </Tag>
              )}
            </span>
          ))}
        </dd>
      </dl>
    </div>

    <Disclosure
      className="border-t"
      triggerClassName="px-6 py-4 md:px-8"
      contentClassName="flow px-6 pb-6 md:px-8"
      items={partSections(part)}
    />
  </article>
)

export default PartCard
