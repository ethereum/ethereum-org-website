import { getTranslations } from "next-intl/server"

import type { TranslationKey } from "@/lib/types"

import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

export type UpgradeStatusProps = {
  dateKey: TranslationKey
  isShipped?: boolean
  children?: React.ReactNode
}

const UpgradeStatus = async ({
  dateKey,
  isShipped,
  children,
}: UpgradeStatusProps) => {
  const ns = "page-upgrades"
  const t = await getTranslations(ns)
  const tCommon = await getTranslations("common")

  const split = dateKey.split(ns + ":")
  const whenKey = split[split.length - 1]

  return (
    <Alert
      variant={isShipped ? "success" : "update"}
      className="items-start p-6 md:p-8"
    >
      <AlertContent className="gap-2">
        <h2 className="text-sm font-normal uppercase">
          {tCommon("consensus-when-shipping")}
        </h2>
        <AlertTitle className="text-h2">{t(whenKey)}</AlertTitle>
        <AlertDescription>{children}</AlertDescription>
      </AlertContent>
    </Alert>
  )
}

export default UpgradeStatus
