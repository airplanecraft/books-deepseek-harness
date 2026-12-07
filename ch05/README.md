# Chapter 5 · Tools: Files, Shell, Web

| File | Listing | What it does | Run |
|---|---|---|---|
| `read-a-file.ts` | 5.1 | Lists a folder, reads the newest file, and prints the tool calls it made | `node ch05/read-a-file.ts` |
| `run-a-command.ts` | 5.2 | Runs a command, starts a slow one in the background, and collects the job | `node ch05/run-a-command.ts` |
| `reads-everything.ts` | 5.3 | Asked for one contract, reads both, and prints every file it opened | `node ch05/reads-everything.ts` |

Two lines of the recording, from `reads-everything.ts`:

```text
read in step 2: <book>/…/contracts/contract-2026-11.md
read in step 2: <book>/…/contracts/contract-2025-11.md
```

All three files run offline with `OFFLINE=1` set, from the recordings in `replay/ch05/`. The exercises of this chapter
are in `solutions/`, one folder up, and `tests/ch05.test.ts` runs them.
