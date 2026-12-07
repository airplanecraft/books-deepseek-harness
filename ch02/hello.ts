// Start the harness once from the command line, the way a terminal does, and print what the launcher answers.
// Book: Chapter 2, section 2.3
// Run: node ch02/hello.ts

// region: hello
import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay } from '../common.ts'

await loadEnvironment() // ① the key comes from .env; this file never holds it
await startOfflineReplay() // ② offline, the answers come from the recording

const home = process.env.BOOK_DSH_HOME ?? '.dsh-home' // ③ a home of its own
const pkg = join(CODE_DIR, 'node_modules', '@deepseek-ai', 'dsh')
const launcher = join(pkg, 'lib', 'bin.js')
// ④ the task, as you would type it
const task = 'Reply with the single word PROBE_OK and nothing else.'
// ⑤ the parent's own Node starts the launcher
const child = spawn(process.execPath, [launcher, 'headless', task], {
  env: { ...process.env, DSH_HOME: home },
  stdio: ['ignore', 'pipe', 'inherit'], // ⑥ diagnostics reach your terminal
})
let stdout = ''
// ⑦ the answer, from standard output
child.stdout.on('data', (chunk: Buffer) => { stdout += chunk })
// ⑧ one run, then the launcher exits
const closed = new Promise<number | null>((resolve) => child.on('close', resolve))
const exitCode = await closed
console.log(`exit code: ${exitCode}`)
console.log(`answer: ${stdout.trim()}`)
// endregion
