# Chapter 2 · Getting Started: Install It and See It Work

| File | Listing | What it does | Run |
|---|---|---|---|
| `hello.ts` | 2.1 | Starts the launcher's `headless` profile once and prints what it answers | `node ch02/hello.ts` |
| `home.ts` | 2.2 | Prints the folders and files the first run left in the harness home | `node ch02/home.ts` (after `hello.ts`) |
| `profiles.ts` | 2.3 | Prints the rows two profiles share and the rows only one of them has | `node ch02/profiles.ts` |
| `../common.ts` | 2.4, 2.5, 2.6 | The shared file of the repository: the key and the offline switch, a harness started the same way, and a folder to work in | imported by most examples |
| `quiet.ts` | 2.7 | Turns the session-log upload off with a patch and runs once more | `node ch02/quiet.ts` |

The four programs run offline with `OFFLINE=1` set, from the recordings in `replay/ch02/`. `common.ts` and `offline.ts`
are explained in the book and used by every later chapter; they are not recorded.

Two lines of the recording, from `hello.ts`:

```text
exit code: 0
answer: PROBE_OK
```

The exercises of this chapter are in `solutions/`, one folder up, and `tests/ch02.test.ts` runs them.
