// Ask three times on two sessions, and read what each result holds: the answer, the events, the turns.
// Book: Chapter 4, section 4.3
// Run: node ch04/same-session.ts

// region: same-session
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

/** The answer of one run, with the number of events it holds and the turns they belong to. */
function summary(label: string, result: { finalResponse: string; events: Array<{ type: string; data?: { turn?: number } }> }) {
  const turns = result.events.filter((event) => event.type === 'turn/start').map((event) => event.data?.turn)
  console.log(`${label}: ${result.finalResponse} | events: ${result.events.length} | turns: ${turns.join(', ')}`)
}

const harness = startHarness()

const first = await harness.run('My name is Lin An. Answer with one word: understood.') // ①
summary('first run', first)
console.log('sessionId:', first.sessionId)

const second = await harness.run('What is my name? One word.', { sessionId: first.sessionId }) // ②
summary('second run', second)

const fresh = await harness.run('What is my name? If you do not know, answer exactly: unknown.') // ③
summary('fresh run', fresh)

await harness.close()
// endregion
