# Chapter 14 · Instant Messaging: Feishu and QQ

| File | Listing | What it does | Run |
|---|---|---|---|
| `tools.ts` | 14.1 | Counts the tools the profile offers, and the ones that speak to a chat | `node ch14/tools.ts` |
| `patch.ts` | 14.2 | Passes a patch naming a chat row, and shows the tool list unchanged | `node ch14/patch.ts` |

**This chapter runs nothing that talks to a chat.** The adapter is not in the profile this book runs, and mounting it takes a
bundle this book does not install, plus credentials for a real Feishu or QQ bot. Both listings record the starting point:
no chat tool is offered, and a patch line cannot add one. The rest of the chapter is documentation, marked as that.

Three lines of the recording, from `tools.ts`:

```text
tools in the profile: 32
tools that speak to a chat: 0
finishReason: completed
```

Both files run offline with `OFFLINE=1` set, from the recordings in `replay/ch14/`. The exercises of this chapter are in
`solutions/`, one folder up, and `tests/ch14.test.ts` runs them.
