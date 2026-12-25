import { createContext, useContext, useRef } from "react"
import { useInView } from "motion/react"

import type { ChildOnlyProp } from "@/lib/types"

import { Flex } from "../ui/flex"

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"

const HintAnimationContext = createContext(true)

export const useHintAnimation = () => useContext(HintAnimationContext)

export const Template = (props: ChildOnlyProp) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const { prefersReducedMotion } = usePrefersReducedMotion()

  return (
    <HintAnimationContext value={inView && !prefersReducedMotion}>
      <Flex
        ref={ref}
        className="w-full justify-center gap-6 max-md:flex-col md:gap-8"
        {...props}
      />
    </HintAnimationContext>
  )
}
