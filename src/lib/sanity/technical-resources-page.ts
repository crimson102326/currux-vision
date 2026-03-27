import {defineQuery} from 'groq'
import {createReadClient, cleanStega} from '@/lib/sanity/client'
import type {TechnicalResourcesPageQueryResult} from '../../../sanity.types'

export type TechnicalResourcesPageContent =
  NonNullable<TechnicalResourcesPageQueryResult>

const technicalResourcesPageQuery = defineQuery(`*[_type == "technicalResourcesPage" && _id == "technicalResourcesPage"][0]{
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

function normalizeTechnicalResourcesPageContent(
  content: TechnicalResourcesPageContent,
): TechnicalResourcesPageContent {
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

export async function getTechnicalResourcesPageContent(options?: {
  preview?: boolean
}) {
  const preview = options?.preview ?? false

  const client = createReadClient(preview)
  const content = await client.fetch(technicalResourcesPageQuery)

  if (!content) {
    throw new Error(
      'Missing published Sanity "technicalResourcesPage" document.',
    )
  }

  return normalizeTechnicalResourcesPageContent(content)
}
