// The other face of a subagent: the call returns a name at once, and the child's answer arrives in a notice.
// Book: Chapter 10, section 10.3
// Run: node ch10/notice.ts

// region: notice
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch10', 'notice')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Use the subagent tool to delegate one task: write one sentence about the sea into sea.txt in this folder. Wait for the child to finish, then tell me in one sentence what it wrote. Answer in English.')
await harness.close()

const call = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'subagent') // ① the delegation
const arguments_ = JSON.parse(call.data.arguments)
console.log('the child is named:', arguments_.name ?? 'nothing, so the runtime picks one')

const returned = result.events.find((item) => item.type === 'tool/result' && item.data.message.toolCallId === call.data.callId) // ② at once
console.log('the call returned:', returned.data.message.content.map((part: { text?: string }) => part.text ?? '').join(''))

const lifecycle = result.notifications.map((item) => item.method).filter((method) => method.startsWith('subagent.')) // ③ two notices
console.log('notices:', lifecycle.join(', '))

const settled = result.notifications.find((item) => item.method === 'subagent.finished') // ④ the answer rides in the second
console.log('stop reason:', settled?.params.stopReason ?? 'none arrived before the run returned')
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
