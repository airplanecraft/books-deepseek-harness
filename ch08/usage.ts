// Print what one run cost: the usage of every model request, and where it sits in the event stream.
// Book: Chapter 8, section 8.4
// Run: node ch08/usage.ts

// region: usage
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = startHarness()
const result = await harness.run('Which model are you? One sentence, and name the harness that runs you. Answer in English.') // ①
await harness.close()

for (const event of result.events.filter((item) => item.type === 'assistant/message')) { // ② one per model request
  console.log('usage:', JSON.stringify(event.data.usage)) // ③ next to the message, not inside it
}
const context = result.events.find((item) => item.type === 'request/context') // ④ the window of this request
console.log('contextWindow:', context.data.contextWindow)
console.log('finishReason:', result.finishReason)
// endregion
