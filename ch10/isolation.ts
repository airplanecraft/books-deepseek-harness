// A child has a conversation of its own: nothing of the parent's reaches it except the task it is given.
// Book: Chapter 10, section 10.2
// Run: node ch10/isolation.ts

// region: isolation
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch10', 'isolation')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Remember this code word: marble. Use the workflow tool to run one subagent with this task: write one sentence about the sea into sea.txt in this folder. Do not mention the code word to the child in any way. Then tell me done on one line. Answer in English.')
await harness.close()

const conversations = new Map<string, { type: string; data?: unknown }[]>() // ① every event, by conversation
for (const item of result.notifications) {
  const params = item.params
  if (!params?.sessionId || !params.event) continue
  conversations.set(params.sessionId, [...(conversations.get(params.sessionId) ?? []), params.event])
}
console.log('sessions in the notifications:', conversations.size)

for (const [id, events] of conversations) { // ② the root's and the child's
  const first = events.find((event) => event.type === 'user/message')
  const text = (first?.data?.content as { text?: string }[] | undefined)?.map((part) => part.text).join(' ') ?? ''
  console.log(`${id === result.sessionId ? 'the root' : 'a child'} starts with: ${text.slice(0, 72)}`)
}
const child = [...conversations].find(([id]) => id !== result.sessionId)?.[1] ?? []
console.log('the word marble appears in the child:', JSON.stringify(child).includes('marble')) // ③ only the task goes in
// endregion
