<!-- CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. -->
# Vitzou — Pitch Build (CXLLAB LDN)

Confidential pitch build for Vitzou Ltd. **Proprietary — see `LICENSE` and `PROPRIETARY-NOTICE.md`.**
Every visitor must sign the confidentiality gate before any of the site is visible.

A full-stack Next.js 15 demonstration of the operating system of a modern supplement brand:
the marketing site, an AI product concierge, a commerce flow, a customer portal, and the
"Vitzou HQ" staff backend — all behind a legal access gate.

## Stack
- **Next.js 15.5** (App Router, Server Components, Server Actions), **TypeScript** strict
- **Vanilla CSS** with custom-property design tokens (no Tailwind, no CSS-in-JS)
- **Supabase** (NDA records), **Resend** (signed-agreement emails)
- **Anthropic** (Claude — customer concierge), **Gemini** / **Groq** (backend AI)
- **Recharts** dashboards, `signature_pad` for the gate
- **Netlify** (`@netlify/plugin-nextjs`)

## Run locally
```bash
cp .env.example .env.local   # fill in keys (optional — app degrades gracefully)
npm install
npm run dev                  # http://localhost:3000  → redirects to /gate
```

## The access gate
- `middleware.ts` redirects **every** route to `/gate` until the NDA cookie is set — it cannot
  be clicked past.
- Signing records to Supabase + emails the signer and `CXLLAB_WITNESS_EMAIL`, sets a 90-day cookie.
- **Developer bypass:** the discreet `…` at the bottom-right of the gate opens a password prompt.
  Password = `DEV_BYPASS_PASSWORD` (default `passwordforadmin`). Sets a 7-day bypass cookie.

## Surfaces / key routes
| Area | Routes |
|---|---|
| Marketing | `/`, `/shop`, `/product/[slug]`, `/about`, `/why`, `/faq`, `/contact`, `/learn`, `/learn/[slug]`, `/quiz` |
| Commerce | `/cart`, `/cart/checkout`, `/cart/checkout/success` (cart state shared app-wide) |
| Concierge | floating "Ask Vitzou" widget + `/api/concierge` (Claude streaming) |
| Customer portal | `/my-vitzou`, `/subscription`, `/orders`, `/protocol` |
| Staff backend | `/hq` (login `vitzou` / `admin`) — overview, operations, finance, customers, marketing, knowledge, **strategy (SWOT + risk)**, AI, settings |

## Environment variables
See `.env.example`. The NDA email/DB record needs `SUPABASE_*` + `RESEND_API_KEY`; the concierge
needs `ANTHROPIC_API_KEY`; the HQ cookie is signed with `HQ_SESSION_SECRET`. Set them in Netlify —
never commit. Without them the app still runs; affected features show graceful fallbacks.

## Production notes
- All `/hq`, `/my-vitzou` data is mock (`lib/mock/`) — labelled, for the pitch only.
- Items marked `VERIFY WITH CLIENT` (legal copy, certifications, addresses, claims) need confirmation.
- Have a UK solicitor review the gate's NDA terms before going live with a real client.
- `robots.txt` blocks all crawling while this is a private pitch.
