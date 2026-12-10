import { getLocale, getTranslations } from "next-intl/server"

import ExpandableCard from "@/components/ExpandableCard"
import InlineLink from "@/components/ui/Link"
import { ListItem, UnorderedList } from "@/components/ui/list"
import { Tag, TagsInlineText } from "@/components/ui/tag"

import { formatDateTime } from "@/lib/utils/date"

import {
  NODE_SERVICES_CRITERIA,
  NODE_SERVICES_MIN_CROPS,
  nodeServiceTagKeys,
  sortedNodeServices,
} from "@/data/node-services"

const NodeServicesList = async () => {
  const t = await getTranslations("component-node-services")
  const tListing = await getTranslations("component-listing-methodology")
  const locale = await getLocale()
  const listFormat = new Intl.ListFormat(locale)

  const oldestVerified = sortedNodeServices
    .map(({ lastVerified }) => lastVerified)
    .sort()
    .at(0)

  return (
    <>
      <div className="my-8 divide-y divide-body-light">
        {sortedNodeServices.map((service) => {
          const capabilities = [
            ...service.features
              .filter((feature) => feature !== "verified-responses")
              .map((feature) => t(`feature-${feature}`)),
            service.testnets.length > 0
              ? t("testnets", {
                  networks: listFormat.format(service.testnets),
                })
              : null,
          ]

          const links = [
            { href: service.docsHref, label: t("docs") },
            { href: service.privacyHref, label: t("privacy-policy") },
            service.sourceHref
              ? { href: service.sourceHref, label: t("source-code") }
              : null,
            service.statusHref
              ? { href: service.statusHref, label: t("status") }
              : null,
          ].filter((link): link is { href: string; label: string } => !!link)

          return (
            <div key={service.id} className="space-y-2 py-6 first:pt-0">
              <InlineLink href={service.href} className="text-lg font-bold">
                {service.name}
              </InlineLink>
              <p className="max-w-prose">{t(`${service.id}-description`)}</p>
              <span className="flex flex-wrap gap-1.5">
                <Tag status="tag-yellow" size="small">
                  {t(`trust-${service.trustModel}`)}
                </Tag>
                {nodeServiceTagKeys(service).map((key) => (
                  <Tag key={key} status="tag-green" size="small">
                    {t(key)}
                  </Tag>
                ))}
              </span>
              <TagsInlineText variant="light" list={capabilities} />
              <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {links.map(({ href, label }) => (
                  <InlineLink key={href} href={href}>
                    {label}
                  </InlineLink>
                ))}
              </span>
            </div>
          )
        })}
      </div>

      <ExpandableCard
        id="how-node-services-are-chosen"
        title={t("methodology-title")}
        contentPreview={t("methodology-preview")}
        className="my-8"
      >
        <div className="space-y-4">
          <p>
            {t.rich("methodology-intro", {
              link: (chunks) => (
                <InlineLink href="/values/">{chunks}</InlineLink>
              ),
            })}
          </p>
          <p>{t("methodology-requirements-label")}</p>
          <UnorderedList className="space-y-2">
            {NODE_SERVICES_CRITERIA.map((key) => (
              <ListItem key={key}>
                {t(`methodology-criterion-${key}`, {
                  min: NODE_SERVICES_MIN_CROPS,
                })}
              </ListItem>
            ))}
          </UnorderedList>
          <p>{t("methodology-scoring")}</p>
          <p>{t("methodology-reverification")}</p>
          <p className="text-sm text-body-medium">
            {oldestVerified &&
              t("last-verified", {
                date: formatDateTime(
                  locale,
                  new Date(`${oldestVerified}T00:00:00Z`),
                  { dateStyle: "medium" }
                ),
              })}{" "}
            <InlineLink href="/contributing/adding-developer-tools/#node-services">
              {tListing("full-criteria-link-label")}
            </InlineLink>
          </p>
        </div>
      </ExpandableCard>
    </>
  )
}

export default NodeServicesList
