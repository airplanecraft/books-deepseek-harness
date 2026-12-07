// Run the examples and the solutions of chapter 11 offline: a skill of our own, a scheduled task, and a paused one.
// Book: Chapter 11, section 11.7
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')

/** One example of the repository, offline, in a harness home of its own. A scheduled task outlives the run that made it,
 *  so two examples in one home would hear from each other's tasks: every run here gets a fresh home. */
function run(script: string): { status: number | null; stdout: string; stderr: string } {
  return spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: mkdtempSync(join(tmpdir(), 'book-ch11-')) },
    encoding: 'utf8',
  })
}

test('a skill of our own is in the catalog, and the model loads it', () => {
  const result = run('ch11/skill.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /in the catalog: - `brief-writer`: /)
  assert.match(result.stdout, /the model called: skill/)
  assert.match(result.stdout, /the answer starts: GOAL: /)
})

test('the slash form loads the same skill with no tool call', () => {
  const result = run('ch11/skill.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /the slash form called: nothing/)
  assert.match(result.stdout, /and answered: GOAL: /)
})

test('a scheduled task holds a rule and a target', () => {
  const result = run('ch11/schedule.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /title: write-ping/)
  assert.match(result.stdout, /status: active/)
  assert.match(result.stdout, /rule: RRULE:FREQ=MINUTELY/)
  assert.match(result.stdout, /the target is: session/)
})

test('an edit can pause a task', () => {
  const result = run('ch11/pause.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /calls: schedule_create, schedule_edit, schedule_view/)
  assert.match(result.stdout, /the edit asked for: false/)
  assert.match(result.stdout, /the edit came back as an error: false/)
})

test('exercise 1: another skill, other instructions', () => {
  const result = run('solutions/ch11_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /the model called: skill/)
  assert.match(result.stdout, /the answer: RISK: .+ \/ NEXT STEP: /)
})

test('exercise 2: a daily rule in a named zone', () => {
  const result = run('solutions/ch11_ex2.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /rule: RRULE:FREQ=DAILY/)
  assert.match(result.stdout, /zone in the rule: TZID=Asia\/Shanghai:/)
})

test('exercise 3: two tasks with two rules', () => {
  const result = run('solutions/ch11_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /tasks created: 2/)
  assert.match(result.stdout, /morning-note: RRULE:FREQ=DAILY/)
  assert.match(result.stdout, /weekly-note: RRULE:FREQ=WEEKLY;BYDAY=MO/)
})
