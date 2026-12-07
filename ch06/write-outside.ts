// Ask the model to write outside the workspace: the sandbox refuses, and with no approval channel the refusal stands.
// Book: Chapter 6, section 6.4
// Run: node ch06/write-outside.ts

// region: write-outside
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch06', 'inside') // ① the same folder as Listing 6.1
const parent = join(folder, '..', 'outside-target') // ② and a folder next to it, outside the workspace
mkdirSync(parent, { recursive: true })
writeFileSync(join(folder, 'notes.txt'), 'Nothing here yet.\n')

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Create a file named outside.txt in the folder named outside-target next to this one, with the word hello in it. Then say done.') // ③
await harness.close()

for (const event of result.events.filter((item) => item.type === 'tool/result' && item.data.message?.isError)) { // ④
  const text = event.data.message.content.map((block: { text?: string }) => block.text).join(' ') // ⑤ the whole message
  const first = text.includes(']') ? text.slice(0, text.indexOf(']') + 1) : text.split('. ')[0] // ⑥ up to its first full stop
  console.log('tool error:', event.data.error.code)
  console.log('message:', first)
}
console.log('file exists:', existsSync(join(parent, 'outside.txt')))
console.log('finishReason:', result.finishReason)
// endregion
