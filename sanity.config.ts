import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'

import {homePageSchemaTypes} from './src/lib/sanity/studio/schema-types/home-page'
import {parsePublicSanityEnv, studioBasePath} from './sanity.shared.js'

const singletonTypes = new Set(['homePage'])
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
          ]),
    }),
  ],
  schema: {
    types: homePageSchemaTypes,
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
