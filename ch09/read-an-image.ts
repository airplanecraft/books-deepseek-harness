// Let the model look at a picture: one call, and the image travels with the next request.
// Book: Chapter 9, section 9.6
// Run: node ch09/read-an-image.ts

// region: read-an-image
import { copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch09', 'image')
copyFileSync(join(CODE_DIR, 'ch09', 'flowchart.png'), join(folder, 'flowchart.png')) // ① a picture of the client's

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Look at flowchart.png in this folder and tell me in one sentence what it shows. Answer in English.')
await harness.close()

const call = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'read_image') // ② one call
const outcome = result.events.find((item) => item.type === 'tool/result' && item.data.message.toolCallId === call.data.callId)
const text = outcome.data.message.content.map((part: { text?: string }) => part.text ?? '').join('') // ③ the answer is marked up
console.log('the model asked for:', JSON.parse(call.data.arguments).file_path.split('/').pop())
console.log('what came back:', text.slice(text.indexOf('<content>') + 9, text.indexOf('</content>')).trim())
console.log('answer:', result.finalResponse)
console.log('finishReason:', result.finishReason)
// endregion
