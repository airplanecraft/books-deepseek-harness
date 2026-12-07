// The second process of this chapter: reads one JSON message per line, answers the method `upper`, and exits when the input ends.
// Book: Chapter 1, section 1.3
// Run: node ch01/worker.ts (started by ch01/json-lines.ts)

// region: worker
import { createInterface } from 'node:readline'

const lines = createInterface({ input: process.stdin })

for await (const line of lines) {
  let message: { id?: number; method: string; params?: { text?: string } } | null = null // ① a request has an id and a method
  try { message = JSON.parse(line) } catch { continue } // ② a line that is not JSON is skipped, as the real transport does
  if (message?.id === undefined || typeof message.method !== 'string') continue // ③ anything that is not a request gets no reply
  const text = (message.params?.text ?? '').toUpperCase()
  const reply = message.method === 'upper' // ④ the method decides what happens
    ? { id: message.id, result: { text } }
    : { id: message.id, error: { code: -32601, message: `unknown method: ${message.method}` } } // ⑤ an error sits beside the id
  process.stdout.write(`${JSON.stringify(reply)}\n`) // ⑥ one reply, on one line
}
// endregion
