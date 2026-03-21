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

type HomePageContent = Omit<
  NonNullable<HomePageQueryResult>,
  'hero' | 'ctaSection' | 'fieldSection' | 'valueCards' | 'featureCards'
> & {
  hero: NonNullable<NonNullable<HomePageQueryResult>['hero']> & {
    imageSrc: string
  }
  ctaSection: NonNullable<NonNullable<HomePageQueryResult>['ctaSection']> & {
    imageSrc: string
  }
  fieldSection: NonNullable<NonNullable<HomePageQueryResult>['fieldSection']>
  valueCards: Array<
    Omit<NonNullable<HomePageQueryResult>['valueCards'][number], 'imageSrc'> & {
      imageSrc: string
    }
  >
  featureCards: Array<
    Omit<NonNullable<HomePageQueryResult>['featureCards'][number], 'imageSrc'> & {
      imageSrc: string
    }
  >
}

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

function assertHomePageContent(content: HomePageQueryResult): asserts content is HomePageContent {
  if (!content) {
    throw new Error('Missing published Sanity "homePage" document.')
  }

  if (!content.hero || !content.hero.imageSrc) {
    throw new Error('Sanity "homePage.hero" is incomplete.')
  }

  if (!content.ctaSection || !content.ctaSection.imageSrc) {
    throw new Error('Sanity "homePage.ctaSection" is incomplete.')
  }

  if (!content.fieldSection) {
    throw new Error('Sanity "homePage.fieldSection" is incomplete.')
  }

  if (content.valueCards.some((card) => !card.imageSrc)) {
    throw new Error('Sanity "homePage.valueCards" contains a card without an image.')
  }

  if (content.featureCards.some((card) => !card.imageSrc)) {
    throw new Error('Sanity "homePage.featureCards" contains a card without an image.')
  }
}

export async function getHomePageContent(options?: {preview?: boolean}) {
  const preview = options?.preview ?? false

  const client = createReadClient(preview)
  const content = await client.fetch(homePageQuery)

  assertHomePageContent(content)

  return content
}

export type {HomePageContent}
