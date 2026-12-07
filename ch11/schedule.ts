// A task that outlives the run: create it, read it back, and print what it holds.
// Book: Chapter 11, section 11.3
// Run: node ch11/schedule.ts

// region: schedule
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch11', 'schedule')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Create one scheduled task named write-ping that runs every minute starting now, delivered to this conversation, with this instruction: write the word ping into ping.txt in the working directory. Then view the task. Answer in English.')
await harness.close()

const created = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'schedule_create') // ① the call
const outcome = result.events.find((item) => item.type === 'tool/result' && item.data.message.toolCallId === created.data.callId)
const task = JSON.parse(outcome.data.message.content.map((part: { text?: string }) => part.text ?? '').join('')) // ② JSON as text

console.log('title:', task.title) // ③ what a task holds
console.log('status:', task.status)
console.log('rule:', task.rrule.split('\n')[1])
console.log('the target is:', task.target.kind)
console.log('tools called:', result.events.filter((item) => item.type === 'tool/call').map((item) => item.data.name).join(', '))
// endregion
