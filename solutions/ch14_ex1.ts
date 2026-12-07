// Exercise 1 of chapter 14: what the profile does offer, in one list.
// Book: Chapter 14, section 14.9
// Run: node solutions/ch14_ex1.ts

// region: ex1
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch14', 'ex1')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Say ready in one word. Answer in English.')
await harness.close()

const header = result.events.find((item) => item.type === 'request/header')
const names = header.data.header.tools.map((tool: { name: string }) => tool.name)
console.log('tools that read a file:', names.filter((name: string) => name === 'read' || name === 'read_image').join(', '))
console.log('tools that speak to a chat:', names.filter((name: string) => name.startsWith('im_')).length)
console.log('finishReason:', result.finishReason)
// endregion
