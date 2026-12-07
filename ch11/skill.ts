// A skill is a file: write one, then load it two ways, once by the model and once by a slash command.
// Book: Chapter 11, section 11.2
// Run: node ch11/skill.ts

// region: skill
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvironment, startHarness, startOfflineReplay, workspace } from '../common.ts'

await loadEnvironment()
await startOfflineReplay()

const folder = join(process.env.BOOK_DSH_HOME ?? '.dsh-home', 'skills', 'brief-writer') // ① one of the six roots
mkdirSync(folder, { recursive: true })
writeFileSync(join(folder, 'SKILL.md'), `---
name: brief-writer
description: Write a one-page client brief. Load this when the user asks for a brief or a handover note.
---

# Write a brief

Answer with exactly three sections, in this order, each one line: GOAL, SCOPE, OPEN QUESTIONS.
Do not write files. Do not ask questions. Keep every section under twenty words.
`) // ② a name, a description, and the instructions: that is the whole skill

const first = startHarness({ processCwd: workspace('ch11', 'skill') })
const loaded = await first.run('Use the brief-writer skill to write a brief about a pricing page. Answer in English.')
await first.close()

const catalog = loaded.events.find((item) => item.type === 'user/message' && JSON.stringify(item.data).includes('available_skills')) // ③ the list the model sees
const line = JSON.stringify(catalog.data.content).split('\\n').find((text: string) => text.includes('brief-writer'))
console.log('in the catalog:', line?.slice(0, 76))
console.log('the model called:', loaded.events.filter((item) => item.type === 'tool/call').map((item) => item.data.name).join(', '))
console.log('the answer starts:', String(loaded.finalResponse).split('\n')[0])

const second = startHarness({ processCwd: workspace('ch11', 'skill-slash') })
const slashed = await second.run('/brief-writer a booking form') // ④ the other surface: the user types the name
await second.close()
console.log('the slash form called:', slashed.events.filter((item) => item.type === 'tool/call').map((item) => item.data.name).join(', ') || 'nothing')
console.log('and answered:', String(slashed.finalResponse).split('\n')[0])
// endregion
