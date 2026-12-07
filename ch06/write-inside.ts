// Ask the model to write inside the workspace, where the default preset allows it without asking anyone.
// Book: Chapter 6, section 6.3
// Run: node ch06/write-inside.ts

// region: write-inside
import { existsSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch06', 'inside') // ① a folder of its own
writeFileSync(join(folder, 'notes.txt'), 'Nothing here yet.\n')
rmSync(join(folder, 'today.txt'), { force: true }) // and no leftover from an earlier run

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Create a file named today.txt in this folder, with the word hello in it. Then say done. Answer in English.') // ②
await harness.close()

console.log('finishReason:', result.finishReason)
console.log('file exists:', existsSync(join(folder, 'today.txt'))) // ③ did it write?
console.log('tool results:', result.events.filter((item) => item.type === 'tool/result').length)
// endregion
