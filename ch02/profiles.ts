// Print the rows that one profile has and the other lacks: what the profile decides, row by row.
// Book: Chapter 2, section 2.5
// Run: node ch02/profiles.ts

// region: profiles
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { CODE_DIR } from '../common.ts'

const home = mkdtempSync(join(tmpdir(), 'ch02-home-')) // ① a home of its own
const pkg = join(CODE_DIR, 'node_modules', '@deepseek-ai', 'dsh')
const launcher = join(pkg, 'lib', 'bin.js')
const dump = (profile: string): string => {
  // ② the launcher prints the tree and exits
  const run = spawnSync(process.execPath, [launcher, profile, '--dump-config'], {
    env: { ...process.env, DSH_HOME: home }, encoding: 'utf8',
  })
  return run.stdout
}
const rows = (profile: string): string[] => // one row, one id
  dump(profile).split('\n').filter((line) => line.startsWith('- id:'))
    .map((line) => line.slice(6))
const only = (mine: string[], other: string[]): string[] => // rows one has alone
  mine.filter((id) => !other.includes(id))
const headless = rows('headless')
const sdk = rows('sdk')
// ③ the rows both share, then the rows only one of them has
console.log(`rows in both: ${headless.length - only(headless, sdk).length}`)
console.log(`only in headless: ${only(headless, sdk).join(', ')}`)
console.log(`only in sdk: ${only(sdk, headless).join(', ')}`)
rmSync(home, { recursive: true, force: true })
// endregion
