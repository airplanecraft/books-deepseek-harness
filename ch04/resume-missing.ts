// Try to resume a session that is not there, and print what the runtime says.
// Book: Chapter 4, section 4.4
// Run: node ch04/resume-missing.ts

// region: resume-missing
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = startHarness()
const invented = 'session-00000000000000000000000000000000' // ① an id no run ever returned

try {
  await harness.resumeSession(invented) // ②
  console.log('resumed: that should not happen')
} catch (error) {
  console.log('the call rejected:') // ③ the runtime names the reason, and starts nothing
  console.log((error as Error).message.split('\n').filter(Boolean)[0])
} finally {
  await harness.close()
}
// endregion
