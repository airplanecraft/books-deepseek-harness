// Exercise 1: ask for a model name the provider does not list, and print what comes back.
// Book: Chapter 3, section 3.8
// Run: node solutions/ch03_ex1.ts
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'
import { loadEnvironment, startOfflineReplay } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: '.dsh-home',
  provider: 'deepseek-official',
  model: 'deepseek-v4-flash', // the one word that differs from Listing 3.1
})

try {
  const result = await harness.run('Which model are you? One sentence, and name the harness that runs you.')
  console.log('finishReason:', result.finishReason)
  console.log('finalResponse:', result.finalResponse)
} finally {
  await harness.close()
}
