import { useState, useMemo } from 'react'

import type { SalesPortalPageContent } from '@/lib/sanity/sales-portal-page'
import type { TechnicalResourcesPageContent } from '@/lib/sanity/technical-resources-page'

type PortalCategories =
  | SalesPortalPageContent['categories']
  | TechnicalResourcesPageContent['categories']
type Category = NonNullable<PortalCategories>[number]
type Resource = NonNullable<NonNullable<Category['resources']>[number]>

function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <a
      href={resource.linkUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col rounded-2xl border border-border-light bg-surface p-8 transition-shadow hover:shadow-md"
    >
      {resource.thumbnailSrc ? (
        <img
          src={resource.thumbnailSrc}
          alt={resource.thumbnailAlt ?? ''}
          className="mb-6 w-full rounded-xl object-cover aspect-[4/3]"
        />
      ) : (
        <div className="mb-6 flex w-full items-center justify-center rounded-xl bg-background aspect-[4/3]">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-body-warm opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
          </svg>
        </div>
      )}

      <h3 className="font-inter font-medium text-[24px] leading-none tracking-[-0.02em] text-heading">
        {resource.title}
      </h3>

      <p className="mt-3 font-inter font-normal text-[16px] leading-[145%] tracking-[-0.005em] text-body-warm flex-1">
        {resource.description}
      </p>

      <span className="mt-6 inline-flex items-center gap-2 font-inter font-medium text-[16px] text-heading">
        {resource.linkText}
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
        </svg>
      </span>
    </a>
  )
}

export default function PortalResources({
  categories,
}: {
  categories: PortalCategories
}) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const allCategories = categories ?? []

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim()

    return allCategories
      .filter((cat) => !activeCategory || cat.title === activeCategory)
      .map((cat) => {
        if (!query) return cat

        const matchingResources = cat.resources?.filter(
          (r) =>
            r.title.toLowerCase().includes(query) ||
            r.description.toLowerCase().includes(query),
        )

        return { ...cat, resources: matchingResources ?? null }
      })
      .filter((cat) => !query || (cat.resources && cat.resources.length > 0))
  }, [allCategories, activeCategory, search])

  const totalResults = filtered.reduce(
    (sum, cat) => sum + (cat.resources?.length ?? 0),
    0,
  )

  return (
    <div className="mx-auto max-w-[1280px] px-4 md:px-6">
      <div className="flex flex-col gap-6 pb-[clamp(40px,5vw,80px)]">
        {/* Search + Filter bar */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-full max-w-2xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-heading-light"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <input
              type="text"
              placeholder="Search resources..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-border bg-background py-3 pl-12 pr-4 font-inter text-[16px] text-heading placeholder:text-heading-light focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveCategory(null)}
              className={`rounded-xl px-5 py-2.5 font-inter text-[14px] font-medium transition-colors ${
                activeCategory === null
                  ? 'bg-heading text-white'
                  : 'bg-surface text-heading hover:opacity-80'
              }`}
            >
              All
            </button>
            {allCategories.map((cat) => (
              <button
                key={cat.title}
                onClick={() =>
                  setActiveCategory(
                    activeCategory === cat.title ? null : cat.title,
                  )
                }
                className={`rounded-xl px-5 py-2.5 font-inter text-[14px] font-medium transition-colors ${
                  activeCategory === cat.title
                    ? 'bg-heading text-white'
                    : 'bg-surface text-heading hover:opacity-80'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {totalResults === 0 ? (
          <div className="py-20 text-center">
            <p className="font-inter text-[18px] text-heading-light">
              No resources found
              {search && (
                <>
                  {' '}for "<span className="text-heading">{search}</span>"
                </>
              )}
            </p>
          </div>
        ) : (
          filtered.map((category) => (
            <div key={category.title} className="pt-[clamp(20px,3vw,40px)]">
              <h2 className="font-inter font-normal text-[clamp(32px,3.5vw,48px)] leading-[110%] tracking-[-0.02em] text-heading text-center">
                {category.title}
              </h2>
              {category.description && (
                <p className="mt-6 font-inter font-medium text-[clamp(16px,1.2vw,18px)] leading-[145%] tracking-[-0.005em] text-body-warm text-center">
                  {category.description}
                </p>
              )}
              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {category.resources?.map((resource) => (
                  <ResourceCard key={resource.linkUrl} resource={resource} />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
