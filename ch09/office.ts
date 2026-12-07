// Convert a document without opening Word: the model loads a skill, three tools appear, and an engine on this computer does the work.
// Book: Chapter 9, section 9.2
// Run: node ch09/office.ts

// region: office
import { copyFileSync, existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch09', 'office')
copyFileSync(join(CODE_DIR, 'ch09', 'brief.docx'), join(folder, 'brief.docx')) // ① the client's document
rmSync(join(folder, 'brief.pdf'), { force: true }) // ② and no PDF from an earlier run

const harness = startHarness({ processCwd: folder })
const result = await harness.run('Convert brief.docx in this folder to PDF, keep the original, and tell me in one sentence what you did. Answer in English.')

const headers = result.events.filter((item) => item.type === 'request/header') // ③ written when the loop starts, and again when the tools change
headers.forEach((event, index) => {
  const names = event.data.header.tools.map((tool: { name: string }) => tool.name)
  const documents = names.filter((name: string) => name.startsWith('document_'))
  console.log(`request ${index + 1} offers ${names.length} tools; document tools: ${documents.join(', ') || 'none'}`)
})

const calls = result.events.filter((item) => item.type === 'tool/call')
console.log('calls:', calls.map((event) => event.data.name).join(', '))

const conversion = calls.find((event) => event.data.name === 'document_convert') // ④ the call, then its result
const outcome = result.events.find((item) => item.type === 'tool/result' && item.data.message.toolCallId === conversion.data.callId)
const text = outcome.data.message.content.map((part: { text?: string }) => part.text ?? '').join(' ')
const firstLine = text.split('\n')[0] // ⑤ two lines: the first names the file, the second says to copy it now
const destination = firstLine.slice(firstLine.lastIndexOf(': ') + 2).trim()
console.log('the converted file is inside the workspace:', destination.startsWith(folder)) // ⑥ it is not
console.log('the converted file is in the office store:', destination.includes('office-kit')) // ⑦ it sits under the harness home
console.log('the engine wrote it:', existsSync(destination)) // ⑧ read it before the harness closes
console.log('answer:', result.finalResponse.split('\n')[0])
console.log('finishReason:', result.finishReason)

await harness.close() // ⑨ last, because the office store deletes its files when the session ends
// endregion
