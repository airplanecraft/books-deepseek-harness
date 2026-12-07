// Start a second process and pass it one JSON message per line: the shape in which a program talks to a runtime.
// Book: Chapter 1, section 1.3
// Run: node ch01/json-lines.ts

// region: lines
import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

const worker = spawn(process.execPath, [join(import.meta.dirname, 'worker.ts')]) // ① the second process
const request = { id: 1, method: 'upper', params: { text: 'hello from the parent' } }
worker.stdin.end(`${JSON.stringify(request)}\n`) // ② one message, one line, then the input ends
const reply = await new Promise<string>((resolve) => createInterface({ input: worker.stdout }).once('line', resolve)) // ③ the next line is the answer
const exitCode = await new Promise<number | null>((resolve) => worker.once('close', resolve)) // ④ a started process is waited for
console.log(`sent:  ${JSON.stringify(request)}`)
console.log(`got:   ${reply}`)
console.log(`worker exited: ${exitCode}`)
// endregion
