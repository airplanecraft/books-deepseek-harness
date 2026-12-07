// Run the examples and the solutions of chapter 1 offline: two processes, one JSON message per line, and the rows of two profiles.
// Book: Chapter 1, section 1.7
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')

/** One program of the repository, offline. Chapter 1 starts no harness, so there is no home to keep apart. */
function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1' },
    encoding: 'utf8',
  })
}

test('one request, one reply, the same id', () => {
  const result = run('ch01/json-lines.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /sent:  \{"id":1,"method":"upper","params":\{"text":"hello from the parent"\}\}/)
  assert.match(result.stdout, /got:   \{"id":1,"result":\{"text":"HELLO FROM THE PARENT"\}\}/)
  assert.match(result.stdout, /worker exited: 0/)
})

test('the worker skips every line that is not a request and answers an unknown method with an error', () => {
  const result = spawnSync(process.execPath, [join(CODE_DIR, 'ch01', 'worker.ts')], {
    cwd: CODE_DIR,
    input: ['not json at all', 'null', '42', '{"method":"upper","params":{"text":"a notification"}}', '{"id":9,"result":{"text":"a reply"}}', '{"id":5,"method":"lower","params":{"text":"x"}}', ''].join('\n'),
    encoding: 'utf8',
  })
  assert.equal(result.status, 0, result.stderr)
  assert.deepEqual(result.stdout.split('\n').filter(Boolean), ['{"id":5,"error":{"code":-32601,"message":"unknown method: lower"}}'])
})

test('the rows of two profiles, counted from the launcher', () => {
  const result = run('ch01/rows.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /- id: session\n  name: '@deepseek-ai\/dsh-session'/)
  assert.match(result.stdout, /rows in headless: 104/)
  assert.match(result.stdout, /rows in sdk: 124/)
})

test('exercise 1: a sentence of your own comes back in capitals', () => {
  const result = run('solutions/ch01_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /got:   \{"id":7,"result":\{"text":"A SENTENCE OF MY OWN"\}\}/)
})

test('exercise 2: the new method counts the words', () => {
  const result = run('solutions/ch01_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /got:   \{"id":1,"result":\{"words":5\}\}/)
})

test('exercise 3: every reply says which request it answers', () => {
  const result = run('solutions/ch01_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /1 result\n2 error\n3 result\nids answered: 1, 2, 3/)
})
