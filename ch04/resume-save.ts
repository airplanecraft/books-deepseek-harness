// Tell the model a name, close the harness, and store the id of that conversation for the next program.
// Book: Chapter 4, section 4.4
// Run: node ch04/resume-save.ts

// region: resume-save
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = startHarness()
const first = await harness.run('My name is Lin An. Answer with one word: understood.') // ①
await harness.close() // ② the runtime is gone; the conversation stays in its home

const file = join(workspace('ch04', 'resume'), 'session-id.txt') // ③ the id is the only thing to store
writeFileSync(file, first.sessionId)
console.log('stored:', first.sessionId)
console.log('first run:', first.finalResponse)
// endregion
