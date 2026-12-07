// Exercise 3 of chapter 10: two tasks with one dependency, and the readiness flag the board reports.
// Book: Chapter 10, section 10.8
// Run: node solutions/ch10_ex3.ts

// region: ex3
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch10', 'ex3')
const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [join(CODE_DIR, 'ch10', 'team-mode.yml')],
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Create two tasks on the shared task board for tidying this folder: list the files, then summarize them. Make the second blocked by the first. Then list the board. Answer in English.')
await harness.close()

const listed = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'team_task_list') // ① the list
const outcome = result.events.find((item) => item.type === 'tool/result' && item.data.message.toolCallId === listed.data.callId)
const board = JSON.parse(outcome.data.message.content.map((part: { text?: string }) => part.text ?? '').join('')) // ② JSON as text
for (const task of board.tasks) { // ③ readiness is the board's own word
  console.log(`${task.id} ready: ${task.ready}, blocked by ${task.blockedBy.join(', ') || 'nothing'}`)
}
// endregion
