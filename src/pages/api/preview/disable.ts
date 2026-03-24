import type {APIRoute} from 'astro'

import {disablePreview} from '@/lib/sanity/preview'

export const prerender = false

export const GET: APIRoute = async ({cookies, url}) => {
  disablePreview(cookies)

  const redirect = url.searchParams.get('redirect')
  const safePath = redirect?.startsWith('/') && !redirect.startsWith('//') ? redirect : '/'
  return new Response(null, {
    status: 307,
    headers: {Location: safePath},
  })
}
