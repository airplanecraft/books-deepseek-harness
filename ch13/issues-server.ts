// A stand-in for a hosted MCP server: the same two tool names, a file instead of a repository.
// Book: Chapter 13, section 13.2
// Run: node ch13/issues-server.ts (the harness starts it; you rarely run it by hand)

// region: server
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

type Issue = { number: number; title: string; body: string; open: boolean }
const file = join(process.cwd(), 'issues.json')
const read = (): Issue[] => JSON.parse(readFileSync(file, 'utf8')) as Issue[]
const tools = [ // ① two tools, shaped the way a hosted server would shape them
  { name: 'list_issues', description: 'List the open issues of the repository.', inputSchema: { type: 'object', properties: {} } },
  { name: 'create_issue', description: 'Open one issue with a title and a body.', inputSchema: { type: 'object', properties: { title: { type: 'string' }, body: { type: 'string' } }, required: ['title', 'body'] } },
]
const run = (name: string, arguments_: { title?: string; body?: string }): string => {
  const issues = read()
  if (name === 'list_issues') return issues.filter((issue) => issue.open).map((issue) => `#${issue.number} ${issue.title}\n${issue.body}`).join('\n\n')
  const created = { number: issues.length + 1, title: arguments_.title ?? '', body: arguments_.body ?? '', open: true } // ② a write
  writeFileSync(file, JSON.stringify([...issues, created], null, 1))
  return `created #${created.number}`
}
type Message = { id?: number | string; method?: string; params?: { name?: string; arguments?: { title?: string; body?: string } } }
const send = (message: unknown) => process.stdout.write(`${JSON.stringify(message)}\n`) // ③ one line each way

createInterface({ input: process.stdin }).on('line', (line) => {
  const message = JSON.parse(line) as Message
  if (message.method === 'initialize') {
    send({ jsonrpc: '2.0', id: message.id, result: { protocolVersion: '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'issues', version: '1.0.0' } } })
  } else if (message.method === 'tools/list') {
    send({ jsonrpc: '2.0', id: message.id, result: { tools } })
  } else if (message.method === 'tools/call') {
    send({ jsonrpc: '2.0', id: message.id, result: { content: [{ type: 'text', text: run(message.params?.name ?? '', message.params?.arguments ?? {}) }] } })
  } else if (message.id !== undefined) {
    send({ jsonrpc: '2.0', id: message.id, error: { code: -32601, message: 'Method not found' } }) // ④ never silent
  }
})
// endregion
