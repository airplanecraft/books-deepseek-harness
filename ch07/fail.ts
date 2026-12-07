// Make a tool fail on purpose: a command that is not there, run exactly as written.
// Book: Chapter 7, section 7.4
// Run: node ch07/fail.ts

// region: fail
import { mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = join(tmpdir(), 'ch07-fail') // ① a folder of its own
mkdirSync(folder, { recursive: true })

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Run exactly this command, with nothing added before or after it: there-is-no-such-command-here. Then tell me how it ended. Answer in English.') // ②
await harness.close()

for (const event of result.events.filter((item) => item.type === 'tool/result')) { // ③ the failure is a result
  const message = event.data.message
  console.log('isError:', message.isError)
  console.log('error:', JSON.stringify(event.data.error))
  console.log('text:', message.content.map((block: { text?: string }) => block.text).join(' ').slice(0, 200))
}
console.log('finishReason:', result.finishReason)
// endregion
