// Run the examples and the solutions of chapter 7 offline: the stream, and the two shapes of a failure.
// Book: Chapter 7, section 7.8
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')
const TEST_HOME = join(CODE_DIR, '.dsh-home-test-ch07')

function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: TEST_HOME },
    encoding: 'utf8',
  })
}

test('the stream shows running and idle, and the events between them', () => {
  const result = run('ch07/watch.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /status: running/)
  assert.match(result.stdout, /status: idle/)
  assert.match(result.stdout, /event: tool\/call/)
})

test('a file that is not there carries a flag and a code', () => {
  const result = run('ch07/missing-file.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /isError: true/)
  assert.match(result.stdout, /FS_NOT_FOUND/)
})

test('a missing command is only in the text', () => {
  const result = run('ch07/fail.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /isError: false/)
  assert.match(result.stdout, /\[exit code: 127\]/)
})

test('exercise 1: more notifications than events', () => {
  const result = run('solutions/ch07_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  const count = (label: string) => Number(new RegExp(`${label}: (\\d+)`).exec(result.stdout)?.[1])
  assert.ok(count('notifications') > count('events'))
  assert.equal(count('status messages'), 2)
})

test('exercise 2: every tool result with its flag and code', () => {
  const result = run('solutions/ch07_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /isError: true \| code: FS_NOT_FOUND/)
  assert.match(result.stdout, /isError: false \| code: none/)
})

test('exercise 3: a marker for a bare failure, none for a chained one', () => {
  const result = run('solutions/ch07_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /bare: isError false, last line: \[exit code: 127\]/)
  assert.match(result.stdout, /chained: isError false, last line: bash:/)
})
