// Turn the session-log upload off with a patch layer, show the row in the dump, and run once more with the patch.
// Book: Chapter 2, section 2.7
// Run: node ch02/quiet.ts

// region: quiet
import { spawn, spawnSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay } from '../common.ts'
import { workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch02', 'quiet')
const patch = join(folder, 'quiet.yml')
const entry = [ // ① your patch layer: one file, one entry
  '- id: session-log-deepseek',
  '  config:',
  '    enabled: false',
].join('\n')
writeFileSync(patch, entry)
const pkg = join(CODE_DIR, 'node_modules', '@deepseek-ai', 'dsh')
const launcher = join(pkg, 'lib', 'bin.js')
const home = process.env.BOOK_DSH_HOME ?? '.dsh-home'
const env = { ...process.env, DSH_HOME: home }
const args = ['headless', '--patch', patch]
const dumped = spawnSync(process.execPath, [launcher, ...args, '--dump-config'], {
  env, encoding: 'utf8',
}).stdout.split('\n') // ② the tree with the patch applied
const at = dumped.findIndex((line) => line === '- id: session-log-deepseek')
console.log(dumped.slice(at, at + 4).join('\n')) // ③ the row as printed now
const task = 'Reply with the single word PROBE_OK and nothing else.'
const child = spawn(process.execPath, [launcher, ...args, task], {
  env, stdio: ['ignore', 'pipe', 'inherit'], // ④ the same run, patched
})
let stdout = ''
child.stdout.on('data', (chunk: Buffer) => { stdout += chunk })
const closed = new Promise<number | null>((resolve) => child.on('close', resolve))
const exitCode = await closed
console.log(`exit code: ${exitCode}`)
console.log(`answer: ${stdout.trim()}`)
// endregion
