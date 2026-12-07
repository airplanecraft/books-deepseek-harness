// Ask for work that needs several steps, and count what it cost in steps, requests and tokens.
// Book: Chapter 8, section 8.3
// Run: node ch08/many-steps.ts

// region: many-steps
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch08', 'notes') // ① three files, one fact each
for (const name of ['a.txt', 'b.txt', 'c.txt']) {
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, name), `${name} holds the number ${name.charCodeAt(0) - 96}.\n`)
}

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Read the three files in this folder and tell me the sum of the three numbers. Answer in English.') // ②
await harness.close()

const steps = result.events.filter((item) => item.type === 'step/start').length
const answers = result.events.filter((item) => item.type === 'assistant/message') // ③ one per model request
console.log('steps:', steps, '| model requests:', answers.length) // ④ what the loop cost
console.log('request/header events:', result.events.filter((item) => item.type === 'request/header').length) // ⑤ written when the loop starts
console.log('usage per request:', JSON.stringify(answers.map((item) => item.data.usage)))
console.log('finishReason:', result.finishReason)
// endregion
