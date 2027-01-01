import { getTranslations } from "next-intl/server"

import type { GHIssue } from "@/lib/types"

import Emoji from "@/components/Emoji"

import { cn } from "@/lib/utils/cn"

import { Avatar } from "../ui/avatar"
import { Flex, HStack, Stack } from "../ui/flex"
import { Grid } from "../ui/grid"
import InlineLink from "../ui/Link"
import { Tag } from "../ui/tag"

import { getStaticGFIs } from "@/lib/data"

type IssuesListProps = {
  className?: string
}

const IssuesList = async ({ className }: IssuesListProps) => {
  const t = await getTranslations("common")

  let issues: GHIssue[] = []
  try {
    issues = (await getStaticGFIs()) ?? []
  } catch (error) {
    console.warn("Failed to fetch GFIs for IssuesList:", error)
  }

  return (
    <Grid className={cn("my-7", className)}>
      {issues.map((issue) => {
        // Skip issues authored by deleted ("ghost") accounts (user: null).
        if (!issue.user) return null

        return (
          <Stack
            className="gap-4 rounded-md border border-border p-4"
            key={issue.title}
          >
            <Stack className="gap-2">
              <HStack className="gap-2">
                <Avatar
                  name={issue.user.login}
                  src={issue.user.avatar_url}
                  size="sm"
                  href={`https://github.com/${issue.user.login}`}
                />
                <p className="text-sm">
                  {t("by-author", { author: issue.user.login })}
                </p>
              </HStack>

              <InlineLink
                href={issue.html_url}
                className="no-underline hover:underline"
              >
                {issue.title}
              </InlineLink>
            </Stack>
            <Flex className="flex-wrap gap-1">
              {issue.labels.map((label) => {
                return (
                  <Tag key={label.id} variant="outline">
                    <Emoji text={label.name} />
                  </Tag>
                )
              })}
            </Flex>
          </Stack>
        )
      })}
    </Grid>
  )
}

export default IssuesList
