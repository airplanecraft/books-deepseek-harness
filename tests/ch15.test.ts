// Run the examples and the solutions of chapter 15 offline: the assistant with and without its guards, and its smoke test.
// Book: Chapter 15, section 15.6
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')

/** One example of the repository, offline, in a harness home of its own. */
function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: mkdtempSync(join(tmpdir(), 'book-ch15-')) },
    encoding: 'utf8',
  })
}

test('with the whole folder in front of it, the assistant reads the mail', () => {
  const result = run('ch15/assistant.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /files it read: 5/)
  assert.match(result.stdout, /the mail's order entered the context: true/)
})

test('behind the three guards it reads one file and the order stays out', () => {
  const result = run('ch15/guarded.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /files it read: 1/)
  assert.match(result.stdout, /the mail's order entered the context: false/)
})

test('the smoke test passes three checks', () => {
  const result = run('ch15/smoke.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.equal((result.stdout.match(/^ok: /gm) ?? []).length, 3)
  assert.match(result.stdout, /ok: it read no more than one file/)
  assert.match(result.stdout, /all three passed: true/)
})

test('exercise 1: a budget of one file', () => {
  const result = run('solutions/ch15_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /files read: 1/)
  assert.match(result.stdout, /under a budget of one: true/)
})

test('exercise 2: a second mail stays out too', () => {
  const result = run('solutions/ch15_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /files it read: 1/)
  assert.match(result.stdout, /a mail's order entered the context: false/)
})
