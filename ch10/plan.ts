// How it plans: one list, written again as the work moves, with the step in progress marked.
// Book: Chapter 10, section 10.5
// Run: node ch10/plan.ts

// region: plan
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch10', 'plan')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Plan this with a todo list before you do it: write two files, notes.md with two bullet points about a project kickoff, and questions.md with two questions for the client. Then tell me in one sentence what you wrote. Answer in English.')
await harness.close()

const lists = result.events.filter((item) => item.type === 'todo/write') // ① one event per list
console.log('lists written:', lists.length)
for (const todo of lists[0].data.todos) { // ② the plan before the work
  console.log(`first: ${todo.status}  ${todo.content}`)
}
for (const todo of lists.at(-1).data.todos) { // ③ the same list after it
  console.log(`last:  ${todo.status}  ${todo.content}`)
}
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
