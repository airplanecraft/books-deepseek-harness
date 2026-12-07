// Print what one run returns: the five fields of RunResult, and the events behind them.
// Book: Chapter 3, section 3.3
// Run: node ch03/inspect.ts

// region: inspect
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'
import { loadEnvironment, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: '.dsh-home',
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Which model are you? One sentence, and name the harness that runs you.')
await harness.close()

console.log('sessionId:', result.sessionId)
console.log('finalResponse:', result.finalResponse)
console.log('finishReason:', result.finishReason)
console.log('events:', result.events.length)
console.log('notifications:', result.notifications.length)
console.log('event types:', result.events.map((event) => event.type).join(', '))
// endregion
