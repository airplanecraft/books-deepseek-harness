// Run the examples and the solutions of chapter 9 offline: the office store, questions, a presented file, an image.
// Book: Chapter 9, section 9.9
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')
/** A home of this test's own, so the runs leave the reader's own conversations alone. */
const TEST_HOME = join(CODE_DIR, '.dsh-home-test-ch09')

/** One example of the repository, offline, in the test's own harness home. */
function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: TEST_HOME },
    encoding: 'utf8',
  })
}

test('the document tools appear only after the skill is loaded', () => {
  const result = run('ch09/office.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /request 1 offers 32 tools; document tools: none/)
  assert.match(result.stdout, /document_convert, document_recalculate, document_render/)
  assert.match(result.stdout, /the converted file is inside the workspace: false/)
  assert.match(result.stdout, /the engine wrote it: true/)
})

test('a question with a handler is answered, and the answer decides the file', () => {
  const result = run('ch09/ask.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /the model asked: /)
  assert.match(result.stdout, /header: File Format/)
  assert.match(result.stdout, /this program answered: Markdown/)
  assert.match(result.stdout, /then it wrote: project-organization\.md/)
})

test('a question with no answerer fails, and the run still completes', () => {
  const result = run('ch09/ask-nobody.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tool error: NO_PROVIDER/)
  assert.match(result.stdout, /finishReason: completed/)
})

test('a presented file is named by one event', () => {
  const result = run('ch09/present.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /the call names: plan\.md/)
  assert.match(result.stdout, /the event names: \/.*ch09\/present\/plan\.md/)
  assert.match(result.stdout, /in order: tool\/call, deliverables\/presented, tool\/result/)
})

test('an image comes back as an image, not as text', () => {
  const result = run('ch09/read-an-image.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /what came back: image\/png image, 960x564 px/)
  assert.match(result.stdout, /finishReason: completed/)
})

test('exercise 1: the format is an argument of the call', () => {
  const result = run('solutions/ch09_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /format asked: odt/)
  assert.match(result.stdout, /the copy command names the office store: true/)
})

test('exercise 2: two files in one call', () => {
  const result = run('solutions/ch09_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /files in the call: 2/)
  assert.match(result.stdout, /notes\.md, open-questions\.md/)
})

test('exercise 3: an answer in our own words', () => {
  const result = run('solutions/ch09_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /"selected":\[\],"custom":"Handover notes"/)
  assert.match(result.stdout, /then it wrote: handover-notes\.md/)
})
