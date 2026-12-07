# Chapter 9 · What Else It Does

| File | Listing | What it does | Run |
|---|---|---|---|
| `office.ts` | 9.1 | Converts a document: the model loads a skill, three tools appear, an engine on this computer writes the file | `node ch09/office.ts` |
| `ask.ts` | 9.2 | Answers the model's question from this program, and the answer decides the file it writes | `node ch09/ask.ts` |
| `ask-nobody.ts` | 9.3 | The same question with nobody to answer it: the tool fails and the model asks in text | `node ch09/ask-nobody.ts` |
| `present.ts` | 9.4 | Declares a finished file as a deliverable, and reads the event that names it | `node ch09/present.ts` |
| `read-an-image.ts` | 9.5 | Lets the model look at a PNG and say what it shows | `node ch09/read-an-image.ts` |

Two files are read by the examples and are not listings: `brief.docx` (a one-page client brief) and `flowchart.png`
(the agent loop of chapter 3, as a picture).

Four lines of the recording, from `office.ts`:

```text
request 1 offers 32 tools; document tools: none
request 2 offers 35 tools; document tools: document_convert, document_recalculate, document_render
the converted file is inside the workspace: false
the engine wrote it: true
```

All five files run offline with `OFFLINE=1` set, from the recordings in `replay/ch09/`. `office.ts` converts for real
in both modes, because the engine is on this computer. The exercises of this chapter are in `solutions/`, one folder up,
and `tests/ch09.test.ts` runs them.
