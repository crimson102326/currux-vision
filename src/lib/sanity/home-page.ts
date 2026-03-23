import {createClient} from '@sanity/client'
import {defineQuery} from 'groq'
import type {HomePageQueryResult} from '../../../sanity.types'
import {
  SANITY_API_VERSION,
  SANITY_DATASET,
  SANITY_PREVIEW_TOKEN,
  SANITY_PROJECT_ID,
} from '@/lib/sanity/env'

const homePageQuery = defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
  hero{
    title,
    subtitle,
    description,
    "imageSrc": image.asset->url,
    "imageAlt": image.alt
  },
  "valueCards": valueCards[]{
    title,
    description,
    "imageSrc": image.asset->url,
    "imageAlt": image.alt
  },
  ctaSection{
    headline,
    buttonLabel,
    buttonHref,
    "imageSrc": image.asset->url,
    "imageAlt": image.alt
  },
  fieldSection{
    title,
    subtitle
  },
  "solutionCards": solutionCards[]{
    title,
    description
  },
  "featureCards": featureCards[]{
    title,
    description,
    buttonLabel,
    buttonHref,
    "imageSrc": image.asset->url,
    "imageAlt": image.alt
  }
}`)

function createReadClient(preview: boolean) {
  return createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
    apiVersion: SANITY_API_VERSION,
    useCdn: !preview,
    perspective: preview ? 'previewDrafts' : 'published',
    token: preview ? SANITY_PREVIEW_TOKEN : undefined,
  })
}

export async function getHomePageContent(options?: {preview?: boolean}) {
  const preview = options?.preview ?? false

  const client = createReadClient(preview)
  const content = await client.fetch(homePageQuery)

  if (!content) {
    throw new Error('Missing published Sanity "homePage" document.')
  }

  return content
}
