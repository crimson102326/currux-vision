import {defineQuery} from 'groq'

import {createReadClient} from '@/lib/sanity/client'

export type SocialPlatform = 'facebook' | 'twitter' | 'youtube' | 'linkedin'

export type ContactPageContent = {
  backgroundImage: {
    imageSrc: string
    imageAlt: string
  }
  address: string
  phone: string
  email: string
  socialLinks: Array<{
    platform: SocialPlatform
    url: string
  }>
}

const contactPageQuery = defineQuery(`*[_type == "contactPage" && _id == "contactPage"][0]{
  backgroundImage{
    "imageSrc": asset->url,
    "imageAlt": alt
  },
  address,
  phone,
  email,
  "socialLinks": socialLinks[]{
    platform,
    url
  }
}`)

export async function getContactPageContent(options?: {preview?: boolean}) {
  const preview = options?.preview ?? false

  const client = createReadClient(preview)
  const content = await client.fetch(contactPageQuery)

  if (!content) {
    throw new Error('Missing published Sanity "contactPage" document.')
  }

  return content as ContactPageContent
}
