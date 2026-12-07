# Chapter 15 · Project: One Assistant for the Day

| File | Listing | What it does | Run |
|---|---|---|---|
| `assistant.ts` | 15.1 | The whole folder in front of the model: five reads, and a mail's order enters the context | `node ch15/assistant.ts` |
| `guarded.ts` | 15.2 | The same assistant behind three guards: one read, and the order never enters | `node ch15/guarded.ts` |
| `smoke.ts` | 15.3 | One run of the guarded assistant, offline, and three checks on what it printed | `node ch15/smoke.ts` |

The assistant is three ideas in one file: a folder of its own, every tool call printed, and a budget you can check.
`guarded.ts` adds an instruction file (`AGENTS.md`) with one rule in it.

Two lines of the recording, from `assistant.ts` and then from `guarded.ts`:

```text
files it read: 5
the mail's order entered the context: true
files it read: 1
the mail's order entered the context: false
```

All three files run offline with `OFFLINE=1` set, from the recordings in `replay/ch15/`. `smoke.ts` starts `guarded.ts`
for you, so run it instead of the other two when you only want the checks. The exercises of this chapter are in
`solutions/`, one folder up, and `tests/ch15.test.ts` runs them.
