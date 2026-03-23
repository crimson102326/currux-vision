import type {APIRoute} from 'astro'

import {disableSanityPreview, normalizePreviewRedirect} from '@/lib/sanity/preview'

export const prerender = false

export const GET: APIRoute = async ({cookies, url}) => {
  disableSanityPreview(cookies)

  return new Response(null, {
    status: 307,
    headers: {
      Location: normalizePreviewRedirect(url.searchParams.get('redirect')),
    },
  })
}
