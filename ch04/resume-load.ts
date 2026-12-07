// A second program: read the stored id, restore that conversation, and ask what it was told.
// Book: Chapter 4, section 4.4
// Run: node ch04/resume-load.ts

// region: resume-load
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const file = join(workspace('ch04', 'resume'), 'session-id.txt')
const stored = readFileSync(file, 'utf8').trim() // ① the id from the first program
console.log('stored:', stored)

const harness = startHarness()
const session = await harness.resumeSession(stored) // ② the conversation comes back from its home
const result = await session.run('What is my name? One word.') // ③
console.log('resumed run:', result.finalResponse)

await harness.close()
// endregion
