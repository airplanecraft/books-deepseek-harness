// The shared helpers of the repository: where a cassette lives, where an example works, and how a recording answers.
// Book: Chapter 2, section 2.5
// Run: node --test 'tests/*.test.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { CODE_DIR, workspace } from '../common.ts'
import { cassetteOf, startReplayServer } from '../offline.ts'

test('a cassette is named after the chapter folder and the script', () => {
  assert.equal(cassetteOf('/somewhere/ch05/tools.ts'), join(CODE_DIR, 'replay', 'ch05', 'tools.json'))
  // a solution sits two folders down: the chapter is still the one in its path
  assert.equal(cassetteOf('/somewhere/solutions/ch05_ex1.ts'), join(CODE_DIR, 'replay', 'ch05', 'ch05_ex1.json'))
})

test('a workspace is a folder of its own inside the repository', () => {
  const dir = workspace('ch05', 'test-run')
  assert.ok(dir.startsWith(join(CODE_DIR, 'workspace')))
  assert.ok(existsSync(dir))
})

test('a recording that talks to two paths answers each path in its own order', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'book-replay-'))
  const cassette = join(folder, 'two-paths.json')
  const exchange = (path: string, status: number, body: string) => ({
    request: { method: 'POST', path, contentType: '', body: '' },
    response: { status, contentType: 'application/json', body },
  })
  // the order a run makes them in: a message request, then an upload, then a message request again
  writeFileSync(cassette, JSON.stringify({ version: 1, exchanges: [
    exchange('/v1/messages', 200, 'first answer'),
    exchange('/v1/files', 400, 'upload refused'),
    exchange('/v1/messages', 200, 'second answer'),
  ] }))
  const server = await startReplayServer(cassette)
  const post = (path: string) => fetch(`${server.baseUrl}${path.slice(3)}`, { method: 'POST' }).then((reply) => reply.text())
  assert.equal(await post('/v1/messages'), 'first answer')
  assert.equal(await post('/v1/files'), 'upload refused')
  assert.equal(await post('/v1/messages'), 'second answer')
  await server.close()
})
