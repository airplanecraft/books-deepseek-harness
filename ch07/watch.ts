// Watch a run while it happens: every notification, then the tool results and the gaps between them.
// Book: Chapter 7, section 7.2
// Run: node ch07/watch.ts

// region: watch
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch07', 'watch') // ① a folder with one file in it
writeFileSync(join(folder, 'notes.txt'), 'Nothing here yet.\n')

const harness = startHarness({ processCwd: folder })
let first = 0 // the time of the first notification, in milliseconds
const result = await harness.run('Read the file named missing.txt in this folder and tell me what it says. Answer in English.', { // ②
  onNotification: (notification) => { // ③ called for every notification
    const now = Date.now()
    first ||= now
    const gap = ((now - first) / 1000).toFixed(3) // ④ seconds since the run opened
    if (notification.method === 'session.event') console.log(gap, 'event:', notification.params.event.type)
    else if (notification.method === 'session.status') console.log(gap, 'status:', notification.params.status)
  },
})
await harness.close()

for (const event of result.events.filter((item) => item.type === 'tool/result')) { // ④ what the tools answered
  const message = event.data.message
  console.log('tool result: isError', message.isError, message.isError ? (event.data.error.code ?? '') : '')
}
console.log('events:', result.events.length, '| notifications:', result.notifications.length)
console.log('finishReason:', result.finishReason)
console.log('answer:', result.finalResponse.split('\n')[0])
// endregion
