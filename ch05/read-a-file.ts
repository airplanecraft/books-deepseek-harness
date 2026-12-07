// Ask the model to find a file and read it, then print the tool calls it made to get there.
// Book: Chapter 5, section 5.2
// Run: node ch05/read-a-file.ts

// region: read-a-file
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch05', 'contracts') // ① a folder of its own, so the model finds our files and no others
writeFileSync(join(folder, 'contract-2026-11.md'), 'Contract of November 2026: 40 hours, 90 an hour, client Aeris.\n')
writeFileSync(join(folder, 'contract-2025-11.md'), 'Contract of November 2025: 20 hours, 80 an hour, client Boreas.\n')

const harness = startHarness({ processCwd: folder }) // ② the runtime works inside that folder
const result = await harness.run('List the files here, read the newest contract, and summarize it in one sentence.') // ③
await harness.close()

for (const event of result.events.filter((item) => item.type === 'tool/call')) { // ④ what it asked for
  console.log('tool call:', event.data.name, event.data.arguments) // ⑤ the arguments arrive as text
}
console.log('answer:', result.finalResponse)
// endregion
