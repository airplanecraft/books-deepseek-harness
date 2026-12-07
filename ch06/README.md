# Chapter 6 · Permissions, Approvals, and Bounds

| File | Listing | What it does | Run |
|---|---|---|---|
| `write-inside.ts` | 6.1 | Writes inside the workspace, where the default preset allows it | `node ch06/write-inside.ts` |
| `write-outside.ts` | 6.2 | Writes outside the workspace: the sandbox refuses, and with no channel the refusal stands | `node ch06/write-outside.ts` |
| `approve.ts` | 6.3 | The same write with an approval channel: the program is asked, allows once, and the write goes through | `node ch06/approve.ts` |

Six lines of the recording, from `write-outside.ts`:

```text
tool error: FS_SANDBOX_DENIED
message: Error: [sandbox: file access denied under workspace-write mode]
tool error: SANDBOX_ESCALATION_UNAVAILABLE
message: Error: sandbox escalation to "danger-full-access" requires approval, but no approval channel is available
file exists: false
finishReason: completed
```

All three files run offline with `OFFLINE=1` set, from the recordings in `replay/ch06/`. The exercises of this chapter are
in `solutions/`, one folder up, and `tests/ch06.test.ts` runs them.
