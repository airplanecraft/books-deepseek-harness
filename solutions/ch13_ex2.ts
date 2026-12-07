// Exercise 2 of chapter 13: two issues opened in one run, and what the server kept.
// Book: Chapter 13, section 13.7
// Run: node solutions/ch13_ex2.ts

// region: ex2
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CODE_DIR, loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch13', 'ex2')
writeFileSync(join(folder, 'issues.json'), '[]')
const patch = join(folder, 'issues.yml')
writeFileSync(patch, `- id: mcp-manager
  config:
    servers:
      issues:
        transport: stdio
        command: '${process.execPath}'
        args: ['${join(CODE_DIR, 'ch13', 'issues-server.ts')}']
`)

const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  patches: [patch],
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
})
const result = await harness.run('Use the issues server twice: open one issue titled "Broken link in the header" and one titled "Slow search", each with a one-line body. Then tell me the two numbers. Answer in English.')
await harness.close()

const writes = result.events.filter((item) => item.type === 'tool/call' && item.data.name === 'mcp__issues__create_issue') // ① two writes
console.log('issues opened:', writes.length)
const issues = JSON.parse(readFileSync(join(folder, 'issues.json'), 'utf8')) as { number: number; title: string }[]
console.log('the file now holds:', issues.map((issue) => issue.title).join(' | '))
// endregion
