// The fault of the story: asked for one contract, the model reads both. Print every file it opened.
// Book: Chapter 5, section 5.5
// Run: node ch05/reads-everything.ts

// region: reads-everything
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch05', 'contracts')
writeFileSync(join(folder, 'contract-2026-11.md'), 'Contract of November 2026: 40 hours, 90 an hour, client Aeris.\n')
writeFileSync(join(folder, 'contract-2025-11.md'), 'Contract of November 2025: 20 hours, 80 an hour, client Boreas.\n')

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Summarize the contract of last month in one sentence.') // ① today is 2026-12-05
await harness.close()

for (const event of result.events.filter((item) => item.type === 'tool/call')) { // ② every call, with its step
  const arguments_ = JSON.parse(event.data.arguments) // ③ the arguments are text, so they parse
  console.log('step', event.data.step + ':', event.data.name, arguments_.file_path ?? arguments_.command)
}
console.log('answer:', result.finalResponse)
// endregion
