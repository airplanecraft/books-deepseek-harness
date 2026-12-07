// Stop a run yourself: watch the stream, and close the harness when the steps pass a limit.
// Book: Chapter 8, section 8.3
// Run: node ch08/stop-it.ts

// region: stop-it
import { loadEnvironment, startHarness, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const LIMIT = 1 // ① the most steps this program will pay for
const harness = startHarness()
let steps = 0
try {
  await harness.run('Count from 1 to 60, one number per line, and say done at the end.', {
    onNotification: (notification) => { // ② the stream, while the run is still going
      if (notification.method === 'session.event' && notification.params.event.type === 'step/start') {
        steps += 1
        console.log('step', steps)
        if (steps >= LIMIT) harness.close() // ③ the only lever that stops a running run
      }
    },
  })
  console.log('the call returned') // ④a if the run ended first
} catch (error) {
  console.log('the call rejected:', (error as Error).constructor.name) // ④b what a stopped run looks like
}
setTimeout(() => process.exit(0), 200) // ⑤ the runtime is gone; nothing else will end this program
// endregion
