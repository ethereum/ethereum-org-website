"use client"

import { useContext, useEffect } from "react"

import ButtonDropdown, {
  type ButtonDropdownProps,
} from "@/components/ButtonDropdown"

import { FeedbackWidgetContext } from "@/contexts/FeedbackWidgetContext"

const MobileButtonDropdown = (props: ButtonDropdownProps) => {
  // Lifts the floating feedback button above this bar
  const { setHasBottomBar } = useContext(FeedbackWidgetContext)
  useEffect(() => {
    setHasBottomBar(true)
    return () => setHasBottomBar(false)
  }, [setHasBottomBar])

  return (
    <div className="sticky bottom-0 z-sticky w-full bg-background px-page py-8 shadow-md lg:hidden">
      <ButtonDropdown {...props} className="w-full lg:w-auto" />
    </div>
  )
}

export default MobileButtonDropdown
