// Exercise 1 of chapter 10: one child, and the task as the child received it.
// Book: Chapter 10, section 10.8
// Run: node solutions/ch10_ex1.ts

// region: ex1
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch10', 'ex1')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Use the workflow tool to run one subagent with this task: write one sentence about a forest into forest.txt in this folder. Then tell me done on one line. Answer in English.')
await harness.close()

const call = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'workflow') // ① the orchestration
const script = JSON.parse(call.data.arguments).script
console.log('children in the script:', script.split('\n').filter((line: string) => line.includes('agent(')).length)

const conversations = new Map<string, { type: string; data?: unknown }[]>() // ② the child's own conversation
for (const item of result.notifications) {
  const params = item.params
  if (!params?.sessionId || !params.event) continue
  conversations.set(params.sessionId, [...(conversations.get(params.sessionId) ?? []), params.event])
}
const child = [...conversations].find(([id]) => id !== result.sessionId)
const first = child?.[1].find((event) => event.type === 'user/message')
const text = (first?.data?.content as { text?: string }[] | undefined)?.map((part) => part.text).join(' ') ?? ''
console.log('the task as the child received it:', text.slice(0, 90))
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
