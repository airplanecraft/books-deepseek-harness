// Run the examples and the solutions of chapter 10 offline: subagents, their own conversations, and the team board.
// Book: Chapter 10, section 10.8
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')
/** A home of this test's own, so the runs leave the reader's own conversations alone. */
const TEST_HOME = join(CODE_DIR, '.dsh-home-test-ch10')

/** One example of the repository, offline, in the test's own harness home. */
function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: TEST_HOME },
    encoding: 'utf8',
  })
}

// `notice.ts` is the one example without a test: it waits for a child that works in parallel, and a recording holds no
// order for parallel work, so its last lines differ offline. The chapter says so.

test('one child runs in a conversation of its own', () => {
  const result = run('ch10/delegate.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /the line that starts it: const result = await agent\(/)
  assert.match(result.stdout, /children recorded: 1 and the first is continuable/)
  assert.match(result.stdout, /sessions in the notifications: 2/)
})

test('nothing of the parent reaches a child except its task', () => {
  const result = run('ch10/isolation.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /sessions in the notifications: 2/)
  assert.match(result.stdout, /the word marble appears in the child: false/)
})

test('two children run at the same time inside one call', () => {
  const result = run('ch10/parallel.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /children in the script: 2/)
  assert.match(result.stdout, /the line that runs both: const results = await parallel\(\[/)
  assert.match(result.stdout, /sessions in the notifications: 3/)
})

test('the team board holds tasks with an order, once a patch turns it on', () => {
  const result = run('ch10/team-board.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tasks written: 3/)
  assert.match(result.stdout, /task-2 revision 1: Write the index, blocked by task-1, pending/)
})

test('a todo list is written again as the work moves', () => {
  const result = run('ch10/plan.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /lists written: 3/)
  assert.match(result.stdout, /first: in_progress /)
  assert.match(result.stdout, /last:  completed /)
})

test('exercise 1: the task as the child received it', () => {
  const result = run('solutions/ch10_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /children in the script: 1/)
  assert.match(result.stdout, /the task as the child received it: Agent lead sent a message:/)
})

test('exercise 2: three children, four conversations', () => {
  const result = run('solutions/ch10_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /children recorded: 3/)
  assert.match(result.stdout, /sessions in the notifications: 4/)
})

test('exercise 3: readiness is what the board reports', () => {
  const result = run('solutions/ch10_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /task-1 ready: true, blocked by nothing/)
  assert.match(result.stdout, /task-2 ready: false, blocked by task-1/)
})
