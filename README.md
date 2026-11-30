# Melissa Branded

Website for **Melissa Branded**, a branding, printing and creative solutions studio. It shows clients what branding costs *before* they name a budget:

- 3 tiered packages (each includes the one below) with **"starts from"** prices only, never fixed prices
- Comparison table and FAQ
- AI package advisor (Gemini) that reads live prices and is honest about budgets below the cheapest package
- Enquiry form with a budget check, saved to the database, with a Telegram alert to the owner
- Password-protected dashboard where the owner edits starting prices and tracks enquiries

Group project, due **Thursday 3 December 2026**. Package names (Starter, Growth, Premium) and prices are **samples** until the owner sends hers.

## Start here

1. **[PHASES.md](PHASES.md)**: which phase we're in, and the handoff log of where the last person stopped.
2. Your workstream's README (table below).
3. [CONTRIBUTING.md](CONTRIBUTING.md): branches and pull requests.

## Run it on your computer

You need [Node.js 20 or newer](https://nodejs.org) and Git.

```bash
git clone https://github.com/jonathandestinec/melissa-branded.git
cd melissa-branded
npm install
cp .env.example .env.local   # Windows PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. **It works with an empty `.env.local`:** the site uses sample packages, the advisor uses its built-in rules, and enquiries and Telegram alerts are printed in the terminal. Add keys only for the part you're working on (see `.env.example`).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the site at localhost:3000 |
| `npm run check` | Lint + type check + tests. **Run before every pull request.** |
| `npm run build` | Production build (CI runs this too) |
| `npm run format` | Tidy code formatting |

## Who owns what

Each workstream has its own folder and its own README with the task and a "done when" list. Work only in your files so merges don't clash.

| | Workstream | Branch | Folder | Owner |
| --- | --- | --- | --- | --- |
| — | Scaffold, design system, database, merging | `main` | `src/components/ui`, `src/lib`, `db/` | Destine |
| — | Hero and visual design | `feature/design-*` | `src/features/hero`, `src/app/globals.css` | Destine + design team |
| A | Packages + comparison table | `feature/packages` | [`src/features/packages`](src/features/packages/README.md), `src/features/compare` | _TBC_ |
| B | FAQ, contact, footer | `feature/faq-contact` | [`src/features/faq`](src/features/faq/README.md), `src/components/site/footer.tsx` | _TBC_ |
| C | Enquiry form + budget check | `feature/enquiry-form` | [`src/features/enquiry`](src/features/enquiry/README.md) | _TBC_ |
| D | Telegram alert | `feature/telegram-alert` | `src/lib/telegram.ts` ([guide](src/features/enquiry/README.md#workstream-d-telegram-alert)) | _TBC_ |
| E | AI advisor (Gemini) | `feature/ai-advisor` | [`src/features/advisor`](src/features/advisor/README.md) | _TBC_ |
| F | Admin dashboard | `feature/admin-dashboard` | [`src/features/admin`](src/features/admin/README.md) | _TBC_ |

## How the code is laid out

```
db/                     schema.sql and seed.sql (run in the Neon SQL editor)
src/app/                pages and API routes (Next.js App Router)
  (site)/               public pages: home, /enquire
  admin/                dashboard + login (protected by src/middleware.ts)
  api/                  enquiries, advisor, admin routes
  opengraph-image.tsx   share preview image for every page
src/components/ui/      shared building blocks: Button, Card, Section, Field, Badge...
src/components/site/    header and footer
src/features/<name>/    one folder per workstream
src/lib/                shared logic: types, prices, budget rule, database, Telegram, auth
```

**Shared rules (please keep them):**

- **Types** live in `src/lib/types.ts`. Everyone builds against them.
- **Prices** only come from `getPackages()` in `src/lib/packages.ts`, and are shown with `startsFrom()`. Never type a price or package name into a component.
- **Colours and fonts** only come from the tokens in `src/app/globals.css` (`bg-navy`, `text-orange`, `rounded-card`...). No hex codes in components. Orange is for the main action only.
- **Secrets** only in `.env.local` (never committed) and in Vercel. Never `NEXT_PUBLIC_` a key.
- Every page must look right at **375px** wide.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch and pull request workflow.

## Deploy

`main` deploys to Vercel automatically. Environment variables are set in Vercel by Destine. Database: Neon Postgres, set up by running `db/schema.sql` then `db/seed.sql`.
