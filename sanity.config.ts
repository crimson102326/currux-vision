import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'

import {contactPageSchemaTypes} from './src/lib/sanity/studio/schema-types/contact-page'
import {homePageSchemaTypes} from './src/lib/sanity/studio/schema-types/home-page'
import {platformPageSchemaTypes} from './src/lib/sanity/studio/schema-types/platform-page'
import {parsePublicSanityEnv, studioBasePath} from './sanity.shared.js'

const singletonTypes = new Set(['homePage', 'platformPage', 'contactPage'])
const useProcessEnv =
  typeof process !== 'undefined' && Boolean(process.env.PUBLIC_SANITY_PROJECT_ID)
const publicEnvSource = useProcessEnv ? process.env : import.meta.env
const {dataset, projectId} = parsePublicSanityEnv(
  publicEnvSource,
  useProcessEnv ? 'process.env' : 'import.meta.env',
)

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
          ]),
    }),
  ],
  schema: {
    types: [...homePageSchemaTypes, ...platformPageSchemaTypes, ...contactPageSchemaTypes],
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
