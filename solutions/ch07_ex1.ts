// Exercise 1: count the notifications of a run, and the events among them.
// Book: Chapter 7, section 7.8
// Run: node solutions/ch07_ex1.ts
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch07', 'watch')
writeFileSync(join(folder, 'notes.txt'), 'Nothing here yet.\n')

const harness = startHarness({ processCwd: folder })
let notifications = 0
let statuses = 0
const result = await harness.run('Read the file named missing.txt in this folder and tell me what it says. Answer in English.', {
  onNotification: (notification) => {
    notifications += 1
    if (notification.method === 'session.status') statuses += 1
  },
})
await harness.close()

console.log('notifications:', notifications)
console.log('status messages:', statuses)
console.log('events:', result.events.length)
