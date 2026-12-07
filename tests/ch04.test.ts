// Run the examples and the solutions of chapter 4 offline: a conversation that continues, and one that survives its program.
// Book: Chapter 4, section 4.7
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')
/** A home of this test's own, so the runs leave the reader's own conversations alone. */
const TEST_HOME = join(CODE_DIR, '.dsh-home-test-ch04')

/** One example of the repository, offline, in the test's own harness home. */
function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: TEST_HOME },
    encoding: 'utf8',
  })
}

test('the same session remembers, a fresh one does not', () => {
  const result = run('ch04/same-session.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /second run: Lin/)
  assert.match(result.stdout, /fresh run: unknown/)
})

test('a conversation survives the program that made it', () => {
  rmSync(TEST_HOME, { recursive: true, force: true })
  mkdirSync(TEST_HOME, { recursive: true })
  const saved = run('ch04/resume-save.ts')
  assert.equal(saved.status, 0, saved.stderr)
  const loaded = run('ch04/resume-load.ts')
  assert.equal(loaded.status, 0, loaded.stderr)
  assert.match(loaded.stdout, /resumed run: Lin/)
})

test('exercise 1: a fourth run, on the first session, after a fresh one', () => {
  const result = run('solutions/ch04_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /fresh: unknown/)
  assert.match(result.stdout, /again: Lin \| events: 9 \| turns: 3/)
})

test('exercise 2: the id under another name, in another program', () => {
  const saved = run('solutions/ch04_ex2.ts')
  assert.equal(saved.status, 0, saved.stderr)
  const loaded = run('solutions/ch04_ex2b.ts')
  assert.equal(loaded.status, 0, loaded.stderr)
  assert.match(loaded.stdout, /read from the other folder: session-/)
  assert.match(loaded.stdout, /resumed run: Lin/)
})

test('exercise 3: unknown from a fresh session, Lin from the first one', () => {
  const result = run('solutions/ch04_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /fresh run: unknown/)
  assert.match(result.stdout, /same session: Lin/)
})
