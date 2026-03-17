# AgentBoard

A Linear-style kanban board where AI agents autonomously move tasks — built as a hands-on demo for the Claude Code workshop.

## Prerequisites

- **Node 18+** and **npm 9+**

Check with: `node --version && npm --version`

## Quick start

```bash
git clone <repo-url>
cd agentboard
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## What you'll see

- A dark kanban board with 5 columns and 14 cards
- 3 AI agents (`web-agent`, `writer-agent`, `dev-agent`) automatically moving cards every 9–15 seconds
- A live activity feed at the bottom showing what each agent just did
- A **Bug Reports** column with 4 cards describing known bugs to fix

## Workshop

See [WORKSHOP.md](./WORKSHOP.md) for hands-on challenges.

If anything goes wrong, click **Reset Board** in the top-right corner to restore the original state.
