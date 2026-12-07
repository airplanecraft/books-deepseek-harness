// Ask for a compaction on a session, and print the three events it writes.
// Book: Chapter 8, section 8.5
// Run: node ch08/compact.ts

// region: compact
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = startHarness()
const first = await harness.run('My name is Lin An and I work with three clients. Answer with one word: understood.') // ①
const compacted = await harness.run('/compact', { sessionId: first.sessionId }) // ② a native command
await harness.close()

for (const event of compacted.events.filter((item) => item.type.startsWith('compaction/'))) { // ③ what it wrote
  console.log(event.type, JSON.stringify(event.data).slice(0, 220))
}
console.log('finishReason:', compacted.finishReason)
// endregion
