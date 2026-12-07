// Exercise 2, second half: read the id from that other folder, resume, and ask for the name.
// Book: Chapter 4, section 4.7
// Run: node solutions/ch04_ex2b.ts
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const file = join(workspace('ch04', 'another-folder'), 'conversation.txt')
const stored = readFileSync(file, 'utf8').trim()
console.log('read from the other folder:', stored)

const harness = startHarness()
const session = await harness.resumeSession(stored)
const result = await session.run('What is my name? One word.')
console.log('resumed run:', result.finalResponse)

await harness.close()
