// Exercise 1: a fourth run on the first session, after the fresh one, and the numbers of all four.
// Book: Chapter 4, section 4.7
// Run: node solutions/ch04_ex1.ts
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = startHarness()
const first = await harness.run('My name is Lin An. Answer with one word: understood.')
const second = await harness.run('What is my name? One word.', { sessionId: first.sessionId })
const fresh = await harness.run('What is my name? If you do not know, answer exactly: unknown.')
const again = await harness.run('What is my name? One word.', { sessionId: first.sessionId })

for (const [label, result] of [['first', first], ['second', second], ['fresh', fresh], ['again', again]]) {
  const turns = result.events.filter((event) => event.type === 'turn/start').map((event) => event.data.turn)
  console.log(`${label}: ${result.finalResponse} | events: ${result.events.length} | turns: ${turns.join(', ')}`)
}

await harness.close()
