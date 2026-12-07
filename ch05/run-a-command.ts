// Let the model run a shell command, then start a slow one in the background and collect it.
// Book: Chapter 5, section 5.4
// Run: node ch05/run-a-command.ts

// region: run-a-command
import { mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = join(tmpdir(), 'ch05-commands') // ① a folder of its own, outside any project
mkdirSync(folder, { recursive: true })
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Print the version of node you can reach, then count from 1 to 3 in the background and tell me when it is done. Answer in English.') // ②
await harness.close()

for (const event of result.events.filter((item) => item.type === 'tool/call')) {
  console.log('tool call in step', event.data.step + ':', event.data.name, event.data.arguments) // ③
}
console.log('steps:', result.events.filter((item) => item.type === 'step/start').length)
console.log('answer:', result.finalResponse)
// endregion
