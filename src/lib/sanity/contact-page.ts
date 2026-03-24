import {defineQuery} from 'groq'

import {createReadClient, cleanStega} from '@/lib/sanity/client'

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

  return normalizeContactPageContent(content as ContactPageContent)
}

function normalizeContactPageContent(content: ContactPageContent): ContactPageContent {
  return {
    ...content,
    backgroundImage: {
      ...content.backgroundImage,
      imageSrc: cleanStega(content.backgroundImage.imageSrc),
    },
    socialLinks: content.socialLinks.map((link) => ({
      ...link,
      url: cleanStega(link.url),
    })),
  }
}
