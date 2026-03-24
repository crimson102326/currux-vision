import type {APIRoute} from 'astro'
import {validatePreviewUrl} from '@sanity/preview-url-secret'

import {createReadClient} from '@/lib/sanity/client'
import {enablePreview} from '@/lib/sanity/preview'

export const prerender = false

export const GET: APIRoute = async ({cookies, request}) => {
  const {isValid, redirectTo = '/'} = await validatePreviewUrl(createReadClient(true), request.url)

  if (!isValid) {
    return new Response('Invalid secret', {status: 401})
  }

  enablePreview(cookies)

  const safePath = redirectTo.startsWith('/') && !redirectTo.startsWith('//') ? redirectTo : '/'
  return new Response(null, {
    status: 307,
    headers: {Location: safePath},
  })
}
