# Chapter 8 · Stopping, Context, and Cost

| File | Listing | What it does | Run |
|---|---|---|---|
| `truncated.ts` | 8.1 | Caps the answer at thirty tokens, and reads the reason the turn ended with | `node ch08/truncated.ts` |
| `stop-reasons.ts` | 8.2 | Prints the reason of every turn a run closed, and `finishReason` beside it | `node ch08/stop-reasons.ts` |
| `stop-it.ts` | 8.3 | Stops a run by closing the harness when the steps pass a limit | `node ch08/stop-it.ts` |
| `many-steps.ts` | 8.4 | Work that needs three steps, with the steps, the requests and the usage per request | `node ch08/many-steps.ts` |
| `usage.ts` | 8.5 | The usage of a run and the size of its context window | `node ch08/usage.ts` |
| `compact.ts` | 8.6 | Asks for a compaction and prints the three events it writes | `node ch08/compact.ts` |

Three lines of the recording, from `usage.ts`:

```text
usage: {"inputTokens":229,"outputTokens":104,"cacheReadTokens":12672,"cacheWriteTokens":0,"totalTokens":13005}
contextWindow: 1048576
finishReason: completed
```

All six files run offline with `OFFLINE=1` set, from the recordings in `replay/ch08/`. The exercises of this chapter
are in `solutions/`, one folder up, and `tests/ch08.test.ts` runs them.
