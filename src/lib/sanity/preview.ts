import type {APIContext} from 'astro'

export const SANITY_PREVIEW_COOKIE = '__sanity_preview'
export const SANITY_PREVIEW_PERSPECTIVE_PARAM = 'sanity-preview-perspective'

type AstroCookies = APIContext['cookies']
type PreviewSource = 'none' | 'cookie' | 'presentation'

const previewCookieOptions = {
  httpOnly: true,
  path: '/',
  sameSite: 'lax' as const,
  secure: import.meta.env.PROD,
}

export function enableSanityPreview(cookies: AstroCookies) {
  cookies.set(SANITY_PREVIEW_COOKIE, '1', previewCookieOptions)
}

export function disableSanityPreview(cookies: AstroCookies) {
  cookies.set(SANITY_PREVIEW_COOKIE, '', {
    ...previewCookieOptions,
    expires: new Date(0),
    maxAge: 0,
  })
}

export function isSanityPreviewEnabled(cookies: AstroCookies) {
  return cookies.get(SANITY_PREVIEW_COOKIE)?.value === '1'
}

export function getSanityPreviewState(url: URL, cookies: AstroCookies) {
  const perspective = url.searchParams.get(SANITY_PREVIEW_PERSPECTIVE_PARAM)

  if (perspective === 'drafts' || perspective === 'previewDrafts') {
    return {
      enabled: true,
      source: 'presentation' as PreviewSource,
    }
  }

  if (perspective === 'published') {
    return {
      enabled: false,
      source: 'presentation' as PreviewSource,
    }
  }

  return {
    enabled: isSanityPreviewEnabled(cookies),
    source: isSanityPreviewEnabled(cookies) ? ('cookie' as PreviewSource) : ('none' as PreviewSource),
  }
}

export function applySanityPreviewHeaders(headers: Headers) {
  headers.set('Cache-Control', 'no-store')
  headers.set('X-Robots-Tag', 'noindex, nofollow')
}

export function normalizePreviewRedirect(unsafePath: string | null | undefined, fallback = '/') {
  if (!unsafePath || !unsafePath.startsWith('/') || unsafePath.startsWith('//')) {
    return fallback
  }

  try {
    const normalizedUrl = new URL(unsafePath, 'http://localhost')
    return `${normalizedUrl.pathname}${normalizedUrl.search}${normalizedUrl.hash}`
  } catch {
    return fallback
  }
}

export function getPreviewDisableHref(pathname: string) {
  const redirectTo = normalizePreviewRedirect(pathname)
  return `/api/preview/disable?redirect=${encodeURIComponent(redirectTo)}`
}
