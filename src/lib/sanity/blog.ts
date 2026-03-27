import {defineQuery} from 'groq'
import type {PortableTextBlock} from '@portabletext/types'
import {createReadClient, cleanStega} from '@/lib/sanity/client'

export type BlogPageContent = {
  hero: {
    title: string
    description: string | null
  }
}

export type BlogPostSummary = {
  title: string
  postKind: 'article' | 'external'
  publishedAt: string | null
  slug: string | null
  excerpt: string | null
  externalUrl: string | null
  coverImageSrc: string | null
  coverImageAlt: string | null
}

export type BlogPostDetail = BlogPostSummary & {
  body: PortableTextBlock[]
}

const blogPostsQuery = defineQuery(`*[_type == "blogPost" && published == true] | order(publishedAt desc) {
  title,
  postKind,
  publishedAt,
  "slug": slug.current,
  excerpt,
  externalUrl,
  "coverImageSrc": coverImage.asset->url,
  "coverImageAlt": coverImage.alt
}`)

const blogPostBySlugQuery = defineQuery(`*[_type == "blogPost" && published == true && postKind == "article" && slug.current == $slug][0] {
  title,
  postKind,
  publishedAt,
  "slug": slug.current,
  excerpt,
  "coverImageSrc": coverImage.asset->url,
  "coverImageAlt": coverImage.alt,
  body[]{
    ...,
    _type == "portableTextImage" => {
      ...,
      "url": asset->url,
      alt
    }
  }
}`)

function normalizeBlogPosts(posts: BlogPostSummary[]): BlogPostSummary[] {
  return posts.map((post) => ({
    ...post,
    slug: cleanStega(post.slug),
    externalUrl: cleanStega(post.externalUrl),
    coverImageSrc: cleanStega(post.coverImageSrc),
  }))
}

function normalizeBlogPost(post: BlogPostDetail): BlogPostDetail {
  return {
    ...post,
    slug: cleanStega(post.slug),
    coverImageSrc: cleanStega(post.coverImageSrc),
  }
}

const blogPageQuery = defineQuery(`*[_type == "blogPage" && _id == "blogPage"][0]{
  hero{
    title,
    description
  }
}`)

export async function getBlogPageContent(options?: {preview?: boolean}): Promise<BlogPageContent> {
  const preview = options?.preview ?? false
  const client = createReadClient(preview)
  const content = await client.fetch(blogPageQuery)

  if (!content) {
    throw new Error('Missing published Sanity "blogPage" document.')
  }

  return content as BlogPageContent
}

export async function getBlogPosts(options?: {preview?: boolean}) {
  const preview = options?.preview ?? false
  const client = createReadClient(preview)
  const posts = await client.fetch(blogPostsQuery)
  return normalizeBlogPosts((posts ?? []) as BlogPostSummary[])
}

export async function getBlogPostBySlug(slug: string, options?: {preview?: boolean}) {
  const preview = options?.preview ?? false
  const client = createReadClient(preview)
  const post = await client.fetch(blogPostBySlugQuery, {slug})

  if (!post) return null

  return normalizeBlogPost(post as BlogPostDetail)
}
