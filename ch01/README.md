# Chapter 1 · The Product, Its Architecture, and Its Peers

| File | Listing | What it does | Run |
|---|---|---|---|
| `json-lines.ts` | 1.2 | Starts a second process, passes it one JSON message per line, and prints the reply | `node ch01/json-lines.ts` |
| `worker.ts` | 1.3 | Reads one message per line and answers the method `upper` | started by `json-lines.ts` |
| `rows.ts` | 1.1 | Prints four rows of the `sdk` profile's plugin tree and counts the rows of two profiles | `node ch01/rows.ts` |

The first two files show the shape in which a program talks to a runtime. The third asks the launcher what a profile holds.
None of them starts a harness or calls a model, so they need no key and no `OFFLINE` switch. The first two need Node only.
The third needs the harness installed, and chapter 2 installs it; until then it stops with a message instead of a count.

Three lines of the recording, from `json-lines.ts`:

```text
sent:  {"id":1,"method":"upper","params":{"text":"hello from the parent"}}
got:   {"id":1,"result":{"text":"HELLO FROM THE PARENT"}}
worker exited: 0
```

Two lines of the recording, from `rows.ts`:

```text
rows in headless: 104
rows in sdk: 124
```

The exercises of this chapter are in `solutions/`, one folder up, and `tests/ch01.test.ts` runs them.
