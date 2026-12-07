// A Model Context Protocol server in a few lines: two tools, spoken over the harness's own transport.
// Book: Chapter 12, section 12.2
// Run: node ch12/notes-server.ts (the harness starts it; you rarely run it by hand)

// region: server
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

const folder = process.cwd() // ① the server works in the folder it was started in
const tools = [ // ② what the server offers, with the shape of each argument
  { name: 'list_notes', description: 'List the note files in the folder of this server.', inputSchema: { type: 'object', properties: {} } },
  { name: 'read_note', description: 'Read one note file by name.', inputSchema: { type: 'object', properties: { name: { type: 'string' } }, required: ['name'] } },
]
const run = (name: string, arguments_: { name?: string }): string => {
  if (name === 'list_notes') return readdirSync(folder).filter((file) => file.endsWith('.md')).join('\n') || 'no notes'
  return readFileSync(join(folder, arguments_.name ?? ''), 'utf8') // ③ an unreadable name throws, and the client reports it
}
type Message = { id?: number | string; method?: string; params?: { name?: string; arguments?: { name?: string } } }
const send = (message: unknown) => process.stdout.write(`${JSON.stringify(message)}\n`) // ④ one line each way
const answer = (id: number | string, result: unknown) => send({ jsonrpc: '2.0', id, result })
const refuse = (id: number | string) => send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } })

createInterface({ input: process.stdin }).on('line', (line) => { // ⑤ newline-delimited JSON-RPC
  const message = JSON.parse(line) as Message
  if (message.method === 'initialize') { // ⑥ the handshake, after one probe this server does not know
    answer(message.id!, { protocolVersion: '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'notes', version: '1.0.0' } })
  } else if (message.method === 'tools/list') {
    answer(message.id!, { tools })
  } else if (message.method === 'tools/call') {
    try {
      answer(message.id!, { content: [{ type: 'text', text: run(message.params?.name ?? '', message.params?.arguments ?? {}) }] })
    } catch (error) {
      answer(message.id!, { content: [{ type: 'text', text: String(error) }], isError: true }) // ⑧ a failure is a result, not a crash
    }
  } else if (message.id !== undefined) {
    refuse(message.id) // ⑦ a request must be answered, even with a refusal: silence looks like a hang
  }
})
// endregion
