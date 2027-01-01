import { useTranslations } from "next-intl"

import { BaseLink } from "@/components/ui/Link"

const IdAnchor = ({ id }: { id?: string }) => {
  const t = useTranslations("common")
  if (!id) return null
  return (
    <BaseLink
      className="id-anchor"
      aria-label={t("heading-permalink", { heading: id.replaceAll("-", " ") })}
      href={"#" + id}
    />
  )
}

export default IdAnchor
