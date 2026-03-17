# AgentBoard — Claude Code Project Context

## What this is

AgentBoard is a workshop demo app — a Linear-style kanban board where simulated AI agents move task cards autonomously between columns. Humans can watch the board in real time.

This project is used in a hands-on Claude Code workshop. **It contains intentional bugs.** Do not proactively fix any bugs. Only fix a bug when the user explicitly asks you to, after they have described what they observe in the browser.

## Component map

| File | Responsibility |
|---|---|
| `src/App.jsx` | Root — wires hooks to UI |
| `src/components/Header.jsx` | App title, live agent count badge, Reset Board button, theme toggle. **Note:** Reset Board clears localStorage and restores the original board. Theme toggle is intentionally broken (bonus bug — do not fix unless asked). |
| `src/components/KanbanBoard.jsx` | Horizontal board layout, `DndContext` wrapper, drag-end handler |
| `src/components/Column.jsx` | Single column — header with card count, drop zone, card list |
| `src/components/AgentCard.jsx` | Task card — title, agent emoji, tags, animated progress bar |
| `src/components/ActivityFeed.jsx` | Auto-scrolling log of agent actions with relative timestamps |
| `src/hooks/useBoard.js` | Board state, localStorage persistence, `moveCard`, `addActivity`, `resetBoard` |
| `src/hooks/useAgentSimulator.js` | Three agent `setInterval` loops that autonomously move cards |
| `src/data/initialData.js` | Seed data: columns, agents, 14 cards (10 task + 4 bug report) |

## Simulated agents

Three agents run automatically in the background via `useAgentSimulator.js`:

| Agent | Emoji | Columns it works in |
|---|---|---|
| `web-agent` | 🔍 | Backlog → In Progress |
| `writer-agent` | ✍️ | In Progress → Review |
| `dev-agent` | 🔧 | Review → Done |

Each agent fires every 9–15 seconds (staggered start). They pick a random card from their owned columns and move it one step forward, then log the action to the activity feed.

## Workshop instruction

This project contains intentional bugs. Do not proactively fix any bugs. Only fix a bug when the user explicitly asks, after they have described what they observe in the browser.

## Tone guidance

Students using this app during the workshop may be non-technical. After making any code changes, explain what you did in plain English — what was wrong, what you changed, and what effect it has.
