// Exercise 2 of chapter 1: the worker of Listing 1.3 with one more method, `count`, which returns the number of words.
// Book: Chapter 1, section 1.7
// Run: node solutions/ch01_ex2_worker.ts (it waits for input; ch01_ex2.ts starts it)

import { createInterface } from 'node:readline'

// region: worker
const lines = createInterface({ input: process.stdin })

for await (const line of lines) {
  let message: { id?: number; method: string; params?: { text?: string } } | null = null
  try { message = JSON.parse(line) } catch { continue }
  if (message?.id === undefined || typeof message.method !== 'string') continue
  const text = message.params?.text ?? ''
  const reply = message.method === 'upper' ? { id: message.id, result: { text: text.toUpperCase() } }
    : message.method === 'count' ? { id: message.id, result: { words: text.split(/\s+/).filter(Boolean).length } } // ① the new method
    : { id: message.id, error: { code: -32601, message: `unknown method: ${message.method}` } }
  process.stdout.write(`${JSON.stringify(reply)}\n`)
}
// endregion
