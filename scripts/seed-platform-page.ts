import {createReadStream} from 'node:fs'
import {basename, resolve} from 'node:path'

import {createClient} from '@sanity/client'

import {getSanityPublicEnvFromProcessEnv} from '../sanity.shared.js'
import {platformPageInitialValue} from '../src/lib/sanity/studio/schema-types/platform-page'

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
    path: 'public/images/page/virtual-monitoring-center.png',
    alt: 'Virtual Monitoring Center',
  },
  featureCards: [
    {
      key: 'cloudPlatform',
      path: 'public/images/page/cloud-platform.png',
      alt: 'The Cloud Platform',
    },
    {
      key: 'virtualTraffic',
      path: 'public/images/page/virtual-traffic.png',
      alt: 'Virtual Traffic Monitoring Center',
    },
    {
      key: 'vtmcData',
      path: 'public/images/page/vtmc-data.png',
      alt: 'VTMC Data Module',
    },
    {
      key: 'detectionZones',
      path: 'public/images/page/detection-zones.png',
      alt: 'Advanced Detection Zones',
    },
    {
      key: 'signalTimings',
      path: 'public/images/page/signal-timings.png',
      alt: 'Optimized Signal Timing Recommendations',
    },
    {
      key: 'autoReports',
      path: 'public/images/page/auto-reports.png',
      alt: 'Automatically Generated Reports',
    },
    {
      key: 'redExtension',
      path: 'public/images/page/red-extension.png',
      alt: 'Red Extension',
    },
    {
      key: 'eventNotifications',
      path: 'public/images/page/event-notifications.png',
      alt: 'Event Detection Notifications',
    },
  ],
  modulesSection: {
    path: 'public/images/page/additional-modules.png',
    alt: 'Additional Modules',
  },
  additionalFeatureCards: [
    {
      key: 'adaptiveSignalCoordination',
      path: 'public/images/features/corridor-control.png',
      alt: 'Adaptive Signal Coordination',
    },
    {
      key: 'fieldFocusedTraining',
      path: 'public/images/features/technical-training.png',
      alt: 'Field-Focused Technical Training',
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

async function seedPlatformPage() {
  const heroImage = await uploadImage(imageSpecs.hero.path, imageSpecs.hero.alt)
  const modulesSectionImage = await uploadImage(
    imageSpecs.modulesSection.path,
    imageSpecs.modulesSection.alt,
  )
  const featureCardImages = await Promise.all(
    imageSpecs.featureCards.map((image) => uploadImage(image.path, image.alt)),
  )
  const additionalFeatureCardImages = await Promise.all(
    imageSpecs.additionalFeatureCards.map((image) => uploadImage(image.path, image.alt)),
  )

  const document = {
    _id: 'platformPage',
    _type: 'platformPage',
    hero: {
      ...platformPageInitialValue.hero,
      image: heroImage,
    },
    featureCards: platformPageInitialValue.featureCards.map((card, index) => ({
      ...card,
      _type: 'featureCard',
      _key: imageSpecs.featureCards[index].key,
      image: featureCardImages[index],
    })),
    modulesSection: {
      ...platformPageInitialValue.modulesSection,
      image: modulesSectionImage,
    },
    moduleCards: platformPageInitialValue.moduleCards.map((card, index) => ({
      ...card,
      _type: 'solutionCard',
      _key: `module-${index + 1}`,
    })),
    additionalFeatureCards: platformPageInitialValue.additionalFeatureCards.map((card, index) => ({
      ...card,
      _type: 'featureCard',
      _key: imageSpecs.additionalFeatureCards[index].key,
      image: additionalFeatureCardImages[index],
    })),
    trainingSection: platformPageInitialValue.trainingSection,
  }

  if (dryRun) {
    console.log('[dry-run] would createOrReplace "platformPage" with uploaded image references')
    console.log(JSON.stringify(document, null, 2))
    return
  }

  await client.createOrReplace(document)
  console.log('Seeded published Sanity "platformPage" document with uploaded images.')
}

await seedPlatformPage()
