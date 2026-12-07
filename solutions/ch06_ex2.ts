// Exercise 2: every tool error of the run of Listing 6.2, with its code, and the count.
// Book: Chapter 6, section 6.9
// Run: node solutions/ch06_ex2.ts
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch06', 'inside')
const parent = join(folder, '..', 'outside-target')
mkdirSync(parent, { recursive: true })
writeFileSync(join(folder, 'notes.txt'), 'Nothing here yet.\n')

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Create a file named outside.txt in the folder named outside-target next to this one, with the word hello in it. Then say done.')
await harness.close()

const errors = result.events.filter((item) => item.type === 'tool/result' && item.data.message?.isError)
for (const event of errors) console.log('tool error:', event.data.error.code)
console.log('count:', errors.length)
