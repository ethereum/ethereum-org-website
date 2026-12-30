import { useEffect, useRef, useState } from "react"
import { useCopyToClipboard } from "usehooks-ts"

export type UseClipboardOptions = {
  /**
   * timeout delay (in ms) to switch back to initial state once copied.
   */
  timeout?: number
}

export const useClipboard = ({ timeout = 1500 }: UseClipboardOptions = {}) => {
  const [hasCopied, setHasCopied] = useState(false)
  const [, copy] = useCopyToClipboard()
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const onCopy = async (value: string) => {
    try {
      const copied = await copy(value)

      setHasCopied(copied)
      if (!copied) return

      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        setHasCopied(false)
      }, timeout)
    } catch (error) {
      console.error("Failed to copy!", error)
    }
  }

  return { onCopy, hasCopied }
}
