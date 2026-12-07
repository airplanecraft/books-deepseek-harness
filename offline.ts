// Answer one example's model requests from its recording in replay/, so it runs with no key and no network.
// Book: Chapter 2, section 2.6
// Run: node ch03/run.ts (started by common.ts when OFFLINE=1)
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = dirname(fileURLToPath(import.meta.url))

interface Exchange {
  request: { method: string; path: string; body: string }
  response: { status: number; contentType: string; body: string }
}
interface Cassette { version: number; exchanges: Exchange[] }

/** One recording per example: replay/<chapter folder>/<script name>.json. The chapter folder is the `chNN` the script
 *  sits in, also when the script is a solution two folders down. BOOK_CASSETTE points at another recording. */
export function cassetteOf(runningScript: string): string {
  if (process.env.BOOK_CASSETTE) return process.env.BOOK_CASSETTE
  const chapter = /ch\d+/.exec(runningScript)?.[0] ?? basename(dirname(runningScript))
  const name = basename(runningScript).replace(/\.ts$/, '')
  return join(CODE_DIR, 'replay', chapter, `${name}.json`)
}

/** Which conversation a model request belongs to. A run with subagents holds several: the root's, and one per child.
 *  Their requests travel the same path and interleave, so the path alone cannot tell them apart. A child's conversation
 *  starts with the message its parent sent, so the first message names the speaker. A request that offers the model no
 *  tools is a side request, the title of a session in chapter 2, and it runs beside the answer instead of before or after
 *  it, so it gets a queue of its own. */
function speakerOf(body: string): string {
  try {
    const parsed = JSON.parse(body) as { messages?: Array<{ content?: unknown }>; tools?: unknown[] }
    const first = JSON.stringify(parsed.messages?.[0]?.content ?? '')
    const speaker = first.includes('sent a message: ') ? `child ${createHash('sha1').update(first).digest('base64').slice(0, 8)}` : 'root'
    return parsed.tools?.length ? speaker : `${speaker}, no tools`
  } catch {
    return 'root' // an upload or another non-JSON body: one queue is enough
  }
}

/** Start the server on a free port. It answers each path and conversation in arrival order, and fails loudly when the
 *  recording runs out. */
export async function startReplayServer(cassetteFile: string): Promise<{ baseUrl: string; close: () => Promise<void> }> {
  if (!existsSync(cassetteFile)) throw new Error(`no recording at ${cassetteFile}`)
  const cassette = JSON.parse(readFileSync(cassetteFile, 'utf8')) as Cassette
  // One recording holds every request the run made. A run can talk to more than one path: chapter 9 uploads an image to
  // /v1/files before it sends it. And one path can carry more than one conversation: chapter 10 starts subagents, whose
  // requests interleave with their parent's. So each path and speaker gets its own queue, and the cursor counts inside it.
  const queues = new Map<string, Exchange[]>()
  for (const exchange of cassette.exchanges) {
    const key = `${exchange.request.method} ${exchange.request.path} ${speakerOf(exchange.request.body)}`
    queues.set(key, [...(queues.get(key) ?? []), exchange])
  }
  const cursors = new Map<string, number>()
  const server = createServer((request, response) => {
    let body = ''
    request.on('data', (chunk: Buffer) => { body += chunk.toString('utf8') })
    request.on('end', () => {
      const key = `${request.method} ${new URL(request.url ?? '/', 'http://127.0.0.1').pathname} ${speakerOf(body)}`
      const index = cursors.get(key) ?? 0
      const exchange = queues.get(key)?.[index]
      if (!exchange) {
        response.writeHead(500, { 'content-type': 'application/json' })
        response.end(JSON.stringify({ error: 'script_exhausted', message: `the recording has no ${key} request number ${index + 1}` }))
        return
      }
      cursors.set(key, index + 1)
      response.writeHead(exchange.response.status, { 'content-type': exchange.response.contentType || 'application/json' })
      response.end(exchange.response.body)
    })
  })
  await new Promise<void>((done, fail) => {
    server.on('error', fail)
    server.listen(0, '127.0.0.1', () => done())
  })
  // The server must not keep a finished example alive: unref lets the process exit once the harness is closed.
  server.unref()
  const address = server.address()
  if (!address || typeof address === 'string') throw new Error('the replay server got no port')
  return {
    baseUrl: `http://127.0.0.1:${address.port}/v1`,
    close: () => new Promise<void>((done, fail) => server.close((error) => (error ? fail(error) : done()))),
  }
}
