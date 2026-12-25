import { Image } from "@/components/Image"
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
import { Grid } from "@/components/ui/grid"

import type { getStoriesData } from "@/lib/utils/md"

type FeaturedStoriesGridProps = {
  stories: Awaited<ReturnType<typeof getStoriesData>>
  ctaLabel: string
}

const FeaturedStoriesGrid = ({
  stories,
  ctaLabel,
}: FeaturedStoriesGridProps) => (
  <Grid columns={3} className="mx-auto max-w-screen-lg">
    {stories.map((story) => (
      <Card
        key={story.slug}
        href={`/stories/${story.slug}/`}
        variant="nested"
        className="border"
      >
        <CardHeader>
          <CardBanner className="h-40" zoom>
            <Image
              src={story.image}
              alt=""
              width={640}
              height={360}
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            />
          </CardBanner>
        </CardHeader>
        <CardContent>
          <CardTitle>{story.title}</CardTitle>
          <CardParagraph size="sm" className="line-clamp-3">
            {story.description}
          </CardParagraph>
        </CardContent>
        <CardFooter>
          <CardButtonFake>{ctaLabel}</CardButtonFake>
        </CardFooter>
      </Card>
    ))}
  </Grid>
)

export default FeaturedStoriesGrid
