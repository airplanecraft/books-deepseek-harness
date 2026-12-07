// Run the examples and the solutions of chapter 14 offline: what the profile offers for chat, and what a patch cannot add.
// Book: Chapter 14, section 14.9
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
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: mkdtempSync(join(tmpdir(), 'book-ch14-')) },
    encoding: 'utf8',
  })
}

test('the profile offers no chat tool', () => {
  const result = run('ch14/tools.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tools in the profile: 32/)
  assert.match(result.stdout, /tools that speak to a chat: 0/)
})

test('a patch naming a chat row changes nothing', () => {
  const result = run('ch14/patch.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tools in the profile: 32/)
  assert.match(result.stdout, /tools that speak to a chat: 0/)
  assert.match(result.stdout, /finishReason: completed/)
})

test('exercise 1: the read tools are there and the chat tools are not', () => {
  const result = run('solutions/ch14_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tools that read a file: read, read_image/)
  assert.match(result.stdout, /tools that speak to a chat: 0/)
})

test('exercise 2: another id, the same list', () => {
  const result = run('solutions/ch14_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tools that speak to a chat: 0/)
})
