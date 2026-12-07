// What every example of the book shares: the key, the offline replay, a harness started the same way, and a folder to work in.
// Book: Chapter 2, section 2.6
// Run: node ch04/same-session.ts (imported by most examples from chapter 3 on)
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'
import { cassetteOf, startReplayServer } from './offline.ts'

/** The root of this repository, whatever folder you run an example from. */
export const CODE_DIR = dirname(fileURLToPath(import.meta.url))

// region: environment
/** Read the .env file of the repository when there is one.
 *  The key stays in that file and in the environment. */
export function loadEnvironment(): void {
  const file = join(CODE_DIR, '.env')
  if (existsSync(file)) process.loadEnvFile(file)
}

/** Offline (OFFLINE=1): answer this example's model requests from its recording,
 *  and point the harness at that server. The adapter refuses to start without a
 *  key, so it gets a word: the recording never looks at it. */
export async function startOfflineReplay(): Promise<void> {
  if (process.env.OFFLINE !== '1') return
  const server = await startReplayServer(cassetteOf(process.argv[1]))
  process.env.DEEPSEEK_BASE_URL = server.baseUrl
  process.env.DEEPSEEK_API_KEY ||= 'offline'
}
// endregion

// region: harness
/** What startHarness takes: a model of your own, a folder to work in, and a cap
 *  on each answer. */
export interface HarnessOptions {
  model?: string
  processCwd?: string
  maxTokens?: number
}

/** A harness the way this book starts one: the sdk profile, a home of its own
 *  inside the repository, and DeepSeek's official route. Chapter 3 shows the
 *  four properties one by one; from chapter 4 on, most examples call this. */
export function startHarness(options: HarnessOptions = {}): DeepSeekHarness {
  return new DeepSeekHarness({
    profile: 'sdk',
    // BOOK_DSH_HOME points the examples at another home, as the tests do
    dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
    provider: 'deepseek-official',
    model: options.model ?? 'deepseek-flash',
    ...(options.processCwd ? { processCwd: options.processCwd } : {}),
    ...(options.maxTokens ? { maxTokens: options.maxTokens } : {}),
  })
}
// endregion

// region: workspace
/** A folder of its own for one example, created when it is missing.
 *  A program that lets the model write files or run commands works inside one,
 *  so a mistake stays in that folder. */
export function workspace(chapter: string, name: string): string {
  const dir = join(CODE_DIR, 'workspace', chapter, name)
  mkdirSync(dir, { recursive: true })
  return dir
}
// endregion
