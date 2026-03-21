export const studioBasePath = '/studio'
export const defaultSanityApiVersion = '2026-03-20'

function readNonEmptyString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export function parsePublicSanityEnv(source, sourceName = 'environment') {
  const config = {
    projectId: readNonEmptyString(source.PUBLIC_SANITY_PROJECT_ID),
    dataset: readNonEmptyString(source.PUBLIC_SANITY_DATASET),
    apiVersion:
      readNonEmptyString(source.PUBLIC_SANITY_API_VERSION) || defaultSanityApiVersion,
  }

  const missingKeys = [
    ['PUBLIC_SANITY_PROJECT_ID', config.projectId],
    ['PUBLIC_SANITY_DATASET', config.dataset],
    ['PUBLIC_SANITY_API_VERSION', config.apiVersion],
  ]
    .filter(([, value]) => !value)
    .map(([key]) => key)

  if (missingKeys.length > 0) {
    throw new Error(
      `Missing required public Sanity environment variables in ${sourceName}: ${missingKeys.join(', ')}.`,
    )
  }

  return config
}

export function parseSanityEnv(source, sourceName = 'environment') {
  const config = {
    ...parsePublicSanityEnv(source, sourceName),
    previewToken: readNonEmptyString(source.SANITY_PREVIEW_TOKEN),
    previewSecret: readNonEmptyString(source.SANITY_PREVIEW_SECRET),
  }

  const missingKeys = [
    ['SANITY_PREVIEW_TOKEN', config.previewToken],
    ['SANITY_PREVIEW_SECRET', config.previewSecret],
  ]
    .filter(([, value]) => !value)
    .map(([key]) => key)

  if (missingKeys.length > 0) {
    throw new Error(
      `Missing required Sanity environment variables in ${sourceName}: ${missingKeys.join(', ')}.`,
    )
  }

  return config
}

export function getSanityEnvFromProcessEnv() {
  if (typeof process !== 'undefined') {
    process.loadEnvFile?.('.env')
  }

  return parseSanityEnv(process.env, 'process.env')
}

export function getSanityPublicEnvFromProcessEnv() {
  if (typeof process !== 'undefined') {
    process.loadEnvFile?.('.env')
  }

  return parsePublicSanityEnv(process.env, 'process.env')
}
