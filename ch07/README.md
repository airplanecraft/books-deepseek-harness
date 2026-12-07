# Chapter 7 · The Event Stream and Debugging

| File | Listing | What it does | Run |
|---|---|---|---|
| `watch.ts` | 7.1 | Prints every notification while a run goes on | `node ch07/watch.ts` |
| `missing-file.ts` | 7.2 | A file that is not there: the failure carries a flag and a code | `node ch07/missing-file.ts` |
| `fail.ts` | 7.3 | A command that does not exist: the failure is only in the text | `node ch07/fail.ts` |

Four lines of the recording, from `fail.ts`:

```text
isError: false
error: undefined
text: [stderr]
bash: there-is-no-such-command-here: command not found
[exit code: 127]
```

All three files run offline with `OFFLINE=1` set, from the recordings in `replay/ch07/`. The exercises of this chapter are
in `solutions/`, one folder up, and `tests/ch07.test.ts` runs them.
