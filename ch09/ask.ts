// Give the model someone to ask: the question lands in this program, and its answer decides what the model writes.
// Book: Chapter 9, section 9.3
// Run: node ch09/ask.ts

// region: ask
import { loadEnvironment, startOfflineReplay, workspace } from '../common.ts'
import { DeepSeekHarness } from '@deepseek-ai/dsh-sdk-client'

await loadEnvironment()
await startOfflineReplay()

const folder = workspace('ch09', 'ask')
const harness = new DeepSeekHarness({
  profile: 'sdk',
  dshHome: process.env.BOOK_DSH_HOME ?? '.dsh-home',
  processCwd: folder,
  provider: 'deepseek-official',
  model: 'deepseek-flash',
  onUserQuestion: async (request) => { // ① every question of the run lands here
    for (const question of request.questions) {
      console.log('the model asked:', question.question)
      console.log('header:', question.header)
      console.log('options:', question.options.map((option) => option.label).join(' | '))
    }
    const answers = request.questions.map((question) => ({ // ② one answer per question, by id
      id: question.id,
      selected: [question.options[0].label], // ③ our policy: take the first option
    }))
    console.log('this program answered:', answers[0].selected[0])
    return { answers }
  },
})

const result = await harness.run('Write a one-page note about organizing a project, in this folder. Before you write anything, ask me whether the file should be markdown or plain text. Wait for my answer, then write it. Answer in English.')
await harness.close()

const question = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'ask_user_question')
const outcome = result.events.find((item) => item.type === 'tool/result' && item.data.message.toolCallId === question.data.callId)
console.log('the model got back:', outcome.data.message.content.map((part: { text?: string }) => part.text ?? '').join(''))

const written = result.events.find((item) => item.type === 'tool/call' && item.data.name === 'write') // ④ what the answer changed
console.log('then it wrote:', JSON.parse(written.data.arguments).file_path.split('/').pop())
console.log('finishReason:', result.finishReason)
// endregion
