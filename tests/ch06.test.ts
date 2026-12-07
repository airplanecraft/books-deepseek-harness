// Run the examples and the solutions of chapter 6 offline: what the sandbox allows, what it refuses, and what a channel changes.
// Book: Chapter 6, section 6.9
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')
/** A home of this test's own, so the runs leave the reader's own conversations alone. */
const TEST_HOME = join(CODE_DIR, '.dsh-home-test-ch06')

/** One example of the repository, offline, in the test's own harness home. */
function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: TEST_HOME },
    encoding: 'utf8',
  })
}

test('a write inside the workspace needs nobody', () => {
  const result = run('ch06/write-inside.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /file exists: true/)
  assert.match(result.stdout, /finishReason: completed/)
})

test('a write outside the workspace is refused, and the run still completes', () => {
  const result = run('ch06/write-outside.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /FS_SANDBOX_DENIED/)
  assert.match(result.stdout, /SANDBOX_ESCALATION_UNAVAILABLE/)
  assert.match(result.stdout, /file exists: false/)
  assert.match(result.stdout, /finishReason: completed/)
})

test('with a channel, the runtime asks and the write goes through', () => {
  mkdirSync(join(CODE_DIR, 'workspace', 'ch06', 'approve'), { recursive: true })
  const result = run('ch06/approve.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /asked: approval\/request/)
  assert.match(result.stdout, /file exists: true/)
})

test('exercise 1: the file is absent before and after', () => {
  const result = run('solutions/ch06_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /file before: false/)
  assert.match(result.stdout, /file after: false/)
})

test('exercise 2: the tool errors with their codes', () => {
  const result = run('solutions/ch06_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /SANDBOX_ESCALATION_UNAVAILABLE/)
  assert.match(result.stdout, /count: \d/)
})

test('exercise 3: a rejected approval leaves the file absent', () => {
  const result = run('solutions/ch06_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /asked: approval\/request/)
  assert.match(result.stdout, /file exists: false/)
})
