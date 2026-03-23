import {defineQuery} from 'groq'
import {createReadClient} from '@/lib/sanity/client'

type ValueCardContent = {
  title: string
  description: string
  imageSrc: string
  imageAlt: string
}

type SolutionCardContent = {
  title: string
  description: string
}

type FeatureCardContent = {
  title: string
  description: string
  buttonLabel: string
  buttonHref: string
  imageSrc: string
  imageAlt: string
}

export type HomePageContent = {
  hero: {
    title: string
    subtitle: string
    description: string
    imageSrc: string
    imageAlt: string
  }
  valueCards: ValueCardContent[]
  ctaSection: {
    headline: string
    buttonLabel: string
    buttonHref: string
    imageSrc: string
    imageAlt: string
  }
  trainingSection: {
    videoIds: string[]
  }
  fieldSection: {
    title: string
    subtitle: string
  }
  solutionCards: SolutionCardContent[]
  featureCards: FeatureCardContent[]
}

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
  trainingSection{
    videoIds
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

export async function getHomePageContent(options?: {preview?: boolean}) {
  const preview = options?.preview ?? false

  const client = createReadClient(preview)
  const content = await client.fetch(homePageQuery)

  if (!content) {
    throw new Error('Missing published Sanity "homePage" document.')
  }

  return content as HomePageContent
}
