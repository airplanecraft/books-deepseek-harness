// Exercise 2: one command in the foreground, one job in the background, and every tool call printed.
// Book: Chapter 5, section 5.8
// Run: node solutions/ch05_ex2.ts
import { mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = join(tmpdir(), 'ch05-ex2')
mkdirSync(folder, { recursive: true })

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Print the current date, then count from 1 to 5 in the background and tell me when it is done. Answer in English.')
await harness.close()

for (const event of result.events.filter((item) => item.type === 'tool/call')) {
  console.log('tool call:', event.data.name, event.data.arguments.slice(0, 70))
}
