// Exercise 3: one program, two answers from the same model: "unknown" from a fresh session, "Lin" from the first one.
// Book: Chapter 4, section 4.7
// Run: node solutions/ch04_ex3.ts
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = startHarness()
const first = await harness.run('My name is Lin An. Answer with one word: understood.')

const fresh = await harness.run('What is my name? If you do not know, answer exactly: unknown.')
console.log('fresh run:', fresh.finalResponse)

const same = await harness.run('What is my name? One word.', { sessionId: first.sessionId })
console.log('same session:', same.finalResponse)

await harness.close()
