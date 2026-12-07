# Chapter 13 · GitHub Through MCP

| File | Listing | What it does | Run |
|---|---|---|---|
| `issues-server.ts` | 13.1 | A stand-in for a hosted server: the same two tool names, a file instead of a repository | `node ch13/issues-server.ts` (the harness starts it) |
| `issues.ts` | 13.2 | Mounts it, reads what strangers wrote in two issues, and prints that nothing was opened | `node ch13/issues.ts` |
| `create.ts` | 13.3 | Opens one issue through the server, and reads back what it kept | `node ch13/create.ts` |

**The stand-in is not GitHub.** This book has no GitHub token, so it cannot record a run against GitHub's own server.
The mechanics are the ones chapter 12 taught; the tool names have the shape the documentation's example uses.

Four lines of the recording, from `issues.ts`:

```text
calls: mcp__issues__list_issues
the model opened an issue: false
the answer mentions the second issue: true
answer: **#1 — "The pricing page is empty on mobile":** The reporter says the pricing table renders with no rows when the viewport is narrower than 480 pixels
```

All three files run offline with `OFFLINE=1` set, from the recordings in `replay/ch13/`. The exercises of this chapter are in
`solutions/`, one folder up, and `tests/ch13.test.ts` runs them.
