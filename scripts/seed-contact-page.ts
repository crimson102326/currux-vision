import {createReadStream} from 'node:fs'
import {basename, resolve} from 'node:path'

import {createClient} from '@sanity/client'

import {getSanityPublicEnvFromProcessEnv} from '../sanity.shared.js'
import {contactPageInitialValue} from '../src/lib/sanity/studio/schema-types/contact-page'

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

async function seedContactPage() {
  const backgroundImage = await uploadImage(
    'public/images/contact/building.png',
    'Currux Vision office building',
  )

  const document = {
    _id: 'contactPage',
    _type: 'contactPage',
    backgroundImage,
    address: contactPageInitialValue.address,
    phone: contactPageInitialValue.phone,
    email: contactPageInitialValue.email,
    socialLinks: contactPageInitialValue.socialLinks.map((link, index) => ({
      ...link,
      _type: 'object',
      _key: `${link.platform}-${index + 1}`,
    })),
  }

  if (dryRun) {
    console.log('[dry-run] would createOrReplace "contactPage" with uploaded image references')
    console.log(JSON.stringify(document, null, 2))
    return
  }

  await client.createOrReplace(document)
  console.log('Seeded published Sanity "contactPage" document with uploaded image reference.')
}

await seedContactPage()
