// Start a harness, ask one question, and print the answer.
// Book: Chapter 3, section 3.2
// Run: node ch03/run.ts

// region: run
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'
import { loadEnvironment, startOfflineReplay } from '../common.ts'

await loadEnvironment() // ① reads the key from .env
await startOfflineReplay() // ② does nothing unless OFFLINE=1 is set

const harness = new DeepSeekHarness({
  profile: 'sdk', // ③ which stack of plugins the runtime starts
  dshHome: '.dsh-home', // ④ its own folder, so your own harness home stays untouched
  provider: 'deepseek-official', // ⑤ the route to the model
  model: 'deepseek-flash', // ⑥ a name the provider knows
})

const result = await harness.run('Which model are you? One sentence, and name the harness that runs you.') // ⑦
console.log(result.finalResponse) // ⑧ the answer, without the other four fields
await harness.close() // ⑨ the runtime is a child process; this reaps it
// endregion
