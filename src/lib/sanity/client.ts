import {createClient} from '@sanity/client'
import {stegaClean} from '@sanity/client/stega'

import {
  SANITY_API_VERSION,
  SANITY_DATASET,
  SANITY_PREVIEW_TOKEN,
  SANITY_PROJECT_ID,
} from '@/lib/sanity/env'

/**
 * Strip stega encoding from specific fields in a query result.
 * Use this for values interpolated into URLs, src attributes, or hrefs
 * where invisible characters would break the URL.
 * Display text (titles, descriptions) should keep stega for click-to-edit.
 */
export function cleanStega<T>(value: T): T {
  return stegaClean(value)
}

export function createReadClient(preview: boolean) {
  if (preview && !SANITY_PREVIEW_TOKEN) {
    throw new Error('Missing SANITY_PREVIEW_TOKEN. Required for Sanity draft preview.')
  }

  return createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
    apiVersion: SANITY_API_VERSION,
    useCdn: !preview,
    perspective: preview ? 'drafts' : 'published',
    token: preview ? SANITY_PREVIEW_TOKEN : undefined,
    stega: preview
      ? {enabled: true, studioUrl: '/studio'}
      : {enabled: false},
  })
}
