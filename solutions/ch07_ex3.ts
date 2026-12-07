// Exercise 3: a failing command on its own, then the same command with an echo after it.
// Book: Chapter 7, section 7.8
// Run: node solutions/ch07_ex3.ts
import { mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = join(tmpdir(), 'ch07-ex3')
mkdirSync(folder, { recursive: true })

const harness = startHarness({ processCwd: folder })
const first = await harness.run('Run exactly this command, with nothing added before or after it: there-is-no-such-command-here. Then tell me how it ended. Answer in English.')
const second = await harness.run('Now run this one instead, exactly as written: there-is-no-such-command-here; echo done. Then tell me how it ended. Answer in English.')
await harness.close()

for (const [label, result] of [['bare', first], ['chained', second]]) {
  for (const event of result.events.filter((item) => item.type === 'tool/result')) {
    const text = event.data.message.content.map((block: { text?: string }) => block.text).join(' ')
    console.log(`${label}: isError ${event.data.message.isError}, last line: ${text.trim().split('\n').at(-1)}`)
  }
}
