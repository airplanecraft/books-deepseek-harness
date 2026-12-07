// Ask for a file that is not there, and read the failure the read tool reports.
// Book: Chapter 7, section 7.3
// Run: node ch07/missing-file.ts

// region: missing-file
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch07', 'missing') // ① a folder with one file, and not the one we ask for
writeFileSync(join(folder, 'notes.txt'), 'Nothing here yet.\n')

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Use the read tool on the file named missing.txt in this folder. Answer in English.') // ②
await harness.close()

for (const event of result.events.filter((item) => item.type === 'tool/result')) { // ③
  const message = event.data.message
  console.log('isError:', message.isError)
  console.log('error:', JSON.stringify(event.data.error))
  console.log('text:', message.content.map((block: { text?: string }) => block.text).join(' ').split('\n')[0])
}
console.log('finishReason:', result.finishReason)
// endregion
