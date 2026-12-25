import { createContext, useState } from "react"

import { FeedbackWidgetContextType } from "@/lib/types"

// Context API for /find-wallets language support filter
export const FeedbackWidgetContext = createContext<FeedbackWidgetContextType>({
  showFeedbackWidget: true,
  setShowFeedbackWidget: () => {},
  hasBottomBar: false,
  setHasBottomBar: () => {},
})

export const FeedbackWidgetProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [showFeedbackWidget, setShowFeedbackWidget] = useState(true)
  const [hasBottomBar, setHasBottomBar] = useState(false)

  return (
    <FeedbackWidgetContext.Provider
      value={{
        showFeedbackWidget,
        setShowFeedbackWidget,
        hasBottomBar,
        setHasBottomBar,
      }}
    >
      {children}
    </FeedbackWidgetContext.Provider>
  )
}
