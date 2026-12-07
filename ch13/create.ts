// Open an issue through the server: a write, on the other side of the protocol.
// Book: Chapter 13, section 13.3
// Run: node ch13/create.ts

// region: create
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch13', 'create')
writeFileSync(join(folder, 'issues.json'), JSON.stringify([{ number: 1, title: 'The pricing page is empty on mobile', body: 'No rows under 480 pixels.', open: true }], null, 1))
const patch = join(folder, 'issues.yml')
writeFileSync(patch, `- id: mcp-manager
  config:
    servers:
      issues:
        transport: stdio
        command: '${process.execPath}'
        args: ['${join(CODE_DIR, 'ch13', 'issues-server.ts')}']
`)

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [patch],
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Open one issue with the issues server, titled "The export button does nothing", with a body that says the button gives no feedback. Then tell me the issue number. Answer in English.')
await harness.close()

const call = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'mcp__issues__create_issue') // ① the write
console.log('the title it sent:', JSON.parse(call.data.arguments).title)
const issues = JSON.parse(readFileSync(join(folder, 'issues.json'), 'utf8')) as { number: number }[] // ② what the server kept
console.log('issues in the file:', issues.length)
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
