// Exercise 2: every tool result of Listing 7.2, with its flag and its code.
// Book: Chapter 7, section 7.8
// Run: node solutions/ch07_ex2.ts
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch07', 'missing')
writeFileSync(join(folder, 'notes.txt'), 'Nothing here yet.\n')

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Use the read tool on the file named missing.txt in this folder. Answer in English.')
await harness.close()

for (const event of result.events.filter((item) => item.type === 'tool/result')) {
  console.log('isError:', event.data.message.isError, '| code:', event.data.error?.code ?? 'none')
}
