import {defineCliConfig} from 'sanity/cli'

import {loadSanityEnv} from './sanity.shared.js'

const {dataset, projectId} = loadSanityEnv()

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  typegen: {
    path: './src/**/*.{ts,tsx,js,jsx,astro}',
    schema: 'schema.json',
    generates: './sanity.types.ts',
    overloadClientMethods: true,
  },
})
