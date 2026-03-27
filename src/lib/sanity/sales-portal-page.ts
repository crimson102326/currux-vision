import {defineQuery} from 'groq'
import {createReadClient, cleanStega} from '@/lib/sanity/client'
import type {SalesPortalPageQueryResult} from '../../../sanity.types'

export type SalesPortalPageContent = NonNullable<SalesPortalPageQueryResult>

const salesPortalPageQuery = defineQuery(`*[_type == "salesPortalPage" && _id == "salesPortalPage"][0]{
  hero{
    title,
    description
  },
  "categories": categories[]{
    title,
    description,
    "resources": resources[]{
      title,
      description,
      linkUrl,
      linkText,
      "thumbnailSrc": thumbnail.asset->url,
      "thumbnailAlt": thumbnail.alt
    }
  }
}`)

function normalizeSalesPortalPageContent(
  content: SalesPortalPageContent,
): SalesPortalPageContent {
  return {
    ...content,
    categories:
      content.categories?.map((category) => ({
        ...category,
        resources:
          category.resources?.map((resource) => ({
            ...resource,
            linkUrl: cleanStega(resource.linkUrl),
            thumbnailSrc: cleanStega(resource.thumbnailSrc),
          })) ?? null,
      })) ?? null,
  }
}

export async function getSalesPortalPageContent(options?: {preview?: boolean}) {
  const preview = options?.preview ?? false

  const client = createReadClient(preview)
  const content = await client.fetch(salesPortalPageQuery)

  if (!content) {
    throw new Error('Missing published Sanity "salesPortalPage" document.')
  }

  return normalizeSalesPortalPageContent(content)
}
