import { AppWindowMac } from "lucide-react"

import { AppData } from "@/lib/types"

import AppCard from "@/components/AppCard"
import { ImageWithFallback } from "@/components/Image/ImageWithFallback"
import { LinkBox, LinkOverlay } from "@/components/ui/link-box"
import TruncatedText from "@/components/ui/TruncatedText"

import { APP_TAG_VARIANTS } from "@/lib/utils/apps"
import { slugify } from "@/lib/utils/url"

import AppsSwiper from "./AppsSwiper"

interface AppsHighlightProps {
  apps: AppData[]
  matomoCategory: string
}

const AppsHighlight = ({ apps, matomoCategory }: AppsHighlightProps) => {
  const cards = apps.slice(0, 3).map((app, index) => (
    <LinkBox
      key={index}
      className="group w-full rounded-xl p-3 hover:bg-background-highlight"
    >
      <LinkOverlay
        href={`/apps/${slugify(app.name)}`}
        className="no-underline"
        matomoEvent={{
          eventCategory: matomoCategory,
          eventAction: "highlights",
          eventName: `app name ${app.name}`,
        }}
      >
        <div className="relative mb-2 aspect-[2/1] w-full">
          <ImageWithFallback
            src={app.bannerImage}
            alt={`${app.name} application banner showing the main interface`}
            fill
            sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 991px) calc(50vw - 24px), 492px"
            className="rounded-xl object-cover"
            fallback={
              <div className="flex size-full items-center justify-center rounded-xl bg-tint-body text-body-medium">
                <AppWindowMac className="size-16" />
              </div>
            }
          />
        </div>
        <div className="mb-4">
          <TruncatedText
            matomoEvent={{
              eventCategory: matomoCategory,
              eventAction: "highlights_show_more",
              eventName: `app description ${app.name}`,
            }}
          >
            {app.description}
          </TruncatedText>
        </div>
        <AppCard
          name={app.name}
          thumbnail={app.image}
          category={app.category}
          categoryTagStatus={APP_TAG_VARIANTS[app.category]}
          tags={app.subCategory}
          imageSize="medium"
        />
      </LinkOverlay>
    </LinkBox>
  ))

  return (
    <div className="flex flex-col gap-8">
      {/* Mobile - dynamic / lazy loaded */}
      <AppsSwiper cards={cards} />

      {/* Desktop - server-side rendered */}
      <div className="hidden gap-6 md:grid md:grid-cols-3">{cards}</div>
    </div>
  )
}

export default AppsHighlight
