// Exercise 1: run the question twice on one session, and print the reason of every turn the second result holds.
// Book: Chapter 8, section 8.8
// Run: node solutions/ch08_ex1.ts
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = startHarness()
const first = await harness.run('Which model are you? One sentence, and name the harness that runs you. Answer in English.')
const second = await harness.run('Which model are you? One sentence, and name the harness that runs you. Answer in English.', { sessionId: first.sessionId })
await harness.close()

for (const event of second.events.filter((item) => item.type === 'turn/end')) {
  console.log('turn', event.data.turn, 'ended because', JSON.stringify(event.data.reason))
}
console.log('finishReason:', second.finishReason)
