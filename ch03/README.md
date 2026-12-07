# Chapter 3 · Start a Harness from the TypeScript SDK

| File | Listing | What it does | Run |
|---|---|---|---|
| `run.ts` | 3.1 | Starts a harness, asks one question, and prints the answer | `node ch03/run.ts` |
| `inspect.ts` | 3.2 | Prints the five fields of `RunResult`, then every event type of the run | `node ch03/inspect.ts` |
| `agents-md.ts` | 3.3 | Writes one line into an `AGENTS.md` and shows where that line turns up | `node ch03/agents-md.ts` |

One line of the answer, from the recording of this book:

```text
I'm running as **deepseek-flash** inside **DeepSeek Harness (DSH)**.
```

All three files run offline with `OFFLINE=1` set, from the recordings in `replay/ch03/`. The exercises of this chapter are in `solutions/`, one folder up, and `tests/ch03.test.ts` runs them.
