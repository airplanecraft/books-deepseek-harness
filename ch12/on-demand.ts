// A server whose tools stay out of the request until the model asks for them.
// Book: Chapter 12, section 12.4
// Run: node ch12/on-demand.ts

// region: on-demand
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch12', 'on-demand')
writeFileSync(join(folder, 'kickoff.md'), 'Kickoff is on Tuesday.\n')
const patch = join(folder, 'notes.yml')
writeFileSync(patch, `- id: mcp-manager
  config:
    servers:
      notes:
        transport: stdio
        command: '${process.execPath}'
        args: ['${join(CODE_DIR, 'ch12', 'notes-server.ts')}']
        toolLoading: on-demand
`) // ① the one line that changes where the tools live

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [patch],
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Use the notes server to read the kickoff note in this folder and tell me the day. Answer in English.')
await harness.close()

const header = result.events.find((item) => item.type === 'request/header') // ② the first request
const names = header.data.header.tools.map((tool: { name: string }) => tool.name)
console.log('the note tools are in the first request:', names.some((name: string) => name.endsWith('__read_note')))
console.log('the loader is:', names.filter((name: string) => name.includes('load_tools')).join(', '))
console.log('calls:', result.events.filter((item) => item.type === 'tool/call').map((item) => item.data.name).join(', '))
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
