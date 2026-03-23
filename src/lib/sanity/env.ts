import {parseSanityEnv} from '../../../sanity.shared.js'

export const sanityEnv = parseSanityEnv(import.meta.env, 'import.meta.env')

export const SANITY_API_VERSION = sanityEnv.apiVersion
export const SANITY_PROJECT_ID = sanityEnv.projectId
export const SANITY_DATASET = sanityEnv.dataset
export const SANITY_PREVIEW_TOKEN = sanityEnv.previewToken
