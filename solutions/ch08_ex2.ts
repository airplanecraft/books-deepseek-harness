// Exercise 2: the usage of every model request of Listing 8.2, and the sum of their output tokens.
// Book: Chapter 8, section 8.8
// Run: node solutions/ch08_ex2.ts
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch08', 'notes')
for (const name of ['a.txt', 'b.txt', 'c.txt']) {
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, name), `${name} holds the number ${name.charCodeAt(0) - 96}.\n`)
}

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Read the three files in this folder and tell me the sum of the three numbers. Answer in English.')
await harness.close()

const usage = result.events.filter((item) => item.type === 'assistant/message').map((item) => item.data.usage)
for (const entry of usage) console.log('usage:', JSON.stringify(entry))
console.log('output tokens in total:', usage.reduce((sum, entry) => sum + entry.outputTokens, 0))
