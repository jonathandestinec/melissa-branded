# How we work together

Three people write code (site build, automation, design) over three days. These steps stop us overwriting each other's work.

## 1. Pick up your task

**Start with [TASKS.md](TASKS.md):** your tasks, branch names, steps and a ready-to-paste prompt for your coding agent. Agents must follow [AGENTS.md](AGENTS.md).

Read [PHASES.md](PHASES.md): check the current phase and the latest handoff log entry. Then find your workstream's issue on GitHub (they're grouped by phase milestone), assign yourself, and read the README in your feature folder.

**When you stop working**, add a handoff log entry to PHASES.md (done, in progress, next, blockers) and push it. That's how the next person picks up.

## 2. Make your branch

Always start from the latest `main`:

```bash
git checkout main
git pull
git checkout -b feature/your-workstream     # e.g. feature/ai-advisor
```

Branch names: `feature/...` for site work, `automation/...` for the Telegram alert, `design/...` for visual changes, `fix/...` for bugs.

## 3. Work, and save often

Commit small, and **push at least every hour**. If your internet drops, your work is still on GitHub.

```bash
git add .
git commit -m "Add budget note under the enquiry form"
git push -u origin feature/your-workstream
```

Commit messages: start with a verb, say what changed ("Add...", "Fix...", "Style...").

## 4. Stay up to date with main

When someone else's work merges, bring it into your branch:

```bash
git checkout main
git pull
git checkout feature/your-workstream
git merge main
```

If Git reports a conflict in a file you don't own, stop and ask in the group chat.

## 5. Open a pull request

1. Run `npm run check`. It must pass.
2. Look at your work at phone width (browser dev tools, 375px) and on desktop.
3. Push, then open a pull request on GitHub into `main`. Fill in the template and add a phone screenshot.
4. Destine reviews. Fix what's asked, push again; the PR updates by itself.
5. Destine merges. Then delete your branch and start the next task from a fresh `main`.

**Nobody pushes straight to `main`.** CI (lint, types, tests, build) must be green before a merge.

## Rules

- Only edit files in your workstream. Need a change in a shared file (`src/lib/types.ts`, `src/components/ui/*`, `src/app/globals.css`)? Ask Destine, or make it a small separate PR.
- Never commit `.env.local`, keys, tokens or passwords. If you do by accident, tell Destine straight away so the key can be replaced.
- Never show a fixed price. Use `startsFrom()`.
- Use the design tokens and the `ui` components, not your own colours or buttons.
- Real content only on the live site: no lorem ipsum.

## Stuck?

Post in the group chat with: what you tried, the error message, and a screenshot. Don't sit on it for more than 30 minutes.
