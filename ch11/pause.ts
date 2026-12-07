// Pause a task with an edit, and print what the edit asked for.
// Book: Chapter 11, section 11.4
// Run: node ch11/pause.ts

// region: pause
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch11', 'pause')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Create one scheduled task named write-ping that runs every minute starting now, delivered to this conversation, with this instruction: write the word ping into ping.txt. Then pause that task. Then view it. Answer in English.')
await harness.close()

const calls = result.events.filter((item) => item.type === 'tool/call') // ① three calls, in order
console.log('calls:', calls.map((item) => item.data.name).join(', '))

const edited = calls.find((item) => item.data.name === 'schedule_edit')
console.log('the edit asked for:', JSON.parse(edited.data.arguments).active) // ② false pauses
console.log('and named the revision:', Boolean(JSON.parse(edited.data.arguments).expectedUpdatedAt))

const outcome = result.events.filter((item) => item.type === 'tool/result' && item.data.message.toolCallId === edited.data.callId).pop()
console.log('the edit came back as an error:', outcome.data.message.isError)
// endregion
