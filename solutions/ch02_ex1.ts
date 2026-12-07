// Exercise 1 of chapter 2: the rows only the sdk profile has, in alphabetical order, and how many of them are tool rows.
// Book: Chapter 2, section 2.10
// Run: node solutions/ch02_ex1.ts

// region: ex1
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { CODE_DIR } from '../common.ts'

const home = mkdtempSync(join(tmpdir(), 'ch02-ex1-'))
const pkg = join(CODE_DIR, 'node_modules', '@deepseek-ai', 'dsh')
const launcher = join(pkg, 'lib', 'bin.js')
const rows = (profile: string): string[] =>
  spawnSync(process.execPath, [launcher, profile, '--dump-config'], {
    env: { ...process.env, DSH_HOME: home }, encoding: 'utf8',
  }).stdout.split('\n').filter((line) => line.startsWith('- id:'))
    .map((line) => line.slice(6))
const headless = rows('headless')
const only = rows('sdk').filter((id) => !headless.includes(id)).sort() // ① the sdk rows alone, from a to z
console.log(`only in sdk: ${only.length}`)
console.log(`tool rows among them: ${only.filter((id) => id.startsWith('tool-')).length}`) // ② ids that name a tool row
console.log(only.join(', '))
rmSync(home, { recursive: true, force: true })
// endregion
