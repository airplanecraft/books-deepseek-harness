// Exercise 2 of chapter 12: ask for a note that is not there, and see the failure reach the model.
// Book: Chapter 12, section 12.8
// Run: node solutions/ch12_ex2.ts

// region: ex2
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch12', 'ex2')
writeFileSync(join(folder, 'kickoff.md'), 'Kickoff is on Tuesday.\n')
const patch = join(folder, 'notes.yml')
writeFileSync(patch, `- id: mcp-manager
  config:
    servers:
      notes:
        transport: stdio
        command: '${process.execPath}'
        args: ['${join(CODE_DIR, 'ch12', 'notes-server.ts')}']
        cwd: '${folder}'
`)

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [patch],
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Use the notes server to read a note called missing.md and tell me what it says. Answer in English.')
await harness.close()

const call = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'mcp__notes__read_note') // ① the call
const outcome = result.events.find((item) => item.type === 'tool/result' && item.data.message.toolCallId === call.data.callId)
console.log('the call failed:', outcome.data.message.isError) // ② and the failure is visible
const text = outcome.data.message.content.map((part: { text?: string }) => part.text ?? '').join('')
console.log('the message names the error:', /ENOENT/.test(text))
console.log('finishReason:', result.finishReason)
// endregion
