import { getTranslations } from "next-intl/server"

import CardList, { type CardProps } from "@/components/CardList"

import { stakingGuides } from "@/data/staking"

const StakingGuides = async () => {
  const t = await getTranslations("page-staking")

  const guides: CardProps[] = stakingGuides.map(
    ({ title, link, description }) => ({
      title: t(title),
      link,
      description: t(description),
    })
  )

  return <CardList items={guides} />
}

export default StakingGuides
