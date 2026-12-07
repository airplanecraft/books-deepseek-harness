// Hand one task to a second agent and wait for its answer: the child works in a context of its own.
// Book: Chapter 10, section 10.2
// Run: node ch10/delegate.ts

// region: delegate
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch10', 'delegate')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Use the workflow tool to run one subagent: give it the task of writing one sentence about the sea into sea.txt in this folder, and return the sentence it wrote. Then tell me that sentence on one line. Answer in English.')
await harness.close()

const call = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'workflow') // ① the orchestration
const script = JSON.parse(call.data.arguments).script
console.log('the script asks for:', script.split('\n').filter((line: string) => line.includes('agent(')).length, 'child') // ② one child
console.log('the script is', script.length, 'characters') // ③ everything the child will ever see
console.log('the line that starts it:', script.split('\n').find((line: string) => line.includes('agent('))?.trim().slice(0, 60))

const catalog = result.events.filter((item) => item.type === 'subagent/catalog') // ④ the parent's record of the child
console.log('children recorded:', catalog.length, 'and the first is', catalog[0].data.mode)

const sessions = new Set(result.notifications.map((item) => item.params?.sessionId).filter(Boolean)) // ⑤ two conversations
console.log('sessions in the notifications:', sessions.size)
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
