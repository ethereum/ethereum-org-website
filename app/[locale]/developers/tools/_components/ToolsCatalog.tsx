"use client"

import { memo, useMemo } from "react"

import { useCatalogModal } from "@/components/CatalogDetailModal"
import FilterableCatalog from "@/components/FilterableCatalog"
import CatalogNavGroup from "@/components/FilterableCatalog/CatalogNavGroup"
import type {
  CatalogFilterState,
  CatalogNavGroupConfig,
} from "@/components/FilterableCatalog/types"
import { BaseLink } from "@/components/ui/Link"

import type {
  CatalogToolCard,
  DeveloperToolsCategory,
  ToolCardData,
} from "@/lib/utils/developerToolsData"
import { getToolKey } from "@/lib/utils/getToolKey"
import { numberFormat } from "@/lib/utils/numbers"

import ToolCard from "./ToolCard"
import ToolDetailModal, { type ToolModalLabels } from "./ToolDetailModal"

const SUGGEST_RESOURCE_ISSUE_URL =
  "https://github.com/ethereum/builder-resources/issues/new?template=add-resource.yml"

/** Doubles as the URL query param, so a subcategory is linkable: `?sub=<id>` */
const SUBCATEGORY_FILTER_KEY = "sub"

type ToolsCatalogProps = {
  locale: string
  /** Slim projection: only what this island reads crosses to the client. */
  tools: CatalogToolCard[]
  categories: DeveloperToolsCategory[]
  categoryLabels: Record<string, string>
  subcategoryLabels: Record<string, string>
  countByCategory: Record<string, number>
  countBySubcategory: Record<string, number>
  totalCount: number
  labels: {
    searchPlaceholder: string
    allCategories: string
    resultsLabel: string
    noResults: string
    cropsNative: string
    filtersToggle: string
    applyLabel: string
    closeLabel: string
    suggestButton: string
    modal: ToolModalLabels
  }
  currentCategoryId?: string
}

function normalize(value: string): string {
  return value.toLowerCase().trim()
}

function getCategoryLabel(
  categoryId: string,
  categoryLabels: Record<string, string>
): string {
  return categoryLabels[categoryId] || categoryId
}

function getSubcategoryLabel(
  subcategoryId: string,
  subcategoryLabels: Record<string, string>
): string {
  return subcategoryLabels[subcategoryId] || subcategoryId
}

/**
 * Ranking score, falling back to the star count `toToolCard` already reduced
 * from the repo list — the client never sees the repos themselves.
 */
function getToolSortScore(tool: ToolCardData): number {
  if (typeof tool.resource_score === "number") {
    return tool.resource_score
  }
  return tool.stargazers ?? 0
}

type ToolsResultsProps = {
  locale: string
  tools: ToolCardData[]
  categories: DeveloperToolsCategory[]
  categoryLabels: Record<string, string>
  subcategoryLabels: Record<string, string>
  onOpen: (key: string) => void
  cropsNativeLabel: string
}

const ToolsResults = memo(function ToolsResults({
  locale,
  tools,
  categories,
  categoryLabels,
  subcategoryLabels,
  onOpen,
  cropsNativeLabel,
}: ToolsResultsProps) {
  const nf = numberFormat(locale)

  const groupedTools = useMemo(() => {
    const toolsByCategory = new Map<string, ToolCardData[]>()
    for (const tool of tools) {
      const existing = toolsByCategory.get(tool.categoryId)
      if (existing) {
        existing.push(tool)
      } else {
        toolsByCategory.set(tool.categoryId, [tool])
      }
    }

    return categories
      .map((category) => {
        const categoryTools = toolsByCategory.get(category.id) || []
        const toolsBySubcategory = new Map<string, ToolCardData[]>()

        for (const tool of categoryTools) {
          const existing = toolsBySubcategory.get(tool.subcategory_id)
          if (existing) {
            existing.push(tool)
          } else {
            toolsBySubcategory.set(tool.subcategory_id, [tool])
          }
        }

        const subcategoryGroups = category.subcategories
          .map((subcategory) => {
            const subcategoryTools =
              toolsBySubcategory.get(subcategory.id)?.slice() || []
            subcategoryTools.sort((a, b) => {
              // CROPS Native tools lead their subcategory, ranked among themselves as usual
              const cropsDiff =
                Number(!!b.crops_native) - Number(!!a.crops_native)
              if (cropsDiff !== 0) return cropsDiff
              const scoreDiff = getToolSortScore(b) - getToolSortScore(a)
              if (scoreDiff !== 0) return scoreDiff
              return a.name.localeCompare(b.name)
            })
            return {
              subcategory,
              tools: subcategoryTools,
            }
          })
          .filter((group) => group.tools.length > 0)

        return {
          category,
          subcategoryGroups,
          count: subcategoryGroups.reduce(
            (total, group) => total + group.tools.length,
            0
          ),
        }
      })
      .filter((group) => group.count > 0)
  }, [categories, tools])

  return (
    <>
      {groupedTools.map(({ category, subcategoryGroups, count }) => (
        <div key={category.id} className="space-y-4">
          <div className="flex items-baseline gap-2 border-b pb-2">
            <h2 className="text-h4">
              {getCategoryLabel(category.id, categoryLabels)}
            </h2>
            <span className="text-xs text-body-medium">
              ({nf.format(count)})
            </span>
          </div>

          <div className="space-y-6">
            {subcategoryGroups.map(
              ({ subcategory, tools: subcategoryTools }) => (
                <div key={subcategory.id} className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-sm font-normal text-body-medium">
                      {getSubcategoryLabel(subcategory.id, subcategoryLabels)}
                    </h3>
                    <span className="text-xs text-body-medium">
                      ({nf.format(subcategoryTools.length)})
                    </span>
                  </div>
                  <div className="grid grid-cols-auto-3 gap-x-8">
                    {subcategoryTools.map((tool) => (
                      <ToolCard
                        key={getToolKey(tool)}
                        tool={tool}
                        onOpen={onOpen}
                        cropsNativeLabel={cropsNativeLabel}
                      />
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      ))}
    </>
  )
})

export default function ToolsCatalog({
  locale,
  tools,
  categories,
  categoryLabels,
  subcategoryLabels,
  countByCategory,
  countBySubcategory,
  totalCount,
  labels,
  currentCategoryId,
}: ToolsCatalogProps) {
  const { openId, open, close } = useCatalogModal()
  const openTool = openId
    ? tools.find((tool) => getToolKey(tool) === openId)
    : undefined

  // A `?sub=` that matches no tool on this page (stale link, other category) is ignored.
  const pageSubcategoryIds = useMemo(
    () => new Set(tools.map((tool) => tool.subcategory_id)),
    [tools]
  )
  const getSubcategoryFilter = (state: CatalogFilterState) => {
    const raw = state[SUBCATEGORY_FILTER_KEY]
    return typeof raw === "string" && pageSubcategoryIds.has(raw)
      ? raw
      : undefined
  }

  const navConfig: CatalogNavGroupConfig = {
    allLabel: labels.allCategories,
    allHref: "/developers/tools/",
    allCount: totalCount,
    items: categories.map((category) => {
      const href = `/developers/tools/categories/${category.id}/`
      // A category page holds only its own tools, so every other category's
      // subcategories link out instead of filtering.
      const isFilterable =
        !currentCategoryId || currentCategoryId === category.id
      return {
        id: category.id,
        label: getCategoryLabel(category.id, categoryLabels),
        href,
        count: countByCategory[category.id] || 0,
        isCurrent: currentCategoryId === category.id,
        children: category.subcategories.map((subcategory) => ({
          id: subcategory.id,
          label: getSubcategoryLabel(subcategory.id, subcategoryLabels),
          count: countBySubcategory[subcategory.id] || 0,
          href: isFilterable
            ? undefined
            : `${href}?${SUBCATEGORY_FILTER_KEY}=${subcategory.id}`,
        })),
      }
    }),
  }

  const filterTool = (
    tool: ToolCardData,
    state: CatalogFilterState,
    query: string
  ) => {
    const subcategoryId = getSubcategoryFilter(state)
    if (subcategoryId && tool.subcategory_id !== subcategoryId) return false

    const normalizedQuery = normalize(query)
    if (!normalizedQuery) return true

    const searchableText = [
      tool.name,
      tool.description,
      getCategoryLabel(tool.categoryId, categoryLabels),
      getSubcategoryLabel(tool.subcategory_id, subcategoryLabels),
      ...tool.tags,
    ]
      .join(" ")
      .toLowerCase()
    return searchableText.includes(normalizedQuery)
  }

  return (
    <>
      <FilterableCatalog
        locale={locale}
        items={tools}
        filterFn={filterTool}
        labels={{
          searchPlaceholder: labels.searchPlaceholder,
          resultsLabel: labels.resultsLabel,
          noResults: labels.noResults,
          filtersToggle: labels.filtersToggle,
          applyLabel: labels.applyLabel,
          closeLabel: labels.closeLabel,
        }}
        mobileVariant="sheet"
        urlParamKey={SUBCATEGORY_FILTER_KEY}
        closeMobileOnSelect
        renderSidebar={({ state, setFilter }) => (
          <CatalogNavGroup
            locale={locale}
            config={navConfig}
            selectedChildId={getSubcategoryFilter(state)}
            onSelectChild={(childId) =>
              setFilter(SUBCATEGORY_FILTER_KEY, childId)
            }
          />
        )}
        sidebarFooter={
          <BaseLink
            href={SUGGEST_RESOURCE_ISSUE_URL}
            className="flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-sm text-body-medium no-underline hover:bg-background-highlight hover:text-primary"
          >
            {labels.suggestButton}
          </BaseLink>
        }
        renderResults={(filteredTools) => (
          <ToolsResults
            locale={locale}
            tools={filteredTools}
            categories={categories}
            categoryLabels={categoryLabels}
            subcategoryLabels={subcategoryLabels}
            onOpen={open}
            cropsNativeLabel={labels.cropsNative}
          />
        )}
      />
      {openTool && (
        <ToolDetailModal
          tool={openTool}
          labels={labels.modal}
          onClose={close}
        />
      )}
    </>
  )
}
