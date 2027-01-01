import { ExternalLink } from "lucide-react"
import { getTranslations } from "next-intl/server"

import Emoji from "@/components/Emoji"
import { Avatar, AvatarBase, AvatarFallback } from "@/components/ui/avatar"
import { Flex } from "@/components/ui/flex"
import { LinkBox, LinkOverlay } from "@/components/ui/link-box"
import { List, ListItem } from "@/components/ui/list"

import { cn } from "@/lib/utils/cn"

import { GITHUB_URL, GITHUB_USERNAME_REGEX } from "@/lib/constants"

type Person = {
  name: string
  username: string
  score: number
}

type BugBountyLeaderboardProps = {
  content: Person[]
}

const BugBountyLeaderboard = async ({ content }: BugBountyLeaderboardProps) => {
  const t = await getTranslations("page-bug-bounty")

  return (
    <List
      className="ms-0 mb-8 w-full list-none overflow-hidden rounded-base bg-background shadow-xl"
      aria-label={t("page-upgrades-bug-bounty-leaderboard-list")}
    >
      {content.map(({ name, username, score }, idx) => {
        const hasGitHub = GITHUB_USERNAME_REGEX.test(username ?? "")
        const position = (
          <span className="sr-only">
            {t("page-upgrades-bug-bounty-leaderboard-position", {
              rank: idx + 1,
              score,
            })}
          </span>
        )

        let emoji: string | null = null
        if (idx === 0) {
          emoji = ":trophy:"
        } else if (idx === 1) {
          emoji = ":2nd_place_medal:"
        } else if (idx === 2) {
          emoji = ":3rd_place_medal:"
        }

        return (
          <ListItem
            className="mb-0 not-last:border-b"
            key={name + username + score}
          >
            <LinkBox
              className={cn(
                "flex w-full items-center justify-between p-4",
                hasGitHub &&
                  "hover:bg-background-highlight hover:no-underline hover:shadow-primary"
              )}
              key={idx}
            >
              <div className="me-4 opacity-40">{idx + 1}</div>
              {/* `size-10` is not part of a "size" variant */}
              {hasGitHub ? (
                <Avatar
                  src={`${GITHUB_URL}${username}.png?size=40`}
                  // Also the source of Avatar's initials
                  name={`${username} GitHub avatar`}
                  // This meets the Design System requirement, despite the leaderboard item itself being a link
                  href={`${GITHUB_URL}${username}`}
                  className="me-4 size-10"
                />
              ) : (
                <AvatarBase
                  className="me-4 size-10 hover:shadow-none"
                  aria-hidden
                >
                  <AvatarFallback>
                    {name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </AvatarFallback>
                </AvatarBase>
              )}
              <Flex className="me-8 flex-1 basis-3/4 flex-col">
                {hasGitHub ? (
                  <LinkOverlay
                    className="text-body no-underline"
                    href={`${GITHUB_URL}${username}`}
                  >
                    {position}
                    {name}{" "}
                    <span className="sr-only">
                      {t("page-upgrades-bug-bounty-leaderboard-github-profile")}
                    </span>
                  </LinkOverlay>
                ) : (
                  <span>
                    {position}
                    {name}
                  </span>
                )}

                <div className="text-sm text-body-medium">
                  {score} {t("page-upgrades-bug-bounty-leaderboard-points")}
                </div>
              </Flex>
              {emoji && <Emoji className="me-8 text-2xl" text={emoji} />}
              {hasGitHub && (
                <ExternalLink className="size-[1em] rtl:-scale-x-100" />
              )}
            </LinkBox>
          </ListItem>
        )
      })}
    </List>
  )
}

export default BugBountyLeaderboard
