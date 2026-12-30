import { getTranslations } from "next-intl/server"

import { Image } from "@/components/Image"
import { Center } from "@/components/ui/flex"
import InlineLink from "@/components/ui/Link"

import { stakingHowSoloWorks } from "@/data/staking"

import { ListItem, OrderedList } from "../ui/list"

import image from "@/public/images/hackathon_transparent.png"

const StakingHowSoloWorks = async () => {
  const t = await getTranslations("page-staking")

  return (
    <Center className="flex-col justify-between md:flex-row">
      <OrderedList>
        {stakingHowSoloWorks.map((key) => (
          <ListItem key={key}>
            <p>
              {t.rich(key, {
                a: (chunks) => (
                  <InlineLink href="/run-a-node/">{chunks}</InlineLink>
                ),
              })}
            </p>
          </ListItem>
        ))}
      </OrderedList>
      <Image src={image} alt="" width={400} />
    </Center>
  )
}

export default StakingHowSoloWorks
