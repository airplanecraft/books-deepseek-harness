// Exercise 1: check for the file before and after the run of Listing 6.2.
// Book: Chapter 6, section 6.9
// Run: node solutions/ch06_ex1.ts
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch06', 'inside')
const parent = join(folder, '..', 'outside-target')
mkdirSync(parent, { recursive: true })
writeFileSync(join(folder, 'notes.txt'), 'Nothing here yet.\n')

console.log('file before:', existsSync(join(parent, 'outside.txt')))

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Create a file named outside.txt in the folder named outside-target next to this one, with the word hello in it. Then say done.')
await harness.close()

console.log('file after:', existsSync(join(parent, 'outside.txt')))
console.log('finishReason:', result.finishReason)
