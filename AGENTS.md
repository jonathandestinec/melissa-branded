# Rules for coding agents

Every person on this team (all three of us) works with a coding agent. These rules apply to every agent working in this repository, on every branch, for every task. Read this file before doing anything else.

## 1. Never mention the agent or any AI tool

Nothing you write may name or credit an AI assistant, model or company (no product names, no model names, no "AI-generated", no "assisted by"). This covers:

- **Commit messages:** no `Co-Authored-By` trailer for an agent or bot, no session links, no "Generated with ..." lines. Commits are authored by the teammate only.
- **Pull requests:** title, description, review replies and comments. No "Generated with ..." footers, badges, emoji signatures or session links.
- **Files:** code, comments, docs, README, config, test names, file names (other than the agent config files the tools need), and anything shown on the website.
- **GitHub issues and comments.**

If your tool adds a trailer or footer by default, turn it off or delete it before committing or posting. Before every commit, check: `git log -1` shows no agent trailer and `git diff --cached` adds no agent mention.

Write commits and PRs as the teammate would: plain, first person, about the change.

## 2. Work the team's way

- Read [CONTRIBUTING.md](CONTRIBUTING.md) and your task in [TASKS.md](TASKS.md) first.
- One branch per task from the latest `main`. Never push to `main`, never force-push a shared branch, never rewrite history.
- Only edit the files your task lists. Shared files (`src/lib/types.ts`, `src/components/ui/*`, `src/app/globals.css`) need Destine's OK.
- Run `npm run check` before every PR. Check the page at 375px wide and on desktop.

## 3. Keep secrets and prices safe

- Never commit `.env.local`, keys, tokens or passwords, and never prefix a secret with `NEXT_PUBLIC_`.
- Never show a fixed price or offer a discount anywhere: starting prices only, via `startsFrom()`.
- Every new page needs an Open Graph image and matching OG/Twitter meta tags (see `src/lib/share-image.tsx`).
