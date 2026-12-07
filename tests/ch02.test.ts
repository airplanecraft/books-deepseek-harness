// Run the examples and the solutions of chapter 2 offline: the first run, the home it makes, the rows of two profiles, and a patch.
// Book: Chapter 2, section 2.10
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CODE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..')

/** One program of the repository, offline, in a harness home of its own that the caller may share between two runs. */
function run(script: string, home: string = mkdtempSync(join(tmpdir(), 'book-ch02-'))): { status: number | null; stdout: string; stderr: string } {
  const result = spawnSync(process.execPath, [join(CODE_DIR, script)], {
    cwd: CODE_DIR,
    env: { ...process.env, OFFLINE: '1', DEEPSEEK_API_KEY: 'offline', BOOK_DSH_HOME: home },
    encoding: 'utf8',
  })
  return { status: result.status, stdout: result.stdout, stderr: result.stderr }
}

test('the first run answers from the command line', () => {
  const result = run('ch02/hello.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /exit code: 0\nanswer: PROBE_OK\n$/)
})

test('the home the first run makes', () => {
  const home = mkdtempSync(join(tmpdir(), 'book-ch02-home-'))
  const first = run('ch02/hello.ts', home)
  assert.equal(first.status, 0, first.stderr)
  const result = run('ch02/home.ts', home)
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /profiles\/\n {2}headless\/\n {4}cordis\.patch\.yml\n {4}cordis\.yml\n {4}package\.json/)
  assert.match(result.stdout, /session-<id>\/\n {6}session\.lock\n {6}session\.v4\.jsonl\.zstd/)
})

test('the rows of two profiles, compared', () => {
  const result = run('ch02/profiles.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /rows in both: 102\n/)
  assert.match(result.stdout, /only in headless: headless-startup, headless-runner\n/)
  const onlySdk = /only in sdk: (.*)\n/.exec(result.stdout)?.[1].split(', ') ?? []
  assert.equal(onlySdk.length, 22)
  assert.ok(onlySdk.includes('mcp-manager') && onlySdk.includes('office-kit') && onlySdk.includes('present'))
})

test('a patch turns the session-log upload off, and the run still answers', () => {
  const result = run('ch02/quiet.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /- id: session-log-deepseek\n {2}name: '@deepseek-ai\/dsh-session-log-deepseek'\n {2}config:\n {4}enabled: false\nexit code: 0\nanswer: PROBE_OK\n$/)
})

test('exercise 1: the sdk rows alone, in alphabetical order', () => {
  const result = run('solutions/ch02_ex1.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /only in sdk: 22\ntool rows among them: 4\n/)
  const names = result.stdout.trim().split('\n').at(-1).split(', ')
  assert.deepEqual([...names].sort(), names)
  assert.ok(names.includes('mcp-manager') && names.includes('tool-schedule'))
})

test('exercise 2: the tree and the bundles', () => {
  const home = mkdtempSync(join(tmpdir(), 'book-ch02-ex2-'))
  assert.equal(run('ch02/hello.ts', home).status, 0)
  const result = run('solutions/ch02_ex2.ts', home)
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /bundles: @deepseek-ai\/dsh-base, @deepseek-ai\/dsh-headless/)
})

test('exercise 3: the whole config replaced, and a warning for the row that is not there', () => {
  const result = run('solutions/ch02_ex3.ts')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /config:\n {4}enabled: true\n {4}maxBytes: 1048576\n/)
  assert.match(result.stdout, /warning names the missing row: true/)
})
