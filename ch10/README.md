# Chapter 10 · Subagents, Teams, and Planning

| File | Listing | What it does | Run |
|---|---|---|---|
| `delegate.ts` | 10.1 | Hands one task to a second agent and waits for its answer | `node ch10/delegate.ts` |
| `isolation.ts` | 10.2 | Shows that a child has a conversation of its own, and that only the task goes in | `node ch10/isolation.ts` |
| `parallel.ts` | 10.3 | Runs two children at the same time inside one call | `node ch10/parallel.ts` |
| `notice.ts` | 10.4 | The other face of a subagent: the call returns a name, the answer arrives in a notice | `node ch10/notice.ts` |
| `team-board.ts` | 10.5 | Writes three tasks with an order onto the board the whole tree shares | `node ch10/team-board.ts` |
| `plan.ts` | 10.6 | Records a todo list before the work and again after it | `node ch10/plan.ts` |

One file is not a listing: `team-mode.yml` is the patch layer that turns the team board on, and `team-board.ts` names it
in its launch spec.

Four lines of the recording, from `isolation.ts`:

```text
sessions in the notifications: 2
the root starts with: Remember this code word: marble. Use the workflow tool to run one subage
a child starts with: Agent lead sent a message:  In the current working directory, create a f
the word marble appears in the child: false
```

Five of the six files run offline with `OFFLINE=1` set, from the recordings in `replay/ch10/`. **`notice.ts` does not**:
a subagent started with the `subagent` tool works in parallel with its parent, and a recording holds no order for
parallel work, so its last lines differ offline. The exercises of this chapter are in `solutions/`, one folder up, and
`tests/ch10.test.ts` runs everything except `notice.ts`.
