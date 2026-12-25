import * as Sentry from "@sentry/nextjs"

import type { FileContributor } from "@/lib/types"

import { KNOWN_ORGANIZATIONS } from "./organizations"
import { KNOWN_PERSONS } from "./persons"
import { REFERENCE } from "./references"
import type { AuthorReference, KnownEntity } from "./types"

/**
 * Helper to get an @id reference for a known Person
 */
export const personReference = (key: keyof typeof KNOWN_PERSONS) => ({
  "@id": KNOWN_PERSONS[key]["@id"],
})

/**
 * Helper to get an @id reference for a known Organization
 */
export const organizationReference = (
  key: keyof typeof KNOWN_ORGANIZATIONS
) => ({
  "@id": KNOWN_ORGANIZATIONS[key]["@id"],
})

/**
 * Person nodes for a page's GitHub contributors
 */
export const getContributorNodes = (contributors: FileContributor[]) =>
  contributors.map(({ login, html_url }) => ({
    "@type": "Person",
    name: login,
    url: html_url,
  }))

/**
 * The page's own @graph node, with the attribution every page shares. Any
 * field can be overridden, e.g. `"@type": "CollectionPage"` or `author`.
 */
export const getWebPageJsonLd = (
  page: { url: string; name: string } & Record<string, unknown>
) => ({
  "@type": "WebPage",
  "@id": page.url,
  author: [REFERENCE.ETHEREUM_COMMUNITY],
  isPartOf: REFERENCE.ETHEREUM_ORG_WEBSITE,
  publisher: REFERENCE.ETHEREUM_FOUNDATION,
  reviewedBy: REFERENCE.ETHEREUM_FOUNDATION,
  ...page,
})

/**
 * Alias map for entity lookup.
 * Auto-generated from KNOWN_PERSONS, KNOWN_ORGANIZATIONS, and the core
 * Ethereum Foundation / Community organizations -- no manual maintenance
 * needed. Allows frontmatter to use profile key (for KNOWN_* entries),
 * display name, or GitHub handle. Keys are lowercased for
 * case-insensitive lookup.
 *
 * Warns (console + Sentry) if two entities claim the same alias.
 */
const ENTITY_ALIASES: Record<string, KnownEntity> = buildEntityAliases()

function buildEntityAliases(): Record<string, KnownEntity> {
  const aliases: Record<string, KnownEntity> = {}

  const addAlias = (alias: string, entity: KnownEntity) => {
    const lower = alias.toLowerCase()
    const existing = aliases[lower]
    if (existing && existing !== entity) {
      const message = `JSON-LD alias collision: "${alias}" maps to both ${existing["@id"]} and ${entity["@id"]}. Keeping the first.`
      console.warn(message)
      Sentry.captureMessage(message, "warning")
      return
    }
    aliases[lower] = entity
  }

  const entries: Array<[string | null, KnownEntity]> = [
    [null, KNOWN_ORGANIZATIONS["ethereum-foundation"]],
    [null, KNOWN_ORGANIZATIONS["ethereum-community"]],
    ...Object.entries(KNOWN_PERSONS),
    ...Object.entries(KNOWN_ORGANIZATIONS),
  ]

  for (const [key, entity] of entries) {
    if (key) addAlias(key, entity)
    addAlias(entity.name, entity)
    for (const url of "sameAs" in entity ? (entity.sameAs ?? []) : []) {
      const match = url.match(/^https?:\/\/github\.com\/([^/]+)\/?$/)
      if (match) addAlias(match[1], entity)
    }
  }

  return aliases
}

/**
 * Resolve entity name(s) into known entities via the alias map. Matches
 * against both KNOWN_PERSONS and KNOWN_ORGANIZATIONS by profile key,
 * display name, or GitHub handle. Accepts a single string or an array;
 * values that don't resolve are dropped.
 */
export function resolveKnownEntities(
  values?: string | string[]
): KnownEntity[] {
  const list = !values ? [] : Array.isArray(values) ? values : [values]
  return list
    .map((v): KnownEntity | null => ENTITY_ALIASES[v.toLowerCase()] ?? null)
    .filter((e): e is KnownEntity => e !== null)
}

/**
 * Resolve frontmatter author field(s) into JSON-LD @graph nodes and author
 * references. Known entities use their stable @id references; unresolved
 * names are preserved as inline Person nodes. Handles both the `authors`
 * array and legacy singular `author` string.
 *
 * The community organization reference is always appended as a baseline
 * author.
 */
export function resolveAuthorsFromFrontmatter(authors?: string | string[]): {
  authorGraphNodes: KnownEntity[]
  authorReferences: AuthorReference[]
} {
  const inputValues = !authors
    ? []
    : Array.isArray(authors)
      ? authors
      : [authors]
  const seen = new Set<string>()
  const values = inputValues
    .map((value) => value.trim())
    .filter((value) => {
      const key = value.toLowerCase()
      if (!key || seen.has(key)) return false

      seen.add(key)
      return true
    })
  const resolvedAuthors = values.map((name) => ({
    name,
    entity: resolveKnownEntities(name)[0],
  }))
  const authorGraphNodes = resolvedAuthors.flatMap(({ entity }) =>
    entity ? [entity] : []
  )
  const authorReferences = resolvedAuthors.map(({ name, entity }) =>
    entity ? { "@id": entity["@id"] } : { "@type": "Person" as const, name }
  )

  return {
    authorGraphNodes,
    authorReferences: [...authorReferences, REFERENCE.ETHEREUM_COMMUNITY],
  }
}
