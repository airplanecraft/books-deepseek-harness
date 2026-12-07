// The same question with nobody to answer it: the tool fails, the model asks in plain text, and the run completes.
// Book: Chapter 9, section 9.4
// Run: node ch09/ask-nobody.ts

// region: ask-nobody
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch09', 'ask-nobody')
const harness = startHarness({ processCwd: folder }) // ① no onUserQuestion this time
const result = await harness.run('Write a one-page note about organizing a project, in this folder. Before you write anything, ask me whether the file should be markdown or plain text. Wait for my answer, then write it. Answer in English.')
await harness.close()

for (const event of result.events.filter((item) => item.type === 'tool/result' && item.data.message.isError)) { // ② the failure
  console.log('tool error:', event.data.error.code)
  console.log('message:', event.data.message.content.map((part: { text?: string }) => part.text ?? '').join(''))
}
console.log('calls:', result.events.filter((item) => item.type === 'tool/call').map((item) => item.data.name).join(', '))
console.log('answer:', result.finalResponse) // ③ it asks in text instead
console.log('finishReason:', result.finishReason)
// endregion
