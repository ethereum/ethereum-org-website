"use client"

import { useEffect } from "react"
import { useTranslations } from "next-intl"
import { useAccount } from "wagmi"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

import ConnectToEthereumButton from "@/components/ConnectToEthereumButton"
import WalletProviders from "@/components/WalletProviders"

import { trackCustomEvent } from "@/lib/utils/matomo"

const queryClient = new QueryClient()

const ConnectStatus = () => {
  const { isConnected } = useAccount()
  const t = useTranslations("page-start")

  useEffect(() => {
    if (isConnected) {
      trackCustomEvent({
        eventCategory: "start page",
        eventAction: "sign in",
        eventName: "connected",
      })
    }
  }, [isConnected])

  return (
    <div className="flex flex-col items-start gap-3">
      {isConnected && (
        <p className="font-bold">
          {t("page-start-connect-wallet-account-message")}
        </p>
      )}
      <ConnectToEthereumButton
        onClick={() => {
          trackCustomEvent({
            eventCategory: "start page",
            eventAction: "connect wallet",
            eventName: "Connect to Ethereum",
          })
        }}
      />
    </div>
  )
}

const ConnectWallet = () => (
  <QueryClientProvider client={queryClient}>
    <WalletProviders>
      <ConnectStatus />
    </WalletProviders>
  </QueryClientProvider>
)

export default ConnectWallet
