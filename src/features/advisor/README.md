# Workstream E: AI package advisor (Gemini)

**Branch:** `feature/ai-advisor`
**Files you own:** `src/features/advisor/*`, `src/app/api/advisor/*`

## What it must do

- Hold a real conversation: answer whatever the client asks, learn their business, needs, timeline and budget in any order, then suggest a package and say why.
- Everything it learns (name, contact, business, budget, needs, timeline, readiness) is passed to the enquiry form through sessionStorage (`prefill.ts`), never the URL. Those fields show a small "From chat" tag until the client edits them.
- Read **live** prices on every question (already wired: the route calls `getPackages()`).
- Budget below the cheapest package: say so kindly, explain what it can cover, suggest a smaller first step.
- **Never rule:** never a final price, never a discount, never agree to a price below a starting price. Send people to the enquiry form.
- If Gemini is down or not configured, the rule-based `fallback.ts` answers instead.

## Setup

Get a free key at Google AI Studio. Put it in `.env.local` as `GEMINI_API_KEY`. **Never commit it, never prefix it with `NEXT_PUBLIC_`.** Without a key the fallback runs, so you can build the UI first.

## Done when

- [ ] Proposal test cases 1, 2 and 3 pass (low budget, Growth budget, asking for a discount)
- [ ] Simple request limit added
- [ ] Feels friendly, not pushy, at 375px wide
