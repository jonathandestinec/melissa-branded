# Build phases

We build in phases. **Finish a phase before starting the next one.** Each phase has a goal, a checklist, and a "done when". Anyone can pick up where the last person stopped: read **Where we are**, then the **Handoff log**.

## Where we are

**Current phase:** 5. Test and hand in. Live: https://melissa-branded.vercel.app. Demo script: [DEMO.md](DEMO.md)
**Last updated:** Wed 2 Dec 2026, by Mr_Morningstar

---

## Phase 0. Scaffold ✅ (Mon 30 Nov)

**Goal:** a repo everyone can clone and run, with no keys needed.

- [x] Next.js + TypeScript + Tailwind app
- [x] Shared types, design tokens and UI components
- [x] One folder per workstream, each with a README
- [x] Database schema and sample data
- [x] CI (lint, types, tests, build) and PR/issue templates
- [x] Share preview image (Open Graph) on every page

**Done when:** `npm run dev` works on a fresh clone with an empty `.env.local`. ✅

## Phase 1. Design system (Mon 30 Nov to Tue 1 Dec morning)

**Goal:** the look everyone builds with. Owner: design teammate, with Destine. Issue #7.

- [x] Colours re-sampled from the clean logo (`src/app/globals.css`)
- [x] Font pairing chosen (`src/app/layout.tsx`)
- [x] Logo in the header and share image (`public/brand/`)
- [x] Hero section designed
- [x] Package card designed (reused by A)
- [x] Photo style chosen (real, credited photos)

**Done when:** merged to `main`, and teammates can see the final look at localhost.

> Teammates can start Phase 2 logic (data, forms, API) during Phase 1. Leave styling until Phase 1 is merged.

## Phase 2. Core site (Tue 1 Dec)

**Goal:** a client can see packages and send an enquiry that reaches Melissa.

- [x] Destine: Packages section and comparison table (#1)
- [x] FAQ, contact details, footer (#2, #18); FAQ answers still to confirm with Melissa
- [x] Enquiry form with budget check, saved to the database (#3)
- [x] Automation teammate: Telegram alert to Melissa (#4)
- [x] Neon database live, schema and seed run, `DATABASE_URL` in Vercel

**Done when:** proposal test cases 4, 5 and 8 pass on localhost with the real database.

## Phase 3. Smart features and going live (Wed 2 Dec)

**Goal:** the advisor and dashboard work, on a live link.

- [x] AI package advisor, now a chat bubble on OpenRouter with the rule-based fallback (#5, #19, #20, #23)
- [x] Admin dashboard: prices and enquiries, works on a phone (#6, #22)
- [x] Deployed on Vercel, env vars set, `NEXT_PUBLIC_SITE_URL` set
- [x] Share preview checked on the live link (image served as `image/png`)

**Done when:** proposal test cases 1, 2, 3, 6 and 7 pass on the live link.

## Phase 4. Real content and polish (Wed 2 Dec evening)

**Goal:** no sample content left.

- [ ] Melissa's package names, deliverables and starting prices
- [x] Real contact details and logo
- [ ] FAQ answers checked with Melissa
- [ ] Every page checked on a real phone

**Done when:** a search for "TODO" and "sample" finds nothing that shows on the site.

## Phase 5. Test and hand in (Thu 3 Dec)

**Goal:** ready to demo and submit.

- [ ] All 8 proposal test cases pass on the live link (screenshots saved)
- [ ] Demo script rehearsed on a phone
- [ ] Slides, brief, proposal and live link handed in

---

## Handoff log

Newest at the top. **Add an entry whenever you stop working**, even for a short break, so the next person knows where to pick up.

Format:

```
### <date, time> · <your name> · Phase <n>
Done: what you finished (link PRs)
In progress: what's half-done, and on which branch
Next: the very next step
Blockers: anything you're waiting on
```

### Wed 2 Dec, 22:45 · Mr_Morningstar · Phase 5
Done: proposal tests run on the live link at phone size: 2, 4, 5, 6, 7 and 8 pass. Test 4 follows the owner's floor (the form won't send below the starting price) rather than the proposal's "still sends". Readiness levels (🔴 🟢 🟡) on the form, chat, Telegram and dashboard (#21). Production test enquiries deleted; starting prices back to 50,000 / 150,000 / 350,000. Demo script in DEMO.md.
In progress: #24 makes tests 1 and 3 pass (the advisor's rules checked in code). #25 is the redesign; merge after hand-in if you'd rather mark the current look.
Next: merge #24, retake tests 1 and 3, rehearse DEMO.md on a phone, hand in.
Blockers: #24 and #25 need an approving review from Destine (main is protected). Package details, prices and FAQ answers are still the drafts.

### Wed 2 Dec, 16:30 · Mr_Morningstar · Phase 4
Done: real content on `feature/real-content`: Melissa's logo in the header, browser tab and share image; WhatsApp 0704 471 8284, call 0815 389 3502 and TikTok @melissabranded_printing in the footer and closing card; photos of her work in the package row, closing card and glass panels; new "Recent work" section with 7 photos and the Berudah design-to-install video. Stock photos removed.
In progress: PR for `feature/real-content` waiting for review.
Next: switch the advisor to OpenRouter (key is in Vercel), then the dashboard (#6).
Blockers: package names, deliverables and prices, FAQ answers and email are still the drafts; Melissa to confirm after submission.

### Wed 2 Dec, 15:30 · Mr_Morningstar · Phase 2
Done: task 1.2 (#3) on `feature/enquiry-db`. Tested form → Neon → dashboard on my own dev Neon project (schema and seed run): Growth ₦200,000 shows "Within", Premium ₦600,000 shows "Above". Submit is blocked while sending (double-click sends once). If the request fails or the database is down, the form says "We couldn't send that. Please try again, or message the studio on WhatsApp." If the save fails but the Telegram alert went out, the client still sees success.
In progress: PR for `feature/enquiry-db` waiting for review.
Next: task 2.1, admin dashboard (#6).
Blockers: `TELEGRAM_CHAT_ID` needs adding in Vercel next to the bot token. Below-budget enquiries are blocked by the floor from #12, while TASKS.md 1.2 says they should still send: Destine to confirm which is right.

### Tue 1 Dec, 17:00 · Mr_Morningstar · Phase 2
Done: Telegram alert (#4) on `automation/telegram-alert`. Lock-screen first lines (package, budget flag, budget vs starting price), message cut to 300 characters, 5 second timeout, tests. Real alerts tested with the bot. Bot token is in Vercel (production and preview).
In progress: PR for `automation/telegram-alert` waiting for review.
Next: task 1.2, enquiries in the real database (#3).
Blockers: `DATABASE_URL` for task 1.2.

### Mon 30 Nov, 22:30 · Destine · Phase 1 → 2
Done: approved design built into the site on `feature/design-system` (tokens, fonts, hero package row, compare, advisor glass stack, FAQ, closing card, enquiry page, share images, phone menu). TASKS.md splits the rest between the two teammates.
In progress: PR for `feature/design-system` waiting for Destine's merge.
Next: teammates start TASKS.md 1.1 (Telegram) and 2.1 (dashboard) from `main` once it is merged.
Blockers: clean logo, real packages/prices and contact details from Melissa; Neon `DATABASE_URL`.

### Mon 30 Nov, 16:20 · Destine · Phase 0 → 1
Done: Phase 0 scaffold pushed to `main`. Issues #1 to #7 created.
In progress: nothing.
Next: Phase 1 design session (colours, fonts, hero, package card).
Blockers: clean logo file, package names and prices from Melissa; teammates' GitHub usernames.
