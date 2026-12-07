// Run the examples and the solutions of chapter 5 offline: tool calls, a job, and the files the model opened.
// Book: Chapter 5, section 5.8
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')
/** A home of this test's own, so the runs leave the reader's own conversations alone. */
const TEST_HOME = join(CODE_DIR, '.dsh-home-test-ch05')

/** One example of the repository, offline, in the test's own harness home. */
function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: TEST_HOME },
    encoding: 'utf8',
  })
}

test('a tool call is recorded with its name and its arguments as text', () => {
  const result = run('ch05/read-a-file.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tool call: bash/)
  assert.match(result.stdout, /tool call: read {"file_path"/)
  assert.match(result.stdout, /40 hours/)
})

test('a slow command becomes a job that the model collects', () => {
  const result = run('ch05/run-a-command.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tool call in step 2: job_output {"job_id"/)
  assert.match(result.stdout, /tool call in step 1: bash .*"run_in_background": true/)
  assert.match(result.stdout, /steps: 3/)
})

test('asked for one contract, the model reads both', () => {
  const result = run('ch05/reads-everything.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /step 1: bash/)
  assert.match(result.stdout, /step 2: read .*contract-2026-11\.md/)
  assert.match(result.stdout, /step 2: read .*contract-2025-11\.md/)
})

test('exercise 1: a third file, and the read calls printed', () => {
  const result = run('solutions/ch05_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /read: contract-2026-11\.md/)
  assert.match(result.stdout, /files opened: 1/)
})

test('exercise 2: a foreground command and a background job', () => {
  const result = run('solutions/ch05_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tool call: bash {"description": "Print current date"/)
  assert.match(result.stdout, /tool call: job_output/)
})

test('exercise 3: count the files the question did not name', () => {
  const result = run('solutions/ch05_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /opened but not asked for: 2/)
})
