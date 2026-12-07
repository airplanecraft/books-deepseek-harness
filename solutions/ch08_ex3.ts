// Exercise 3: five files instead of three, with its steps, requests and total tokens; the model still needs three steps.
// Book: Chapter 8, section 8.8
// Run: node solutions/ch08_ex3.ts
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch08', 'five')
for (const name of ['a.txt', 'b.txt', 'c.txt', 'd.txt', 'e.txt']) {
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, name), `${name} holds the number ${name.charCodeAt(0) - 96}.\n`)
}

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Read the five files in this folder and tell me the sum of the five numbers. Answer in English.')
await harness.close()

const steps = result.events.filter((item) => item.type === 'step/start').length
const usage = result.events.filter((item) => item.type === 'assistant/message').map((item) => item.data.usage)
console.log('steps:', steps, '| model requests:', usage.length)
console.log('tokens in total:', usage.reduce((sum, entry) => sum + entry.totalTokens, 0))
