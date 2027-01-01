"use client"

import { Info } from "lucide-react"

import type { ChainName } from "@/lib/types"

import CatalogDetailModal from "@/components/CatalogDetailModal"
import DetailRow from "@/components/CatalogDetailModal/DetailRow"
import CatalogItemLinkButtons, {
  type CatalogItemLinkLabels,
} from "@/components/CatalogItem/LinkButtons"
import ChainImages, { getRenderableChains } from "@/components/ChainImages"
import { CheckCircle } from "@/components/icons/CheckCircle"
import { MinusCircle } from "@/components/icons/MinusCircle"
import { XCircle } from "@/components/icons/XCircle"
import Tooltip from "@/components/Tooltip"
import { LinkWithArrow } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"
import type { CatalogWalletCard } from "@/lib/utils/walletData"

import { getDeviceLabels, type WalletDeviceId } from "@/data/wallets/devices"
import { getLicenseGrade } from "@/data/wallets/licenses"

import WalletLanguages from "./WalletLanguages"
import WalletNotice from "./WalletNotice"

const LANGUAGES_SHOWN = 5

/** Built on the server so no i18n runtime ships to the browser. */
export type WalletModalLabels = {
  close: string
  yes: string
  no: string
  sourceAvailable: string
  networkSupport: string
  device: string
  languages: string
  fees: string
  feesTooltip: string
  fullDetails: string
  visitWebsite: string
  learnMore: string
  links: CatalogItemLinkLabels
  /** CROPS rows, in display order; `key` is matched against `advancedFlags`. */
  crops: { key: string; label: string; tooltip: string }[]
}

/**
 * Client-side detail modal fed from the card payload; the standalone
 * `[wallet]` page stays the linkable, crawlable version.
 */
const WalletDetailModal = ({
  wallet,
  labels,
  deviceLabels: deviceLabelMap,
  selectedDevices,
  onClose,
}: {
  wallet: CatalogWalletCard
  labels: WalletModalLabels
  deviceLabels: Record<WalletDeviceId, string>
  /** The license row follows the device filter. */
  selectedDevices: string[]
  onClose: () => void
}) => {
  const deviceLabels = getDeviceLabels(wallet.devices, deviceLabelMap)
  const chains = getRenderableChains(wallet.supported_chains as ChainName[])
  const description = wallet.descriptionStripped

  return (
    <CatalogDetailModal
      title={wallet.name}
      image={wallet.image}
      closeLabel={labels.close}
      onClose={onClose}
      // Radix aims focus at whatever was focused when the dialog mounted,
      // which lands on the body here; put the visitor back on the card.
      onCloseAutoFocus={(event) => {
        const card = document.querySelector<HTMLElement>(
          `a[href$="/wallets/find-wallet/${wallet.slug}/"]`
        )
        if (!card) return
        event.preventDefault()
        card.focus()
      }}
    >
      <div className="flex flex-col gap-6">
        {wallet.notice && (
          <WalletNotice {...wallet.notice} learnMore={labels.learnMore} />
        )}

        {description && <p className="text-body-medium">{description}</p>}

        <div className="flex flex-col gap-2">
          {chains.length > 0 && (
            <DetailRow label={labels.networkSupport}>
              <ChainImages
                chains={chains}
                className="flex-wrap gap-1 sm:justify-end"
                nested
              />
            </DetailRow>
          )}

          {deviceLabels.length > 0 && (
            <DetailRow label={labels.device}>
              <span className="font-bold text-body">
                {deviceLabels.join(" · ")}
              </span>
            </DetailRow>
          )}

          {wallet.supportedLanguages.length > 0 && (
            <DetailRow label={labels.languages}>
              <WalletLanguages
                languages={wallet.supportedLanguages}
                localeLanguage={wallet.localeLanguage}
                shown={LANGUAGES_SHOWN}
              />
            </DetailRow>
          )}

          {wallet.fees && (
            <DetailRow
              label={labels.fees}
              tooltip={labels.feesTooltip}
              roomyLabel
            >
              <span className="font-bold text-body">{wallet.fees}</span>
            </DetailRow>
          )}

          <ul className="m-0 grid list-none gap-x-6 gap-y-3 rounded-lg bg-background-highlight p-4 text-sm sm:grid-cols-2">
            {labels.crops.map((feature) => {
              const grade =
                feature.key === "open_source"
                  ? getLicenseGrade(
                      wallet.license,
                      wallet.devices,
                      selectedDevices
                    )
                  : undefined
              const partial = grade === "source-available"
              const supported =
                grade === undefined
                  ? (wallet.advancedFlags as string[]).includes(feature.key)
                  : grade === "open-source"
              const Icon = partial
                ? MinusCircle
                : supported
                  ? CheckCircle
                  : XCircle
              return (
                <li key={feature.key} className="mb-0 flex items-start gap-2.5">
                  <Icon className="my-0.5 shrink-0" aria-hidden />
                  <div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5",
                        supported || partial ? "text-body" : "text-body-medium"
                      )}
                    >
                      {feature.label}
                      {!partial && (
                        <span className="sr-only">
                          {supported ? labels.yes : labels.no}
                        </span>
                      )}
                      <Tooltip
                        nested
                        content={<p className="text-body">{feature.tooltip}</p>}
                      >
                        <Info
                          className="size-4 shrink-0 text-body-medium"
                          aria-label={feature.tooltip}
                        />
                      </Tooltip>
                    </span>
                    {partial && (
                      <p className="text-sm text-body-medium">
                        {labels.sourceAvailable}
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>

          <LinkWithArrow
            href={`/wallets/find-wallet/${wallet.slug}/`}
            className="mt-1 text-sm sm:self-end"
          >
            {labels.fullDetails}
          </LinkWithArrow>
        </div>

        <CatalogItemLinkButtons
          item={{
            kind: "wallet",
            name: wallet.name,
            primaryLink: { href: wallet.url, label: labels.visitWebsite },
            socialLinks: wallet.socialLinks,
          }}
          labels={labels.links}
        />
      </div>
    </CatalogDetailModal>
  )
}

export default WalletDetailModal
