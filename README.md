# DeepSeek Harness, Step by Step

The code of the book *DeepSeek Harness, Step by Step*, edition 2026-12. Every listing in the book is a named region of a file in this repository.

Repository: https://github.com/airplanecraft/books-deepseek-harness.git

## What you need

- Node 24.22.3 or newer within Node 24, or Node 26.13.1 or newer. The package's engines range leaves out Node 25. `node -v` prints the version you have.
- pnpm 10.
- A DeepSeek key for the live runs. Put it in a `.env` file next to this `README.md`, in the variable `DEEPSEEK_API_KEY`. The file is not part of the repository.

## Three steps

```text
pnpm install
node ch03/run.ts
OFFLINE=1 node ch03/run.ts
```

The first command installs the two packages of the book at the versions they were recorded with. The second runs the example of chapter 3 live and spends a little money. The third replays the recording of that run and needs no key.

## Chapters

| Chapter | Folder | What it shows |
|---|---|---|
| 1 | `ch01/` | Two processes passing one JSON message per line, and the rows of a profile; the product, its parts, and its peers. |
| 2 | `ch02/` | Install, the first run from the command line, the home it makes, the rows of two profiles, and a patch that turns the session log off. |
| 3 | `ch03/` | Start a harness from the TypeScript SDK and read what one run returns. |
| 4 | `ch04/` | Keep a conversation and continue it after a restart. |
| 5 | `ch05/` | Read files, run commands, search the web, work in the background. |
| 6 | `ch06/` | Three layers of sandbox, approvals, and what happens with no channel. |
| 7 | `ch07/` | The event stream of the SDK, and a failure that is an event like any other. |
| 8 | `ch08/` | When it stops, what happens when the window fills, and what a run costs. |
| 9 | `ch09/` | Documents, questions to you, results on a plate, and images. |
| 10 | `ch10/` | Subagents, teams, goals, and plans. |
| 11 | `ch11/` | Reusable skills, and work on a schedule. |
| 12 | `ch12/` | Any MCP server, and where authorization lives. |
| 13 | `ch13/` | GitHub through MCP. |
| 14 | `ch14/` | A bot in Feishu or QQ over one long connection. |
| 15 | `ch15/` | The assistant of the whole book, with its smoke test and its limits. |

## Versions

| Package | Version |
|---|---|
| `@deepseek-ai/dsh` | 0.2.3-alpha.3 |
| `@deepseek-ai/dsh-sdk-client` | 0.2.3-alpha.3 |

Recorded on Node 24.23.0 with the model `deepseek-flash`. The tag `v2026.12` of this repository matches the edition.

## Corrections

If an example does not run for you, compare your versions with the table above first. Most differences come from a newer package.

## Licence

MIT. The harness itself is MIT too; `libreoffice-kit`, which one of its packages can install, is MPL-2.0.
