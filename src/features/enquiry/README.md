# Workstream C: Enquiry form and budget check

**Branch:** `feature/enquiry-form`
**Files you own:** `src/features/enquiry/*`, `src/app/(site)/enquire/*`, `src/app/api/enquiries/*`

## What it must do

- Opens with the chosen package filled in (`/enquire?package=growth`).
- Asks name, contact, business, budget and a short message.
- When the budget is below the package's starting price, shows a friendly note with the starting price and a package that fits. **They can still send it.**
- Saves the enquiry (`saveEnquiry` in `src/lib/enquiries.ts`) and triggers the Telegram alert.

## Already done for you

- A working form, API route with validation (`src/lib/validation.ts`) and the budget rule (`src/lib/budget.ts`, with tests).

## Done when

- [ ] Error messages show under the right fields
- [ ] Below-budget note is friendly and links to a package that fits
- [ ] Works and looks right at 375px wide
- [ ] Test cases 4 and 5 from the proposal pass

---

# Workstream D: Telegram alert

**Branch:** `automation/telegram-alert` · **Owner:** automation teammate
**Files you own:** `src/lib/telegram.ts`

## What it must do

- Every new enquiry sends Melissa a Telegram message: package, budget, starting price, and whether the budget is below / within / above.
- A failed alert never stops the enquiry from saving.

## Steps

1. Create a bot with @BotFather and get the token. **Never commit it.** Put it in `.env.local` as `TELEGRAM_BOT_TOKEN`.
2. Get the chat id (message the bot, then open `https://api.telegram.org/bot<token>/getUpdates`). Put it in `.env.local` as `TELEGRAM_CHAT_ID`.
3. Test with your own chat, then with Melissa's on Tuesday. Destine adds both values to Vercel.

## Done when

- [ ] Alert arrives within a few seconds of sending the form
- [ ] Message reads well on a phone lock screen
- [ ] With the env vars removed, the form still works
