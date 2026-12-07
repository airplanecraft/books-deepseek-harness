// Run the three solutions of chapter 3 offline and check what they print.
// Book: Chapter 3, section 3.8
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')

/** One example of the repository, offline: the recordings answer, no key, no network. */
function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline' },
    encoding: 'utf8',
  })
}

test('a model name the provider does not list is not refused', () => {
  const result = run('solutions/ch03_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /finishReason: completed/)
  assert.match(result.stdout, /deepseek-v4-flash/)
})

test('one answer is one turn, one step and one model request', () => {
  const result = run('solutions/ch03_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /turns: 1/)
  assert.match(result.stdout, /steps: 1/)
  assert.match(result.stdout, /model requests: 1/)
  assert.match(result.stdout, /events: 17/)
})

test('a program that closes its harness exits', () => {
  const result = run('solutions/ch03_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /deepseek-flash/)
})
