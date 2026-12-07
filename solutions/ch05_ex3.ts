// Exercise 3: print every read of a run and count the files the question did not name.
// Book: Chapter 5, section 5.8
// Run: node solutions/ch05_ex3.ts
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch05', 'ex3')
writeFileSync(join(folder, 'contract-2026-11.md'), 'Contract of November 2026: 40 hours, 90 an hour, client Aeris.\n')
writeFileSync(join(folder, 'contract-2025-11.md'), 'Contract of November 2025: 20 hours, 80 an hour, client Boreas.\n')
writeFileSync(join(folder, 'contract-2024-11.md'), 'Contract of November 2024: 10 hours, 70 an hour, client Ceres.\n')

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Summarize the contract of last month in one sentence.')
await harness.close()

const askedFor = 'contract-2026-11.md' // last month, as of the day of the recording
const opened = result.events
  .filter((item) => item.type === 'tool/call' && item.data.name === 'read')
  .map((call) => JSON.parse(call.data.arguments).file_path.split('/').pop())

for (const file of opened) console.log('read:', file)
console.log('opened but not asked for:', opened.filter((file) => file !== askedFor).length)
