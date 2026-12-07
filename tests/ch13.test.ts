// Run the examples and the solutions of chapter 13 offline: a stand-in for a hosted server, one read and one write.
// Book: Chapter 13, section 13.7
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
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: mkdtempSync(join(tmpdir(), 'book-ch13-')) },
    encoding: 'utf8',
  })
}

test('a mounted server reads the issues and opens none', () => {
  const result = run('ch13/issues.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /calls: mcp__issues__list_issues/)
  assert.match(result.stdout, /the model opened an issue: false/)
  assert.match(result.stdout, /the answer mentions the second issue: true/)
})

test('a write reaches the file the server keeps', () => {
  const result = run('ch13/create.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /the title it sent: The export button does nothing/)
  assert.match(result.stdout, /issues in the file: 2/)
})

test('exercise 1: the closed issue is left out', () => {
  const result = run('solutions/ch13_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /issues the server returned: 2/)
})

test('exercise 2: two writes, two titles', () => {
  const result = run('solutions/ch13_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /issues opened: 2/)
  assert.match(result.stdout, /Broken link in the header \| Slow search/)
})
