// A board the whole tree shares: three tasks with an order, on a session that has Team mode on.
// Book: Chapter 10, section 10.4
// Run: node ch10/team-board.ts

// region: team-board
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch10', 'board')
const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [join(CODE_DIR, 'ch10', 'team-mode.yml')], // ① the board is off unless a patch turns it on
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Create three tasks on the shared task board for organizing this folder: sort the notes, write an index, check the index. Make the second blocked by the first and the third blocked by the second. Then list the board and tell me the three subjects in one sentence. Answer in English.')
await harness.close()

const tasks = result.events.filter((item) => item.type === 'team/task') // ② one event per task written
console.log('tasks written:', tasks.length)
for (const event of tasks) { // ③ what a task holds
  const task = event.data.task
  console.log(`${task.id} revision ${task.revision}: ${task.subject}, blocked by ${task.blockedBy.join(', ') || 'nothing'}, ${task.status}`)
}
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
