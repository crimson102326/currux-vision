import {mkdir, readFile, rename, writeFile} from 'node:fs/promises'
import {dirname, resolve} from 'node:path'

import {SIGNATURE_HEADER_NAME, isValidSignature} from '@sanity/webhook'

process.loadEnvFile?.('.env')

const webhookSecret = process.env.SANITY_WEBHOOK_SECRET?.trim()

if (!webhookSecret) {
  throw new Error('Missing required environment variable: SANITY_WEBHOOK_SECRET.')
}

const webhookPort = Number.parseInt(process.env.SANITY_WEBHOOK_PORT?.trim() || '4330', 10)

if (!Number.isInteger(webhookPort) || webhookPort <= 0) {
  throw new Error(`Invalid SANITY_WEBHOOK_PORT: ${process.env.SANITY_WEBHOOK_PORT ?? ''}`)
}

const rebuildServiceName =
  process.env.SANITY_REBUILD_SERVICE_NAME?.trim() || 'currux-vision-rebuild.service'
const stateFilePath = resolve(process.cwd(), '.runtime/sanity-webhook/processed-ids.json')
const contentDocumentTypes = new Set([
  'homePage',
  'platformPage',
  'contactPage',
  'salesPortalPage',
  'technicalResourcesPage',
  'blogPage',
  'blogPost',
])
const maxSeenEntries = 512
const maxSeenAgeMs = 7 * 24 * 60 * 60 * 1000

type SeenState = Record<string, number>

let seenState: SeenState | null = null
let stateMutation: Promise<unknown> = Promise.resolve()

function jsonResponse(status: number, payload: Record<string, string>) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
    },
  })
}

async function loadSeenState(): Promise<SeenState> {
  if (seenState) {
    return seenState
  }

  try {
    const raw = await readFile(stateFilePath, 'utf8')
    const parsed = JSON.parse(raw)

    seenState = typeof parsed === 'object' && parsed ? (parsed as SeenState) : {}
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      throw error
    }

    seenState = {}
  }

  return seenState
}

async function saveSeenState(nextState: SeenState) {
  const directoryPath = dirname(stateFilePath)
  const tempPath = `${stateFilePath}.tmp`

  await mkdir(directoryPath, {recursive: true})
  await writeFile(tempPath, JSON.stringify(nextState, null, 2))
  await rename(tempPath, stateFilePath)
}

async function updateSeenState<T>(mutator: (currentState: SeenState) => Promise<T> | T) {
  return new Promise<T>((resolvePromise, rejectPromise) => {
    stateMutation = stateMutation
      .then(async () => {
        const currentState = await loadSeenState()
        const now = Date.now()

        for (const [seenKey, seenAt] of Object.entries(currentState)) {
          if (now - seenAt > maxSeenAgeMs) {
            delete currentState[seenKey]
          }
        }

        const result = await mutator(currentState)
        const nextState = Object.fromEntries(
          Object.entries(currentState)
            .sort((left, right) => right[1] - left[1])
            .slice(0, maxSeenEntries),
        )

        seenState = nextState
        await saveSeenState(nextState)

        return result
      })
      .then(resolvePromise)
      .catch(rejectPromise)
  })
}

async function hasSeenIdempotencyKey(idempotencyKey: string) {
  return updateSeenState((currentState) => Boolean(currentState[idempotencyKey]))
}

async function rememberIdempotencyKey(idempotencyKey: string) {
  return updateSeenState((currentState) => {
    currentState[idempotencyKey] = Date.now()
    return true
  })
}

async function triggerRebuild() {
  const command = Bun.spawn(['systemctl', '--user', 'start', '--no-block', rebuildServiceName], {
    stdout: 'pipe',
    stderr: 'pipe',
  })
  const exitCode = await command.exited

  if (exitCode !== 0) {
    const stderr = await new Response(command.stderr).text()
    throw new Error(stderr.trim() || `systemctl exited with code ${exitCode}`)
  }
}

const server = Bun.serve({
  hostname: '127.0.0.1',
  port: webhookPort,
  async fetch(request: Request) {
    if (request.method !== 'POST') {
      return jsonResponse(405, {error: 'Method not allowed.'})
    }

    const signature = request.headers.get(SIGNATURE_HEADER_NAME)
    const idempotencyKey = request.headers.get('idempotency-key')?.trim()
    const rawBody = await request.text()

    if (!signature || !(await isValidSignature(rawBody, signature, webhookSecret))) {
      return jsonResponse(401, {error: 'Invalid webhook signature.'})
    }

    if (!idempotencyKey) {
      return jsonResponse(400, {error: 'Missing idempotency-key header.'})
    }

    if (await hasSeenIdempotencyKey(idempotencyKey)) {
      return jsonResponse(202, {status: 'duplicate'})
    }

    const payload = rawBody ? JSON.parse(rawBody) : {}
    const documentId =
      request.headers.get('sanity-document-id')?.trim() ||
      (typeof payload?._id === 'string' ? payload._id : '')
    const documentType =
      (typeof payload?._type === 'string' ? payload._type : '') ||
      request.headers.get('sanity-document-type')?.trim() ||
      ''

    if (documentId.startsWith('drafts.')) {
      return jsonResponse(202, {status: 'ignored-draft'})
    }

    if (documentType && !contentDocumentTypes.has(documentType)) {
      return jsonResponse(202, {status: 'ignored-type'})
    }

    await triggerRebuild()
    await rememberIdempotencyKey(idempotencyKey)

    return jsonResponse(202, {status: 'accepted'})
  },
})

console.log(
  `Sanity webhook listener ready on http://${server.hostname}:${server.port} -> ${rebuildServiceName}`,
)
