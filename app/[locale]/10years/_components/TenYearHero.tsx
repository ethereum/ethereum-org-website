import { getTranslations } from "next-intl/server"

import { Image } from "@/components/Image"
import ParallaxImage from "@/components/Image/ParallaxImage"
import Morpher from "@/components/Morpher"

import TenYearBackgroundImage from "@/public/images/10-year-anniversary/10-year-background.png"
import TenYearGraphicImage from "@/public/images/10-year-anniversary/10-year-graphic.png"

const TenYearHero = async () => {
  const t = await getTranslations("page-10-year-anniversary")

  const WORDS = [
    t("page-10-year-censorship-resistance"),
    t("page-10-year-uptime"),
    t("page-10-year-decentralization"),
    t("page-10-year-community-building"),
    t("page-10-year-developer-growth"),
    t("page-10-year-global-collaboration"),
    t("page-10-year-cypherpunk-values"),
    t("page-10-year-hackathons"),
    t("page-10-year-permissionless-finance"),
    t("page-10-year-credible-neutrality"),
    t("page-10-year-infinite-garden"),
    t("page-10-year-client-diversity"),
  ]

  return (
    <div>
      <div className="relative mb-16">
        <Image
          src={TenYearBackgroundImage}
          alt="" // decorative element
          className="max-h-[350px] object-cover"
          preload
          sizes="(max-width: 1536px) 100vw, 1536px"
        />
        <ParallaxImage
          src={TenYearGraphicImage}
          alt={t("page-10-year-anniversary-meta-title")}
          className="absolute top-0 left-0 max-h-[350px] object-contain transition-transform duration-200 ease-out"
          sizes="(max-width: 1536px) 100vw, 1536px"
          loading="eager"
          placeholder="empty" // a blur would show through the transparent image until hydration
        />
      </div>
      <p className="text-center text-3xl">
        {t("page-10-year-celebrating")}{" "}
        <span className="relative max-md:block md:w-fit">
          <span
            className="opacity-0 select-none max-md:hidden"
            data-label="space-holder"
          >
            {WORDS[0]}
          </span>
          <span className="text-3xl font-bold text-accent-b md:absolute md:start-0 md:text-nowrap">
            <Morpher words={WORDS} charSet="abcdfgijklnopqsvwxyz" />
          </span>
        </span>
      </p>
    </div>
  )
}
export default TenYearHero
