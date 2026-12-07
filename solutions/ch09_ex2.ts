// Exercise 2 of chapter 9: two files declared as deliverables in one call.
// Book: Chapter 9, section 9.9
// Run: node solutions/ch09_ex2.ts

// region: ex2
import { basename } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch09', 'ex2')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Write two files in this folder: notes.md with two bullet points about a project kickoff, and open-questions.md with two questions to ask the client. Then present both files to me. Answer in English.')

const call = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'present')
const arguments_ = JSON.parse(call.data.arguments) // ① the arguments are text
console.log('files in the call:', arguments_.files.length)
for (const file of arguments_.files) console.log('declared:', basename(file.path))

const delivered = result.events.find((item) => item.type === 'deliverables/presented') // ② one event for both
console.log('files the event names:', delivered.data.files.map((file: { path: string }) => basename(file.path)).join(', '))
console.log('finishReason:', result.finishReason)
await harness.close()
// endregion
