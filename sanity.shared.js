export const studioBasePath = '/studio'
export const defaultSanityApiVersion = '2026-03-20'

export function parsePublicSanityEnv(source, sourceName = 'environment') {
  const projectId = (source.PUBLIC_SANITY_PROJECT_ID || '').trim()
  const dataset = (source.PUBLIC_SANITY_DATASET || '').trim()
  const apiVersion = (source.PUBLIC_SANITY_API_VERSION || '').trim() || defaultSanityApiVersion

  if (!projectId || !dataset) {
    throw new Error(
      `Missing PUBLIC_SANITY_PROJECT_ID or PUBLIC_SANITY_DATASET in ${sourceName}.`,
    )
  }

  return {projectId, dataset, apiVersion}
}

export function parseSanityEnv(source, sourceName = 'environment') {
  return {
    ...parsePublicSanityEnv(source, sourceName),
    previewToken: (source.SANITY_PREVIEW_TOKEN || '').trim(),
  }
}

/** Load .env into process.env and return parsed Sanity config. Used by scripts and CLI. */
export function loadSanityEnv() {
  if (typeof process !== 'undefined') {
    process.loadEnvFile?.('.env')
  }
  return parseSanityEnv(process.env, 'process.env')
}
