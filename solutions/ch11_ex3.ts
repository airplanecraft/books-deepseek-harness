// Exercise 3 of chapter 11: two tasks with two rules, and what each rule says.
// Book: Chapter 11, section 11.8
// Run: node solutions/ch11_ex3.ts

// region: ex3
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch11', 'ex3')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Create two scheduled tasks, both delivered to this conversation. Name the first morning-note and make it run every day at nine in the morning in Asia/Shanghai, with the instruction: write one line about today into today.txt. Name the second weekly-note and make it run every Monday at nine in the morning in Asia/Shanghai, with the instruction: write one line about the week into week.txt. Then tell me the two task titles. Answer in English.')
await harness.close()

const created = result.events.filter((item) => item.type === 'tool/call' && item.data.name === 'schedule_create') // ① two calls
console.log('tasks created:', created.length)
for (const call of created) { // ② what each rule says
  const arguments_ = JSON.parse(call.data.arguments)
  console.log(`${arguments_.title}: ${arguments_.rrule.split('\n')[1]}`)
}
// endregion
