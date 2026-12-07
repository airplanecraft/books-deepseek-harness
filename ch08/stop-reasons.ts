// Collect the reason of every turn a run closed, and the value of finishReason beside it.
// Book: Chapter 8, section 8.2
// Run: node ch08/stop-reasons.ts

// region: stop-reasons
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = startHarness()
const result = await harness.run('Which model are you? One sentence, and name the harness that runs you. Answer in English.')
await harness.close()

for (const event of result.events.filter((item) => item.type === 'turn/end')) { // ① every turn, with its reason
  console.log('turn', event.data.turn, 'ended because', JSON.stringify(event.data.reason))
}
console.log('finishReason:', result.finishReason) // ② the copy the result carries
// endregion
