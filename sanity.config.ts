import {defineConfig} from 'sanity'
import {defineLocations, presentationTool} from 'sanity/presentation'
import {structureTool} from 'sanity/structure'

import {blogPageSchemaTypes} from './src/lib/sanity/studio/schema-types/blog-page'
import {blogPostSchemaTypes} from './src/lib/sanity/studio/schema-types/blog-post'
import {contactPageSchemaTypes} from './src/lib/sanity/studio/schema-types/contact-page'
import {homePageSchemaTypes} from './src/lib/sanity/studio/schema-types/home-page'
import {platformPageSchemaTypes} from './src/lib/sanity/studio/schema-types/platform-page'
import {portalSharedSchemaTypes} from './src/lib/sanity/studio/schema-types/portal-shared'
import {salesPortalPageSchemaTypes} from './src/lib/sanity/studio/schema-types/sales-portal-page'
import {technicalResourcesPageSchemaTypes} from './src/lib/sanity/studio/schema-types/technical-resources-page'
import {parsePublicSanityEnv, studioBasePath} from './sanity.shared.js'

const singletonTypes = new Set([
  'homePage',
  'platformPage',
  'contactPage',
  'salesPortalPage',
  'technicalResourcesPage',
  'blogPage',
])
const useProcessEnv =
  typeof process !== 'undefined' && Boolean(process.env.PUBLIC_SANITY_PROJECT_ID)
const publicEnvSource = useProcessEnv ? process.env : import.meta.env
const {dataset, projectId} = parsePublicSanityEnv(
  publicEnvSource,
  useProcessEnv ? 'process.env' : 'import.meta.env',
)

const presentationLocations = {
  homePage: defineLocations({
    select: {
      title: 'hero.title',
    },
    resolve: (document) => ({
      locations: [
        {
          title: document?.title ?? 'Home Page',
          href: '/',
        },
      ],
    }),
  }),
  platformPage: defineLocations({
    select: {
      title: 'hero.title',
    },
    resolve: (document) => ({
      locations: [
        {
          title: document?.title ?? 'Platform Page',
          href: '/page',
        },
      ],
    }),
  }),
  contactPage: defineLocations({
    select: {
      title: 'address',
    },
    resolve: (document) => ({
      locations: [
        {
          title: document?.title ?? 'Contact Page',
          href: '/contact',
        },
      ],
    }),
  }),
  salesPortalPage: defineLocations({
    select: {
      title: 'hero.title',
    },
    resolve: (document) => ({
      locations: [
        {
          title: document?.title ?? 'Sales Portal',
          href: '/sales-portal',
        },
      ],
    }),
  }),
  technicalResourcesPage: defineLocations({
    select: {
      title: 'hero.title',
    },
    resolve: (document) => ({
      locations: [
        {
          title: document?.title ?? 'Technical Resources',
          href: '/technical-resources',
        },
      ],
    }),
  }),
  blogPage: defineLocations({
    select: {
      title: 'hero.title',
    },
    resolve: (document) => ({
      locations: [
        {
          title: document?.title ?? 'Blog',
          href: '/blog',
        },
      ],
    }),
  }),
}

export default defineConfig({
  name: 'default',
  title: 'CRXVSN Website',
  projectId,
  dataset,
  basePath: studioBasePath,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Home Page')
              .id('homePage')
              .child(S.document().schemaType('homePage').documentId('homePage')),
            S.listItem()
              .title('Platform Page')
              .id('platformPage')
              .child(S.document().schemaType('platformPage').documentId('platformPage')),
            S.listItem()
              .title('Contact Page')
              .id('contactPage')
              .child(S.document().schemaType('contactPage').documentId('contactPage')),
            S.listItem()
              .title('Sales Portal')
              .id('salesPortalPage')
              .child(S.document().schemaType('salesPortalPage').documentId('salesPortalPage')),
            S.listItem()
              .title('Technical Resources')
              .id('technicalResourcesPage')
              .child(
                S.document()
                  .schemaType('technicalResourcesPage')
                  .documentId('technicalResourcesPage'),
              ),
            S.divider(),
            S.listItem()
              .title('Blog Page')
              .id('blogPage')
              .child(S.document().schemaType('blogPage').documentId('blogPage')),
            S.documentTypeListItem('blogPost').title('Blog Posts'),
          ]),
    }),
    presentationTool({
      previewUrl: {
        initial: '/',
        previewMode: {
          enable: '/api/preview/enable',
          disable: '/api/preview/disable',
        },
      },
      resolve: {
        locations: presentationLocations,
      },
    }),
  ],
  schema: {
    types: [
      ...homePageSchemaTypes,
      ...platformPageSchemaTypes,
      ...contactPageSchemaTypes,
      ...portalSharedSchemaTypes,
      ...salesPortalPageSchemaTypes,
      ...technicalResourcesPageSchemaTypes,
      ...blogPageSchemaTypes,
      ...blogPostSchemaTypes,
    ],
  },
  document: {
    actions: (prev, context) =>
      singletonTypes.has(context.schemaType)
        ? prev.filter((action) => action.action !== 'duplicate' && action.action !== 'delete')
        : prev,
    newDocumentOptions: (prev, context) =>
      context.creationContext.type === 'global'
        ? prev.filter((templateItem) => !singletonTypes.has(templateItem.templateId ?? ''))
        : prev,
  },
})
