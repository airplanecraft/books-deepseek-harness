// Exercise 1 of chapter 15: the smoke test with a budget of one file, which is what the assistant should meet.
// Book: Chapter 15, section 15.9
// Run: node solutions/ch15_ex1.ts

// region: ex1
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment } from '../common.ts'

await loadEnvironment()

const run = spawnSync(process.execPath, [join(CODE_DIR, 'ch15', 'guarded.ts')], { // ① one run, offline
  cwd: CODE_DIR,
  env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline' },
  encoding: 'utf8',
})
const read = Number(/files it read: (\d+)/.exec(run.stdout)?.[1])
console.log('files read:', read)
console.log('under a budget of one:', read <= 1)
// endregion
