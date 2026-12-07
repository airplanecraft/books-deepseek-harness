// Exercise 1 of chapter 11: another skill, with other instructions, and the same question.
// Book: Chapter 11, section 11.8
// Run: node solutions/ch11_ex1.ts

// region: ex1
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = join(process.env.BOOK_DSH_HOME ?? '.dsh-home', 'skills', 'two-lines') // ① a second skill
mkdirSync(folder, { recursive: true })
writeFileSync(join(folder, 'SKILL.md'), `---
name: two-lines
description: Answer in two lines. Load this when the user asks for a brief or a summary.
---

# Two lines

Answer with exactly two lines, in this order: RISK, NEXT STEP. Write nothing else.
`)

const harness = startHarness({ processCwd: workspace('ch11', 'ex1') })
const result = await harness.run('Use the two-lines skill for a pricing page. Answer in English.')
await harness.close()

console.log('the model called:', result.events.filter((item) => item.type === 'tool/call').map((item) => item.data.name).join(', '))
console.log('the answer:', String(result.finalResponse).split('\n').join(' / '))
// endregion
