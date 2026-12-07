// Run the examples and the solutions of chapter 8 offline: the reason of a turn, the cost of a loop, and the usage.
// Book: Chapter 8, section 8.8
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')
const TEST_HOME = join(CODE_DIR, '.dsh-home-test-ch08')

function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: TEST_HOME },
    encoding: 'utf8',
  })
}

test('the reason of a turn sits inside turn/end', () => {
  const result = run('ch08/stop-reasons.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /turn 1 ended because/)
  assert.match(result.stdout, /finishReason: completed/)
})

test('three steps, three requests, one request/header event', () => {
  const result = run('ch08/many-steps.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /steps: 3 \| model requests: 3/)
  assert.match(result.stdout, /request\/header events: 1/)
})

test('the usage sits beside the assistant message', () => {
  const result = run('ch08/usage.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /"cacheReadTokens":\d+/)
  assert.match(result.stdout, /contextWindow: 1048576/)
})

test('exercise 1: the reason of every turn of a second run', () => {
  const result = run('solutions/ch08_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /turn 2 ended because/)
})

test('exercise 2: the sum of the output tokens', () => {
  const result = run('solutions/ch08_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /output tokens in total: \d+/)
})

test('exercise 3: five files, and the cost of the run', () => {
  const result = run('solutions/ch08_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tokens in total: \d+/)
})
