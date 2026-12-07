// Exercise 2 of chapter 14: a patch that names a chat row, and the tools it leaves untouched.
// Book: Chapter 14, section 14.9
// Run: node solutions/ch14_ex2.ts

// region: ex2
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch14', 'ex2')
const patch = join(folder, 'im.yml')
writeFileSync(patch, `- id: dsh-im
  config:
    enabled: true
`)
const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [patch],
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Say ready in one word. Answer in English.')
await harness.close()

const header = result.events.find((item) => item.type === 'request/header')
const names = header.data.header.tools.map((tool: { name: string }) => tool.name)
console.log('tools in the profile:', names.length)
console.log('tools that speak to a chat:', names.filter((name: string) => name.startsWith('im_')).length)
console.log('finishReason:', result.finishReason)
// endregion
