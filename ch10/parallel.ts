// Two tasks, two children, one script: they run at the same time and the step waits for both.
// Book: Chapter 10, section 10.3
// Run: node ch10/parallel.ts

// region: parallel
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch10', 'parallel')
const harness = startHarness({ processCwd: folder })
const result = await harness.run('Use the workflow tool with its parallel hook to run two subagents at the same time: one writes watch.txt with one sentence about the weather, the other writes count.txt with the numbers 1 to 5. Return what each child wrote. Then tell me the two file names on one line. Answer in English.')
await harness.close()

const call = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'workflow') // ① one call
const script = JSON.parse(call.data.arguments).script
console.log('children in the script:', script.split('\n').filter((line: string) => line.includes('agent(')).length) // ② two of them
console.log('the line that runs both:', script.split('\n').find((line: string) => line.includes('parallel('))?.trim().slice(0, 60)) // ③ at the same time

const catalog = result.events.filter((item) => item.type === 'subagent/catalog') // ④ one record per child
console.log('children recorded:', catalog.length)

const sessions = new Set(result.notifications.map((item) => item.params?.sessionId).filter(Boolean)) // ⑤ three conversations
console.log('sessions in the notifications:', sessions.size)
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
