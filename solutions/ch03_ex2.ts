// Exercise 2: count what one answer cost in turns, steps and model requests, from the events of the run.
// Book: Chapter 3, section 3.8
// Run: node solutions/ch03_ex2.ts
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
const result = await harness.run('Which model are you? One sentence, and name the harness that runs you.')
await harness.close()

const types = result.events.map((event) => event.type)
const count = (name: string) => types.filter((type) => type === name).length
console.log('turns:', count('turn/start'))
console.log('steps:', count('step/start'))
console.log('model requests:', count('request/header'))
console.log('events:', types.length)
