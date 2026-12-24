# BidWriter

Next.js 16 (webpack build) + Tailwind 4 + Supabase + Gemini. Hosted on Hostinger Node.js Web App.

## Hostinger settings
- Framework: Next.js, Node 22, npm
- Build: `npm run build` (runs `next build --webpack`)
- Start: `npm run start`
- Output: `.next`
- Env vars: see `.env.example` (set in the Hostinger dashboard, never commit)

## Setup
1. Run `supabase/schema.sql` in the Supabase SQL editor.
2. Set env vars. In Stripe, add a webhook to `https://<domain>/api/stripe/webhook` for `checkout.session.completed` and copy the signing secret to `STRIPE_WEBHOOK_SECRET`.
3. Plans are upgraded only by that verified webhook, matched by customer email and amount ($47/$57/$97).

## Status checklist
- [x] Public pages (home, 14 content pages, pricing, customers, contact)
- [x] Sign in / Sign up, protected dashboard
- [x] Projects, questions, answer library, CSV export, billing page
- [x] Gemini drafting with plan limits (server-side), Stripe webhook
- [ ] Full homepage section parity with the reference, tablet/mobile polish
- [x] Password recovery, CSV library import, 14-day usage chart
- [x] RFP upload (PDF/TXT) with AI question extraction
- [ ] Notifications
- [x] Core flows tested against live Supabase and Gemini; pushed to GitHub
- [ ] Email links, Stripe webhook and Hostinger deploy
