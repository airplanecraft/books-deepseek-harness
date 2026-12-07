// A patch cannot add an adapter: name a row the profile does not have, and nothing changes.
// Book: Chapter 14, section 14.2
// Run: node ch14/patch.ts

// region: patch
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch14', 'patch')
const patch = join(folder, 'im.yml') // ① a row this profile does not have
writeFileSync(patch, `- id: im
  config:
    enabled: true
`)
const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [patch], // ② the harness takes it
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
