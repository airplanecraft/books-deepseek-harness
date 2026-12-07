// Mount a server of your own: its tools arrive with a prefix, and the model calls them like any other tool.
// Book: Chapter 12, section 12.2
// Run: node ch12/mcp.ts

// region: mcp
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch12', 'mcp')
writeFileSync(join(folder, 'kickoff.md'), 'Kickoff is on Tuesday.\n') // ① a note for the server to find
const patch = join(folder, 'notes.yml') // ② a patch layer, written here so the paths inside it are absolute
writeFileSync(patch, `- id: mcp-manager
  config:
    servers:
      notes:
        transport: stdio
        command: '${process.execPath}'
        args: ['${join(CODE_DIR, 'ch12', 'notes-server.ts')}']
`)

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [patch], // ③ the patch rides in the launch spec
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Use the notes server to list the notes in this folder, then read the kickoff note and tell me the day. Answer in English.')
await harness.close()

const header = result.events.find((item) => item.type === 'request/header') // ④ the tool list, written once
const names = header.data.header.tools.map((tool: { name: string }) => tool.name).filter((name: string) => name.startsWith('mcp__notes'))
console.log('tools from the server:', names.join(', '))
console.log('calls:', result.events.filter((item) => item.type === 'tool/call').map((item) => item.data.name).join(', '))
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
