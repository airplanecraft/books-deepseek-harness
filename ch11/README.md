# Chapter 11 · Skills and Schedules

| File | Listing | What it does | Run |
|---|---|---|---|
| `skill.ts` | 11.1 | Writes a skill of its own, then loads it once by the model and once by a slash command | `node ch11/skill.ts` |
| `schedule.ts` | 11.2 | Creates a scheduled task and reads back its rule, its status and its target | `node ch11/schedule.ts` |
| `pause.ts` | 11.3 | Pauses that task with an edit, and prints what the edit asked for | `node ch11/pause.ts` |

One file is written by the listings and is not a listing itself: `skill.ts` puts a `SKILL.md` into
`<DSH_HOME>/skills/brief-writer/` (`BOOK_DSH_HOME` when it is set, `.dsh-home` otherwise), which is one of the six roots the runtime scans.

Four lines of the recording, from `skill.ts`:

```text
in the catalog: - `brief-writer`: Write a one-page client brief. Load this when the user ask
the model called: skill
the answer starts: GOAL: Make the pricing page convert visitors by clarifying plans, value, and the right choice fast.
the slash form called: nothing
```

All three files run offline with `OFFLINE=1` set, from the recordings in `replay/ch11/`. One line is missing from
`schedule.ts` on purpose: the next occurrence is computed from the clock when the task is created, so it cannot replay.

**A task outlives the run that made it.** `schedule.ts` leaves an active task in the harness home, and a later run in
the same home will hear from it. Pause or delete a task you no longer want, or give the run a home of its own, the way
`tests/ch11.test.ts` does. The exercises of this chapter are in `solutions/`, one folder up, and `tests/ch11.test.ts`
runs them.
