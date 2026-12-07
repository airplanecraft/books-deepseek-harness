// Exercise 1 of chapter 9: another format, and the two records that prove where the file came from.
// Book: Chapter 9, section 9.9
// Run: node solutions/ch09_ex1.ts

// region: ex1
import { copyFileSync, existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch09', 'ex1')
copyFileSync(join(CODE_DIR, 'ch09', 'brief.docx'), join(folder, 'brief.docx'))
rmSync(join(folder, 'brief.odt'), { force: true })

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Convert brief.docx in this folder to ODT, keep the original, and tell me in one sentence what you did. Answer in English.')

const calls = result.events.filter((item) => item.type === 'tool/call')
const conversion = calls.find((event) => event.data.name === 'document_convert')
console.log('format asked:', JSON.parse(conversion.data.arguments).format) // ① the format is an argument of the call

const copy = calls.find((event) => event.data.name === 'bash' && JSON.parse(event.data.arguments).command.includes('cp'))
console.log('the copy command names the office store:', JSON.parse(copy.data.arguments).command.includes('office-kit')) // ② the model moves it

const outcome = result.events.find((item) => item.type === 'tool/result' && item.data.message.toolCallId === conversion.data.callId)
const text = outcome.data.message.content.map((part: { text?: string }) => part.text ?? '').join(' ')
const firstLine = text.split('\n')[0] // ③ the first line names the file, as in Listing 9.1
const destination = firstLine.slice(firstLine.lastIndexOf(': ') + 2).trim()
console.log('the engine wrote it:', existsSync(destination))

await harness.close()
// endregion
