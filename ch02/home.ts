// Print the folders and files the first run left in the harness home, three levels deep.
// Book: Chapter 2, section 2.4
// Run: node ch02/home.ts (after ch02/hello.ts, which makes the home)

// region: home
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const home = process.env.BOOK_DSH_HOME ?? '.dsh-home'
// ① ids and paths are this machine's, so they are not printed
const name = (entry: string): string => {
  if (entry.startsWith('session-')) return 'session-<id>'
  return entry.startsWith('--') ? '<path of the working folder>' : entry
}
const lines = (folder: string, depth: number, shown: Set<string>): string[] =>
  readdirSync(folder).sort().flatMap((entry) => {
    const label = name(entry)
    if (label !== entry && shown.has(label)) return [] // ② one of each
    shown.add(label)
    const path = join(folder, entry)
    const indent = '  '.repeat(depth)
    // ③ three levels deep, and a file is named without being opened
    if (depth === 3 || !statSync(path).isDirectory()) return [indent + label]
    return [`${indent}${label}/`, ...lines(path, depth + 1, shown)]
  })
console.log(lines(home, 0, new Set()).join('\n'))
// endregion
