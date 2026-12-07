// Exercise 1 of chapter 12: the same server under a third name, and the three prefixed names it gets.
// Book: Chapter 12, section 12.8
// Run: node solutions/ch12_ex1.ts

// region: ex1
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch12', 'ex1')
writeFileSync(join(folder, 'kickoff.md'), 'Kickoff is on Tuesday.\n')
const entry = (name: string) => `      ${name}:
        transport: stdio
        command: '${process.execPath}'
        args: ['${join(CODE_DIR, 'ch12', 'notes-server.ts')}']
        cwd: '${folder}'
`
const patch = join(folder, 'three.yml')
writeFileSync(patch, `- id: mcp-manager
  config:
    servers:
${entry('notes')}${entry('drafts')}${entry('archive')}`) // ① three names, one program

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [patch],
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('List the notes from the drafts server only. Answer in English.')
await harness.close()

const header = result.events.find((item) => item.type === 'request/header')
const names = header.data.header.tools.map((tool: { name: string }) => tool.name).filter((name: string) => name.endsWith('__read_note'))
console.log('read_note appears', names.length, 'times:', names.join(', '))
console.log('calls:', result.events.filter((item) => item.type === 'tool/call').map((item) => item.data.name).join(', '))
// endregion
