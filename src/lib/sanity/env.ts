import {parseSanityEnv, studioBasePath} from '../../../sanity.shared.js'

export const SANITY_STUDIO_PATH = studioBasePath

export const sanityEnv = parseSanityEnv(import.meta.env, 'import.meta.env')

export const SANITY_API_VERSION = sanityEnv.apiVersion
export const SANITY_PROJECT_ID = sanityEnv.projectId
export const SANITY_DATASET = sanityEnv.dataset
export const SANITY_PREVIEW_TOKEN = sanityEnv.previewToken
export const SANITY_PREVIEW_SECRET = sanityEnv.previewSecret
