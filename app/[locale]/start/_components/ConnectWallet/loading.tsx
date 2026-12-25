import { useTranslations } from "next-intl"

import EthGlyphSolid from "@/components/icons/eth-glyph-solid.svg"
import { Button } from "@/components/ui/buttons/Button"
import { Skeleton } from "@/components/ui/skeleton"

// Sized by a hidden copy of ConnectToEthereumButton, whose label width varies
// by locale
const Loading = () => {
  const t = useTranslations("common")

  return (
    <Skeleton className="h-auto w-full sm:w-fit">
      <Button className="invisible flex w-full px-8">
        <EthGlyphSolid />
        {t("sign-in-with-ethereum")}
      </Button>
    </Skeleton>
  )
}

export default Loading
