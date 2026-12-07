// Hand over a finished file: the model declares it as a deliverable, and the event names it for your program.
// Book: Chapter 9, section 9.5
// Run: node ch09/present.ts

// region: present
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch09', 'present')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Write a file named plan.md with three bullet points about organizing a project. Then present that file to me. Answer in English.')

const call = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'present') // ① the declaration
const arguments_ = JSON.parse(call.data.arguments) // ② the arguments are text, as for every tool
console.log('the call names:', arguments_.files[0].path)
console.log('description:', arguments_.files[0].description)

const delivered = result.events.find((item) => item.type === 'deliverables/presented') // ③ the event your program can wait for
console.log('the event names:', delivered.data.files[0].path) // ④ the same file, with the folder in front
const at = result.events.indexOf(call) // ⑤ what the stream wrote around the call, in order
console.log('in order:', result.events.slice(at, at + 3).map((item) => item.type).join(', '))
console.log('finishReason:', result.finishReason)
await harness.close()
// endregion
