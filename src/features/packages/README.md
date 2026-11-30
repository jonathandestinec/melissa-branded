# Workstream A: Packages and comparison table

**Branch:** `feature/packages`
**Files you own:** `src/features/packages/*` (photo row, package cards and tabs, and the folded comparison table)

## What it must do

- Show the 3 packages with "Starts from" prices (always use `startsFrom()` from `@/lib/format`, never a bare price).
- Make it obvious each tier includes everything in the one below.
- Each package's button opens `/enquire?package=<slug>`.
- Comparison table: one row per deliverable, a tick per package. Must scroll sideways on phones without breaking the page.

## Already done for you

- Packages come in as a prop (`Package[]` from `@/lib/types`), already sorted, read live from the database.
- A basic card grid and table that work. Make them good.

## Done when

- [ ] Looks right at 375px wide and on desktop
- [ ] No hard-coded prices or package names anywhere in your files
- [ ] `npm run check` passes
