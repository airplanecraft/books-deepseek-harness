// Exercise 2 of chapter 10: three children in one script, and the conversations the run holds.
// Book: Chapter 10, section 10.8
// Run: node solutions/ch10_ex2.ts

// region: ex2
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch10', 'ex2')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Use the workflow tool with its parallel hook to run three subagents at the same time: one writes a.txt with one word, one writes b.txt with one word, one writes c.txt with one word. Then tell me done on one line. Answer in English.')
await harness.close()

const catalog = result.events.filter((item) => item.type === 'subagent/catalog') // ① three records
console.log('children recorded:', catalog.length)

const sessions = new Set(result.notifications.map((item) => item.params?.sessionId).filter(Boolean)) // ② four conversations
console.log('sessions in the notifications:', sessions.size)
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
