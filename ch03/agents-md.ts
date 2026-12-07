// Put one line into an AGENTS.md, ask the question of Listing 3.1, and see where that line turns up.
// Book: Chapter 3, section 3.5
// Run: node ch03/agents-md.ts

// region: agents-md
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'
import { loadEnvironment, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const work = join(tmpdir(), 'ch03-agents-md') // ① a folder of its own, so the file touches nothing of yours
mkdirSync(work, { recursive: true })
writeFileSync(join(work, 'AGENTS.md'), 'Answer in one sentence, and end every answer with the word "notes".\n') // ②

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: '.dsh-home',
  processCwd: work, // ③ the runtime works in that folder, so the project chain finds the file
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Which model are you? One sentence, and name the harness that runs you.')
await harness.close()

const carriers = result.events // ④ which events hold our line?
  .filter((event) => JSON.stringify(event).includes('end every answer with the word'))
  .map((event) => event.type)
console.log('finalResponse:', result.finalResponse)
console.log('the answer ends with "notes":', /notes[.!]?$/.test(result.finalResponse.trim()))
console.log('event types that hold the line:', carriers.join(', '))
// endregion
