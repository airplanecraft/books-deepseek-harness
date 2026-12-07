// Cap the output and read the reason the run stopped with: a small maxTokens cuts the answer short.
// Book: Chapter 8, section 8.2
// Run: node ch08/truncated.ts

// region: truncated
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = startHarness({ maxTokens: 30 }) // ① thirty tokens is a few words
const result = await harness.run('Count from 1 to 40, one number per line. Answer in English.') // ②
await harness.close()

for (const event of result.events.filter((item) => item.type === 'turn/end')) { // ③ the reason
  console.log('turn', event.data.turn, 'ended because', JSON.stringify(event.data.reason))
}
console.log('finishReason:', result.finishReason)
console.log('answer:', JSON.stringify(result.finalResponse.slice(0, 60)))
// endregion
