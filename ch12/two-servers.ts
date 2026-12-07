// Two servers, one tool name each: the prefix keeps them apart, and the model picks by name.
// Book: Chapter 12, section 12.3
// Run: node ch12/two-servers.ts

// region: two-servers
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch12', 'two-servers')
writeFileSync(join(folder, 'kickoff.md'), 'Kickoff is on Tuesday.\n')
const patch = join(folder, 'two.yml') // ① one program, two entries, and each entry is a server
writeFileSync(patch, `- id: mcp-manager
  config:
    servers:
      notes:
        transport: stdio
        command: '${process.execPath}'
        args: ['${join(CODE_DIR, 'ch12', 'notes-server.ts')}']
      archive:
        transport: stdio
        command: '${process.execPath}'
        args: ['${join(CODE_DIR, 'ch12', 'notes-server.ts')}']
`)

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [patch],
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Use both servers to list their notes, then read the kickoff note from each and tell me the two days. Answer in English.')
await harness.close()

const header = result.events.find((item) => item.type === 'request/header') // ② the tool list, once
const names = header.data.header.tools.map((tool: { name: string }) => tool.name).filter((name: string) => name.includes('list_notes'))
console.log('tools named list_notes:', names.join(', '))
console.log('calls:', result.events.filter((item) => item.type === 'tool/call').map((item) => item.data.name).join(', '))
// endregion
