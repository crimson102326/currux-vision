import type {APIContext} from 'astro'

const COOKIE = '__sanity_preview'

const cookieOptions = {
  httpOnly: true,
  path: '/',
  sameSite: 'lax' as const,
  secure: import.meta.env.PROD,
}

export function isPreviewEnabled(cookies: APIContext['cookies']): boolean {
  return cookies.get(COOKIE)?.value === '1'
}

export function enablePreview(cookies: APIContext['cookies']): void {
  cookies.set(COOKIE, '1', cookieOptions)
}

export function disablePreview(cookies: APIContext['cookies']): void {
  cookies.delete(COOKIE, {path: '/'})
}
