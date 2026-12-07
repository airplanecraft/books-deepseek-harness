// Exercise 2, first half: tell the model a name and store the id in another folder.
// Book: Chapter 4, section 4.7
// Run: node solutions/ch04_ex2.ts
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = startHarness()
const first = await harness.run('My name is Lin An. Answer with one word: understood.')
await harness.close()

const file = join(workspace('ch04', 'another-folder'), 'conversation.txt')
writeFileSync(file, first.sessionId)
console.log('stored in another folder:', first.sessionId)
console.log('first run:', first.finalResponse)
