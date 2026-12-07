// Exercise 2 of chapter 1: ask the extended worker for the words of a sentence.
// Book: Chapter 1, section 1.7
// Run: node solutions/ch01_ex2.ts

import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

// region: ex2
const worker = spawn(process.execPath, [join(import.meta.dirname, 'ch01_ex2_worker.ts')]) // ① the worker with one more method
const request = { id: 1, method: 'count', params: { text: 'one two three four five' } } // ② a method the first worker did not have
worker.stdin.end(`${JSON.stringify(request)}\n`)
const reply = await new Promise<string>((resolve) => createInterface({ input: worker.stdout }).once('line', resolve))
console.log(`sent:  ${JSON.stringify(request)}`)
console.log(`got:   ${reply}`)
// endregion
