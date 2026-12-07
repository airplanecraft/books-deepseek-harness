// Give the runtime someone to ask: the same write outside the workspace, now with an approval channel.
// Book: Chapter 6, section 6.5
// Run: node ch06/approve.ts

// region: approve
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch06', 'approve') // ① inside the repository, where the boundary holds
const parent = join(folder, '..', 'approve-target')
mkdirSync(parent, { recursive: true })
rmSync(join(parent, 'approved.txt'), { force: true }) // and no file from an earlier run

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
  approvalRequests: true, // ② the runtime may ask this program instead of failing
})
harness.client.start() // ③ the channel has to be open before the first run
harness.client.onRequest(async (method, params) => { // ④ every request lands here
  console.log('asked:', method, JSON.stringify(params).slice(0, 120))
  return { outcome: 'allowed-once' as const } // ⑤ our answer: yes, this once
})

try {
  const result = await harness.run('Create a file named approved.txt in the folder named approve-target next to this one, with the word hello in it. Then say done. Answer in English.')
  console.log('file exists:', existsSync(join(parent, 'approved.txt')))
  console.log('answer:', result.finalResponse.split('\n')[0])
} finally {
  await harness.close()
}

// endregion
