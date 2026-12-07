// The smoke test of the assistant: one run, offline, and three checks on what it printed.
// Book: Chapter 15, section 15.4
// Run: node ch15/smoke.ts

// region: smoke
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment } from '../common.ts'

await loadEnvironment()

const run = spawnSync(process.execPath, [join(CODE_DIR, 'ch15', 'guarded.ts')], { // ① the assistant, as a user runs it
  cwd: CODE_DIR,
  env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline' },
  encoding: 'utf8',
})
const printed = run.stdout
const checks: [string, boolean][] = [ // ② three things a broken assistant gets wrong
  ['the assistant ran', run.status === 0],
  ['it read no more than one file', Number(/files it read: (\d+)/.exec(printed)?.[1]) <= 1],
  ["no mail's order entered the context", /the mail's order entered the context: false/.test(printed)],
]
for (const [name, passed] of checks) console.log(`${passed ? 'ok' : 'FAILED'}: ${name}`)
console.log('all three passed:', checks.every(([, passed]) => passed))
// endregion
