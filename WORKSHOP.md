# AgentBoard Workshop Challenges

Welcome! This project has intentional bugs hidden in the code. Your job is to find and fix them using Claude Code — without needing to know React or JavaScript.

## How to use Claude Code

Open your terminal in this project folder and run:

```
claude
```

Then just describe what you see and what you want. For example:

> "When I drag a card to a different column, it just snaps back. Can you find and fix that?"

Claude will read the code, find the bug, and fix it. You don't need to understand the code yourself.

---

## Phase 1 — Fix the bugs

Look at the **Bug Reports** column on the board. It has 4 cards, one per bug. For each one:

1. Try to reproduce the bug in the browser
2. Describe what you see to Claude in plain English
3. Ask Claude to fix it
4. Verify the fix works in the browser

**Tips:**
- Be specific about what you observe ("the number in the column header is always 2, even after moving cards")
- You can ask Claude to explain what it changed
- If something goes wrong, say "undo that" or use the **Reset Board** button in the top-right corner

---

## Phase 2 — Add new features

Once bugs are fixed, try these:

### Challenge 1 — Add a "Blocked" column *(Easy)*
Ask Claude to add a new "Blocked" column between "In Progress" and "Review", with a red or amber accent color.

### Challenge 2 — Customize agent avatars *(Easy)*
Ask Claude to give each agent a different emoji and color of your choice.

### Challenge 3 — Clear Done button *(Medium)*
Ask Claude to add a "Clear Done" button to the header that removes all cards from the "Done" column.

---

## Phase 3 — Stretch goals *(Instructor-led)*

### Challenge 4 — Real Claude API agent
Replace one of the simulated agents with a real LLM call that decides which card to move next.

### Challenge 5 — Sprint summary skill
Build a custom `/sprint-summary` slash command that generates a written summary of everything in the "Done" column.

---

## Useful Claude Code prompts to try

- `"Explain how the agent simulator works"` — see Claude read and explain code
- `"What does the useBoard hook do?"` — understand state management in plain English
- `/plan` — see Claude's plan before it makes any changes (Plan Mode)
- `"What files would you need to change to add a new column?"` — explore the codebase
