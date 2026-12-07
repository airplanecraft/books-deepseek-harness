// Exercise 3 of chapter 9: answer the question with text of your own instead of one of the offered options.
// Book: Chapter 9, section 9.9
// Run: node solutions/ch09_ex3.ts

// region: ex3
import { loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch09', 'ex3')
const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
  onUserQuestion: async (request) => {
    const answers = request.questions.map((question) => ({ // ① a free-text answer: selected stays empty
      id: question.id,
      selected: [],
      custom: 'Handover notes', // ② our own words, not one of the options
    }))
    return { answers }
  },
})

const result = await harness.run('Write a one-page note in this folder about handing over a project. Before you write anything, ask me what title the note should have, offering two titles of your own. Wait for my answer, then write it. Answer in English.')

const question = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'ask_user_question')
const asked = JSON.parse(question.data.arguments)
console.log('the model offered:', asked.questions[0].options.map((option: { label: string }) => option.label).join(' | '))
const outcome = result.events.find((item) => item.type === 'tool/result' && item.data.message.toolCallId === question.data.callId)
console.log('the model got back:', outcome.data.message.content.map((part: { text?: string }) => part.text ?? '').join(''))
const written = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'write')
console.log('then it wrote:', JSON.parse(written.data.arguments).file_path.split('/').pop())
console.log('finishReason:', result.finishReason)
await harness.close()
// endregion
