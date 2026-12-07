// Exercise 3 of chapter 1: three requests in one go, one of them a method the worker does not have.
// Book: Chapter 1, section 1.7
// Run: node solutions/ch01_ex3.ts

import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

// region: ex3
const worker = spawn(process.execPath, [join(import.meta.dirname, '..', 'ch01', 'worker.ts')])
const requests = [ // ① two methods the worker knows, around one it does not
  { id: 1, method: 'upper', params: { text: 'first' } },
  { id: 2, method: 'lower', params: { text: 'second' } },
  { id: 3, method: 'upper', params: { text: 'third' } },
]
worker.stdin.end(requests.map((request) => `${JSON.stringify(request)}\n`).join('')) // ② three lines, then the input ends
const answered: number[] = []
for await (const line of createInterface({ input: worker.stdout })) { // ③ one reply per request, in order
  const reply = JSON.parse(line) as { id: number; result?: { text?: string }; error?: { code: number } }
  answered.push(reply.id)
  console.log(`${reply.id} ${reply.error ? 'error' : 'result'}`) // ④ an unknown method answers with an error beside the id
}
console.log(`ids answered: ${answered.join(', ')}`)
// endregion
