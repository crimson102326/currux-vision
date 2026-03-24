import {defineQuery} from 'groq'

import {createReadClient, cleanStega} from '@/lib/sanity/client'

type FeatureCardContent = {
  title: string
  description: string
  buttonLabel: string
  buttonHref: string
  imageSrc: string
  imageAlt: string
}

type SolutionCardContent = {
  title: string
  description: string
}

export type PlatformPageContent = {
  hero: {
    title: string
    description: string
    imageSrc: string
    imageAlt: string
  }
  featureCards: FeatureCardContent[]
  modulesSection: {
    title: string
    subtitle: string
    imageSrc: string
    imageAlt: string
  }
  moduleCards: SolutionCardContent[]
  additionalFeatureCards: FeatureCardContent[]
  trainingSection: {
    title: string
    subtitle: string
    videoIds: string[]
  }
}

const platformPageQuery = defineQuery(`*[_type == "platformPage" && _id == "platformPage"][0]{
  hero{
    title,
    description,
    "imageSrc": image.asset->url,
    "imageAlt": image.alt
  },
  "featureCards": featureCards[]{
    title,
    description,
    buttonLabel,
    buttonHref,
    "imageSrc": image.asset->url,
    "imageAlt": image.alt
  },
  modulesSection{
    title,
    subtitle,
    "imageSrc": image.asset->url,
    "imageAlt": image.alt
  },
  "moduleCards": moduleCards[]{
    title,
    description
  },
  "additionalFeatureCards": additionalFeatureCards[]{
    title,
    description,
    buttonLabel,
    buttonHref,
    "imageSrc": image.asset->url,
    "imageAlt": image.alt
  },
  trainingSection{
    title,
    subtitle,
    videoIds
  }
}`)

export async function getPlatformPageContent(options?: {preview?: boolean}) {
  const preview = options?.preview ?? false

  const client = createReadClient(preview)
  const content = await client.fetch(platformPageQuery)

  if (!content) {
    throw new Error('Missing published Sanity "platformPage" document.')
  }

  return normalizePlatformPageContent(content as PlatformPageContent)
}

function normalizePlatformPageContent(content: PlatformPageContent): PlatformPageContent {
  return {
    ...content,
    hero: {
      ...content.hero,
      imageSrc: cleanStega(content.hero.imageSrc),
    },
    featureCards: content.featureCards.map((card) => ({
      ...card,
      buttonHref: cleanStega(card.buttonHref),
      imageSrc: cleanStega(card.imageSrc),
    })),
    modulesSection: {
      ...content.modulesSection,
      imageSrc: cleanStega(content.modulesSection.imageSrc),
    },
    additionalFeatureCards: content.additionalFeatureCards.map((card) => ({
      ...card,
      buttonHref: cleanStega(card.buttonHref),
      imageSrc: cleanStega(card.imageSrc),
    })),
    trainingSection: {
      ...content.trainingSection,
      videoIds: cleanStega(content.trainingSection.videoIds),
    },
  }
}
