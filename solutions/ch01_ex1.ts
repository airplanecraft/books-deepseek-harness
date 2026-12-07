// Exercise 1 of chapter 1: the worker of this chapter, with a sentence of your own and an id of your own.
// Book: Chapter 1, section 1.7
// Run: node solutions/ch01_ex1.ts

import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

// region: ex1
const worker = spawn(process.execPath, [join(import.meta.dirname, '..', 'ch01', 'worker.ts')])
const request = { id: 7, method: 'upper', params: { text: 'a sentence of my own' } } // ① your sentence, your id
worker.stdin.end(`${JSON.stringify(request)}\n`)
const reply = await new Promise<string>((resolve) => createInterface({ input: worker.stdout }).once('line', resolve))
console.log(`sent:  ${JSON.stringify(request)}`)
console.log(`got:   ${reply}`)
// endregion
