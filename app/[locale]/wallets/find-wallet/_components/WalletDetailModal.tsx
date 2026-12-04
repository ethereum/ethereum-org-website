"use client"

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
import { LinkWithArrow } from "@/components/ui/Link"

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
                className="flex-wrap justify-end gap-1"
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

          {labels.crops.map((feature) => {
            const grade =
              feature.key === "open_source"
                ? getLicenseGrade(
                    wallet.license,
                    wallet.devices,
                    selectedDevices
                  )
                : undefined
            const supported =
              grade === undefined
                ? (wallet.advancedFlags as string[]).includes(feature.key)
                : grade === "open-source"
            return (
              <DetailRow
                key={feature.key}
                label={feature.label}
                tooltip={feature.tooltip}
              >
                {grade === "source-available" ? (
                  <span className="inline-flex items-center gap-1.5 font-bold text-body">
                    <MinusCircle className="my-0 shrink-0" />
                    {labels.sourceAvailable}
                  </span>
                ) : supported ? (
                  <span className="inline-flex items-center gap-1.5 font-bold text-success">
                    <CheckCircle className="my-0 shrink-0" />
                    {labels.yes}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-bold text-error">
                    <XCircle className="my-0 shrink-0" />
                    {labels.no}
                  </span>
                )}
              </DetailRow>
            )
          })}

          <LinkWithArrow
            href={`/wallets/find-wallet/${wallet.slug}/`}
            className="mt-1 self-end text-sm"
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
