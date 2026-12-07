// Print four rows of the sdk profile's plugin tree, and count the rows of two profiles: what the launcher's --dump-config says.
// Book: Chapter 1, section 1.2
// Run: node ch01/rows.ts (needs the harness installed, which chapter 2 does)

// region: rows
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const home = mkdtempSync(join(tmpdir(), 'ch01-home-')) // ① a home of its own, so the dump never touches yours
const launcher = join(import.meta.dirname, '..', 'node_modules', '@deepseek-ai', 'dsh', 'lib', 'bin.js')
const dump = (profile: string): string[] => {
  const run = spawnSync(process.execPath, [launcher, profile, '--dump-config'], { // ② the tree, printed and exited
    env: { ...process.env, DSH_HOME: home }, encoding: 'utf8',
  })
  if (run.status !== 0) throw new Error(`the launcher could not print ${profile}; is the harness installed? Chapter 2 installs it.\n${run.stderr}`) // ③ no tree, no silent zero
  return run.stdout.split('\n')
}
try {
  const sdk = dump('sdk')
  const at = sdk.findIndex((line) => line === '- id: llm') // ④ four rows one after another, as the launcher prints them
  console.log(sdk.slice(at - 1, at + 8).join('\n'))
  const count = (lines: string[]): number => lines.filter((line) => line.startsWith('- id:')).length // ⑤ one row, one id
  console.log(`rows in headless: ${count(dump('headless'))}`)
  console.log(`rows in sdk: ${count(sdk)}`)
} finally {
  rmSync(home, { recursive: true, force: true }) // ⑥ the home of this run goes again, run or fail
}
// endregion
