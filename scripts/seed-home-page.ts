import {createReadStream} from 'node:fs'
import {basename, resolve} from 'node:path'

import {createClient} from '@sanity/client'

import {getSanityPublicEnvFromProcessEnv} from '../sanity.shared.js'
import {homePageInitialValue} from '../src/lib/sanity/studio/schema-types/home-page'

const dryRun = process.argv.includes('--dry-run')
const {apiVersion, dataset, projectId} = getSanityPublicEnvFromProcessEnv()
const writeToken = process.env.SANITY_WRITE_TOKEN?.trim()

if (!dryRun && !writeToken) {
  throw new Error('Missing required Sanity write token in process.env: SANITY_WRITE_TOKEN.')
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token: writeToken,
  useCdn: false,
})

const imageSpecs = {
  hero: {
    path: 'public/images/hero-product.png',
    alt: 'CRXVSN Product',
  },
  valueCards: [
    {
      key: 'nativeIntegration',
      path: 'public/images/values/native-integration.png',
      alt: 'Native Integration',
    },
    {
      key: 'reliableDetection',
      path: 'public/images/values/reliable-detection.png',
      alt: 'Reliable Detection & Actuation',
    },
    {
      key: 'responsiveSupport',
      path: 'public/images/values/responsive-support.png',
      alt: 'Responsive Support',
    },
  ],
  ctaSection: {
    path: 'public/images/currux-vision-g3-back.png',
    alt: 'Currux Vision G3 back view',
  },
  featureCards: [
    {
      key: 'aiDetection',
      path: 'public/images/features/ai-detection.png',
      alt: 'AI detection feature',
    },
    {
      key: 'legacyCameras',
      path: 'public/images/features/legacy-cameras.png',
      alt: 'Legacy camera upgrade feature',
    },
    {
      key: 'harshWeather',
      path: 'public/images/features/harsh-weather.png',
      alt: 'Harsh weather detection feature',
    },
    {
      key: 'technicalTraining',
      path: 'public/images/features/technical-training.png',
      alt: 'Technical training feature',
    },
    {
      key: 'corridorControl',
      path: 'public/images/features/corridor-control.png',
      alt: 'Adaptive signal coordination feature',
    },
  ],
} as const

type UploadedImageReference = {
  _type: 'imageWithAlt'
  alt: string
  asset: {
    _type: 'reference'
    _ref: string
  }
}

async function uploadImage(path: string, alt: string): Promise<UploadedImageReference> {
  const absolutePath = resolve(path)

  if (dryRun) {
    console.log(`[dry-run] would upload ${absolutePath}`)
    return {
      _type: 'imageWithAlt',
      alt,
      asset: {
        _type: 'reference',
        _ref: `dry-run:${basename(path)}`,
      },
    }
  }

  const asset = await client.assets.upload('image', createReadStream(absolutePath), {
    filename: basename(absolutePath),
  })

  return {
    _type: 'imageWithAlt',
    alt,
    asset: {
      _type: 'reference',
      _ref: asset._id,
    },
  }
}

async function seedHomePage() {
  const heroImage = await uploadImage(imageSpecs.hero.path, imageSpecs.hero.alt)
  const ctaImage = await uploadImage(imageSpecs.ctaSection.path, imageSpecs.ctaSection.alt)
  const valueCardImages = await Promise.all(
    imageSpecs.valueCards.map((image) => uploadImage(image.path, image.alt)),
  )
  const featureCardImages = await Promise.all(
    imageSpecs.featureCards.map((image) => uploadImage(image.path, image.alt)),
  )

  const document = {
    _id: 'homePage',
    _type: 'homePage',
    hero: {
      ...homePageInitialValue.hero,
      image: heroImage,
    },
    valueCards: homePageInitialValue.valueCards.map((card, index) => ({
      ...card,
      _type: 'valueCard',
      _key: imageSpecs.valueCards[index].key,
      image: valueCardImages[index],
    })),
    ctaSection: {
      ...homePageInitialValue.ctaSection,
      image: ctaImage,
    },
    trainingSection: homePageInitialValue.trainingSection,
    fieldSection: homePageInitialValue.fieldSection,
    solutionCards: homePageInitialValue.solutionCards.map((card, index) => ({
      ...card,
      _type: 'solutionCard',
      _key: `solution-${index + 1}`,
    })),
    featureCards: homePageInitialValue.featureCards.map((card, index) => ({
      ...card,
      _type: 'featureCard',
      _key: imageSpecs.featureCards[index].key,
      image: featureCardImages[index],
    })),
  }

  if (dryRun) {
    console.log('[dry-run] would createOrReplace "homePage" with uploaded image references')
    console.log(JSON.stringify(document, null, 2))
    return
  }

  await client.createOrReplace(document)
  console.log('Seeded published Sanity "homePage" document with uploaded images.')
}

await seedHomePage()
