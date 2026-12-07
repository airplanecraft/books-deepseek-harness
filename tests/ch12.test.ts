// Run the examples and the solutions of chapter 12 offline: one mounted server, two of them, and a failure.
// Book: Chapter 12, section 12.8
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')

/** One example of the repository, offline, in a harness home of its own: a mounted server writes into its home, and two
 *  examples in one home would see each other's servers. */
function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: mkdtempSync(join(tmpdir(), 'book-ch12-')) },
    encoding: 'utf8',
  })
}

test("a mounted server's tools arrive with a prefix", () => {
  const result = run('ch12/mcp.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tools from the server: mcp__notes__list_notes, mcp__notes__read_note/)
  assert.match(result.stdout, /calls: mcp__notes__list_notes, mcp__notes__read_note/)
})

test('two servers may offer the same tool', () => {
  const result = run('ch12/two-servers.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tools named list_notes: mcp__archive__list_notes, mcp__notes__list_notes/)
})

test('on-demand loading keeps the tools out of the first request', () => {
  const result = run('ch12/on-demand.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /the note tools are in the first request: false/)
  assert.match(result.stdout, /the loader is: mcp__notes__load_tools/)
})

test('exercise 1: one server under three names', () => {
  const result = run('solutions/ch12_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /read_note appears 3 times/)
})

test('exercise 2: a failure reaches the model', () => {
  const result = run('solutions/ch12_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /the call failed: true/)
  assert.match(result.stdout, /finishReason: completed/)
})
