import { Image, type ImageProps } from "@/components/Image"
import {
  Card,
  CardBanner,
  CardButtonFake,
  CardContent,
  CardFooter,
  CardHeader,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"

type HubCardProps = {
  href: string
  image: ImageProps["src"]
  title: string
  description: string
  ctaLabel: string
  /** Zooms the image on hover. */
  zoom?: boolean
}

const HubCard = ({
  href,
  image,
  title,
  description,
  ctaLabel,
  zoom,
}: HubCardProps) => (
  <Card href={href}>
    <CardHeader>
      <CardBanner background="none" fit="contain" zoom={zoom}>
        <Image
          src={image}
          alt=""
          sizes="(min-width: 1280px) 340px, (min-width: 992px) 440px, (min-width: 640px) calc(50vw - 2.5rem), calc(100vw - 4rem)"
        />
      </CardBanner>
    </CardHeader>
    <CardContent>
      <CardTitle>{title}</CardTitle>
      <CardParagraph>{description}</CardParagraph>
    </CardContent>
    <CardFooter>
      <CardButtonFake>{ctaLabel}</CardButtonFake>
    </CardFooter>
  </Card>
)

export default HubCard
