// Exercise 3: the same program as Listing 3.1, with close() in a finally block, so the program always exits.
// Book: Chapter 3, section 3.8
// Run: node solutions/ch03_ex3.ts
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'
import { loadEnvironment, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: '.dsh-home',
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})

try {
  const result = await harness.run('Which model are you? One sentence, and name the harness that runs you.')
  console.log(result.finalResponse)
} finally {
  // Without this line the program prints the answer and then stays alive: the runtime is a child process,
  // and nothing else reaps it.
  await harness.close()
}
