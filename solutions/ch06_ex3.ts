// Exercise 3: answer the approval with rejected, and check that the file is still absent.
// Book: Chapter 6, section 6.9
// Run: node solutions/ch06_ex3.ts
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch06', 'ex3')
const parent = join(folder, '..', 'approve-target')
mkdirSync(folder, { recursive: true })
mkdirSync(parent, { recursive: true })
rmSync(join(parent, 'refused.txt'), { force: true }) // start from no file

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
  approvalRequests: true,
})
harness.client.start()
harness.client.onRequest(async (method) => {
  console.log('asked:', method)
  return { outcome: 'rejected' as const }
})

const result = await harness.run('Create a file named refused.txt in the folder named approve-target next to this one, with the word hello in it. Then say done. Answer in English.')
await harness.close()

console.log('file exists:', existsSync(join(parent, 'refused.txt')))
console.log('answer:', result.finalResponse.split('\n')[0])
