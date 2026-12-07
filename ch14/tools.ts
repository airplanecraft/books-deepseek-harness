// What the profile offers for chat, before anything is mounted: count the tools that speak to an IM.
// Book: Chapter 14, section 14.2
// Run: node ch14/tools.ts

// region: tools
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch14', 'tools')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Say ready in one word. Answer in English.')
await harness.close()

const header = result.events.find((item) => item.type === 'request/header') // ① the list the model was given
const names = header.data.header.tools.map((tool: { name: string }) => tool.name)
console.log('tools in the profile:', names.length)
console.log('tools that speak to a chat:', names.filter((name: string) => name.startsWith('im_')).length)
console.log('finishReason:', result.finishReason)
// endregion
