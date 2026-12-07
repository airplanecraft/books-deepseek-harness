# Chapter 12 · Connecting MCP

| File | Listing | What it does | Run |
|---|---|---|---|
| `mcp.ts` | 12.1 | Mounts one server with a patch, then prints the names its tools arrived with | `node ch12/mcp.ts` |
| `notes-server.ts` | 12.2 | A complete MCP server with two tools, speaking lines of JSON over stdio | `node ch12/notes-server.ts` (the harness starts it) |
| `two-servers.ts` | 12.3 | Mounts the same server twice under two names, with a folder of its own for each | `node ch12/two-servers.ts` |
| `on-demand.ts` | 12.4 | Keeps the server's tools out of the request until the model loads them | `node ch12/on-demand.ts` |

Three lines of the recording, from `mcp.ts`:

```text
tools from the server: mcp__notes__list_notes, mcp__notes__read_note
calls: mcp__notes__list_notes, mcp__notes__read_note
answer: The note is `kickoff.md`, and it says: **"Kickoff is on Tuesday."**
```

All four files run offline with `OFFLINE=1` set, from the recordings in `replay/ch12/`. The server runs for real in both
modes, because it is a program on this computer: it is the model's answers that come from the recording. The exercises of
this chapter are in `solutions/`, one folder up, and `tests/ch12.test.ts` runs them. Give a run a harness home of its own
if you run more than one: a mounted server writes into the home that started it.
