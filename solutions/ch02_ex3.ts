// Exercise 3 of chapter 2: a patch that changes a row's whole config, and one entry that targets a row the profile lacks.
// Book: Chapter 2, section 2.10
// Run: node solutions/ch02_ex3.ts

// region: ex3
import { spawnSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, workspace } from '../common.ts'

const folder = workspace('ch02', 'ex3')
const patch = join(folder, 'smaller-log.yml')
const entries = [ // ① the whole config, and an entry with no target
  '- id: session-log-deepseek', '  config:', '    enabled: true', '    maxBytes: 1048576',
  '- id: no-such-row', '  config:', '    enabled: false', '',
]
writeFileSync(patch, entries.join('\n'))
const launcher = join(CODE_DIR, 'node_modules', '@deepseek-ai', 'dsh', 'lib', 'bin.js')
const env = { ...process.env, DSH_HOME: process.env.BOOK_DSH_HOME ?? '.dsh-home' }
const run = spawnSync(process.execPath, [launcher, 'headless', '--patch', patch, '--dump-config'], {
  env, encoding: 'utf8', // ② the warning goes to standard error
})
const lines = run.stdout.split('\n')
const at = lines.findIndex((line) => line === '- id: session-log-deepseek')
console.log(lines.slice(at, at + 5).join('\n'))
console.log(`exit code: ${run.status}`)
console.log(`warning names the missing row: ${run.stderr.includes('entry "no-such-row" not found')}`)
// endregion
