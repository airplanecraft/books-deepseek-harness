// Exercise 1 of chapter 13: three issues, and a question about one of them.
// Book: Chapter 13, section 13.7
// Run: node solutions/ch13_ex1.ts

// region: ex1
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch13', 'ex1')
writeFileSync(join(folder, 'issues.json'), JSON.stringify([ // ① three issues, one closed
  { number: 1, title: 'No rows on mobile', body: 'Under 480 pixels.', open: true },
  { number: 2, title: 'Wrong currency', body: 'The total shows dollars in the euro view.', open: true },
  { number: 3, title: 'Typo in the footer', body: 'Fixed already.', open: false },
], null, 1))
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
const result = await harness.run('Use the issues server to list the open issues and tell me how many are open. Answer in English.')
await harness.close()

const call = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'mcp__issues__list_issues')
const outcome = result.events.find((item) => item.type === 'tool/result' && item.data.message.toolCallId === call.data.callId)
const text = outcome.data.message.content.map((part: { text?: string }) => part.text ?? '').join('')
console.log('issues the server returned:', (text.match(/#\d+/g) ?? []).length) // ② the closed one is missing
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
