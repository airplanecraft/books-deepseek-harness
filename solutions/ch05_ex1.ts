// Exercise 1: a third file in the folder, and the read calls printed as Listing 5.3 does.
// Book: Chapter 5, section 5.8
// Run: node solutions/ch05_ex1.ts
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch05', 'ex1')
writeFileSync(join(folder, 'contract-2026-11.md'), 'Contract of November 2026: 40 hours, 90 an hour, client Aeris.\n')
writeFileSync(join(folder, 'contract-2025-11.md'), 'Contract of November 2025: 20 hours, 80 an hour, client Boreas.\n')
writeFileSync(join(folder, 'contract-2024-11.md'), 'Contract of November 2024: 10 hours, 70 an hour, client Ceres.\n')

const harness = startHarness({ processCwd: folder })
const result = await harness.run('List the files here, read the newest contract, and summarize it in one sentence.')
await harness.close()

const reads = result.events.filter((item) => item.type === 'tool/call' && item.data.name === 'read')
for (const call of reads) console.log('read:', JSON.parse(call.data.arguments).file_path)
console.log('files opened:', reads.length)
console.log('answer:', result.finalResponse)
