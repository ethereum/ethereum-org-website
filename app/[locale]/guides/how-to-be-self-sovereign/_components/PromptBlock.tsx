"use client"

import { ShieldAlert } from "lucide-react"

import { CopyIcon } from "@/components/CopyToClipboard"
import { Button } from "@/components/ui/buttons/Button"

import { useClipboard } from "@/hooks/useClipboard"

const PromptBlock = ({ prompt }: { prompt: string }) => {
  const { onCopy, hasCopied } = useClipboard({ timeout: 1500 })

  return (
    <figure className="m-0 overflow-hidden rounded-xl border">
      <blockquote className="m-0 border-none bg-background-highlight p-5 leading-relaxed text-body">
        {prompt}
      </blockquote>
      <figcaption className="flex flex-col gap-3 border-t px-5 py-3 text-sm text-body-medium sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-2">
          <ShieldAlert className="size-4 shrink-0" aria-hidden />
          Paste into your AI coding agent. Never give it a real key or a real
          wallet.
        </span>
        <Button
          size="sm"
          onClick={() => onCopy(prompt)}
          className="shrink-0 self-start sm:self-auto"
        >
          <CopyIcon copied={hasCopied} className="size-4" />
          {hasCopied ? "Copied" : "Copy prompt"}
        </Button>
      </figcaption>
    </figure>
  )
}

export default PromptBlock
