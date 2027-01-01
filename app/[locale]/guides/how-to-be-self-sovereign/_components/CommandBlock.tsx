"use client"

import { CopyIcon } from "@/components/CopyToClipboard"
import { Button } from "@/components/ui/buttons/Button"

import { useClipboard } from "@/hooks/useClipboard"

// Codeblock is an async server component; inside a Radix accordion panel it
// breaks hydration, so commands on this page use this client block instead.
const CommandBlock = ({ code }: { code: string }) => {
  const { onCopy, hasCopied } = useClipboard({ timeout: 1500 })

  return (
    <div className="relative" dir="ltr">
      <pre className="m-0 rounded-lg bg-background-highlight p-4 pe-14 font-monospace text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap text-body">
        <code>{code}</code>
      </pre>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onCopy(code)}
        className="absolute end-2 top-2 bg-background-highlight"
        aria-label={hasCopied ? "Copied" : "Copy command"}
      >
        <CopyIcon copied={hasCopied} className="size-4" />
      </Button>
    </div>
  )
}

export default CommandBlock
