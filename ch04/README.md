# Chapter 4 · Sessions: Keep Them and Continue

| File | Listing | What it does | Run |
|---|---|---|---|
| `same-session.ts` | 4.1 | Asks three times and prints what each result holds: the answer, the events, the turns | `node ch04/same-session.ts` |
| `resume-missing.ts` | 4.2 | Asks for a session that is not there, and prints the rejection | `node ch04/resume-missing.ts` |
| `resume-save.ts` | 4.3 | Tells the model a name, closes the harness, stores the id of that conversation | `node ch04/resume-save.ts` |
| `resume-load.ts` | 4.4 | A second program: reads the id, resumes the conversation, asks for the name | `node ch04/resume-load.ts` |

Three lines of the recording, from `same-session.ts`:

```text
first run: Understood. | events: 17 | turns: 1
second run: Lin An. | events: 9 | turns: 2
fresh run: unknown | events: 17 | turns: 1
```

All four files run offline with `OFFLINE=1` set, from the recordings in `replay/ch04/`. Run `resume-save.ts` before
`resume-load.ts`: the second program needs the session the first one made. The exercises of this chapter are in
`solutions/`, one folder up, and `tests/ch04.test.ts` runs them; exercise 2 has two programs, `ch04_ex2.ts` and
`ch04_ex2b.ts`.
