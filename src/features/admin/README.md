# Workstream F: Admin dashboard

**Branch:** `feature/admin-dashboard`
**Files you own:** `src/features/admin/*`, `src/app/admin/*`, `src/app/api/admin/*`, `src/lib/auth.ts`, `src/middleware.ts`

## What it must do

- Password-protected (`/admin` sends you to `/admin/login` when logged out).
- Owner edits each package's starting price. The site and the advisor show the new price straight away.
- Owner sees every enquiry with its budget flag and moves it through New → Contacted → Won → Lost.

## Setup

In `.env.local`: `ADMIN_PASSWORD` (any test password) and `ADMIN_SESSION_SECRET` (run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`). Needs `DATABASE_URL` to save changes; ask Destine for the shared dev database URL.

## Done when

- [ ] Proposal test cases 6 and 7 pass
- [ ] Price change asks "are you sure?" and shows "Saved"
- [ ] Enquiries readable on a phone (cards, not a wide table) and filterable by status
