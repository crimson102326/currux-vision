import {createClient} from '@sanity/client'

import {
  SANITY_API_VERSION,
  SANITY_DATASET,
  SANITY_PREVIEW_TOKEN,
  SANITY_PROJECT_ID,
} from '@/lib/sanity/env'

export function createReadClient(preview: boolean) {
  return createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
    apiVersion: SANITY_API_VERSION,
    useCdn: !preview,
    perspective: preview ? 'previewDrafts' : 'published',
    token: preview ? SANITY_PREVIEW_TOKEN : undefined,
  })
}
