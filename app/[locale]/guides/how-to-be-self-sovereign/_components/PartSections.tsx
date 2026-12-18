import { Info } from "lucide-react"

import InlineLink from "@/components/ui/Link"
import { Tag } from "@/components/ui/tag"

import CommandBlock from "./CommandBlock"
import type { DisclosureItem } from "./Disclosure"
import type { Part } from "./parts"
import PromptBlock from "./PromptBlock"

// A span, not Tag's default element, so it stays valid inside the accordion's button.
export const NodeTag = () => (
  <Tag size="small" variant="outline" status="normal" asChild>
    <span>Node required</span>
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
