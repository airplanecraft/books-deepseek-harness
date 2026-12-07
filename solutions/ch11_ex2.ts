// Exercise 2 of chapter 11: a daily task at nine in a named zone, and what the runtime says about it.
// Book: Chapter 11, section 11.8
// Run: node solutions/ch11_ex2.ts

// region: ex2
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch11', 'ex2')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Create one scheduled task named morning-note that runs every day at nine in the morning in Asia/Shanghai, delivered to this conversation, with this instruction: write one line about today into today.txt. Then view the task. Answer in English.')
await harness.close()

const created = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'schedule_create')
const outcome = result.events.filter((item) => item.type === 'tool/result' && item.data.message.toolCallId === created.data.callId).pop()
const task = JSON.parse(outcome.data.message.content.map((part: { text?: string }) => part.text ?? '').join(''))
console.log('rule:', task.rrule.split('\n')[1])
console.log('zone in the rule:', task.rrule.split('\n')[0].split(';')[1])
console.log('the rule asks for a time:', task.rrule.split('\n')[0].split(':')[1])
// endregion
