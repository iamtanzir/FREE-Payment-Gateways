# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

> Platform note (evidence): a Capacitor shell exists (`capacitor.config.ts`,
> `webDir: public/app`), but it wraps the web SPA, so per Impeccable init this
> counts as `web`, not a native platform. Any future native surface is a
> separate, explicit decision.

## Users

- **Primary (confirmed):** a single merchant in Bangladesh self-hosting their
  own payment gateway — online shop, ISP billing, POS counter, or
  WhatsApp/Facebook seller — who needs to accept bKash/Nagad/Rocket/Upay/Bank
  and Bangla QR payments without a per-transaction-fee provider. They run the
  instance themselves (localhost, home PC/Pi, VPS, or a free cloud tier) and
  approve manual payments in the merchant dashboard.
- **Secondary (confirmed):** the merchant's customers, who pay on the hosted
  checkout page (`/pay/:id`) or via a shared payment link; developers
  integrating the REST API/webhooks into their own site/app; WooCommerce store
  owners using the bundled WordPress plugin.
- **Secondary, opt-in (confirmed):** teams/multi-merchant operators using the
  embedded React SPA at `/app` (Supabase-backed). Inferred default: most
  single merchants use `/admin` only.

## Product Purpose

Accept Bangladeshi MFS/bank and Bangla QR payments with **zero monthly/setup
fees and no per-transaction-fee provider**. Customers pay the merchant's own
wallet/account (manual verification with TrxID review), or payments are
auto-verified from incoming MFS SMS via a self-hosted Android forwarder.
Success means: a merchant can go from `npm start` (or Docker) to a first
real payment verified (manually or by SMS) with a signed webhook fired to
their own system — without enrolling in SSLCommerz/Stripe/bKash Tokenized.

## Positioning

The mechanism a neighbouring gateway cannot truthfully copy: **free rails
only** — the merchant's own money flow, approved by the merchant (or by their
own phone's SMS), with no commission taken by this software or a hosted
intermediary. Paid-fee providers (bKash Tokenized Checkout, Stripe) were
deliberately removed; that exclusion is a product commitment, not a gap.

## Operating Context

- Merchant runs one self-hosted Node.js instance (embedded SQLite by default,
  or any Postgres via `DATABASE_URL` — Aiven/Neon/Supabase/CockroachDB) on
  localhost, home PC, Raspberry Pi/Orange Pi, VPS, Docker, or a free cloud
  tier (see `docs/DEPLOY-ANYWHERE.md`).
- An Android phone holding the merchant SIM may run a free SMS forwarder
  (MacroDroid/Tasker/SMS Gate) for auto-verification (`docs/AUTO-VERIFY.md`).
- Merchant approves pending manual payments in `/admin`; customers interact
  only with the hosted checkout/payment-link pages.
- Documentation is Bangla-first for merchants (`docs/MERCHANT-SETUP.md`,
  `docs/DEPLOYMENT.md`, `docs/DATABASE.md`), English for developers (README).
- *Inferred:* primary device mix is phone-first for customers and
  desktop/phone for the merchant dashboard; designs must work at ~390px and
  desktop widths.

## Capabilities and Constraints

Confirmed capabilities:

- Hosted checkout + payment links, REST API v1 with per-key HMAC-signed
  webhooks (with retry queue), invoice lifecycle (pending/paid/failed/
  cancelled), manual MFS/Bank + Bangla QR providers, Demo provider.
- SMS auto-verify bridge: global token + per-device keys (`whd_…`),
  heartbeat, replay protection, sender allowlist, configurable auto-approve
  ceiling; above it, manual review with TrxID pre-filled.
- Two dashboards from one server: `/admin` (password-only, default; the
  single-merchant default) and the opt-in React SPA at `/app`
  (Supabase Auth/orgs — only when `SPA_ENABLED=1`).
- WordPress/WooCommerce plugin (two gateways + `[fpg_pay]` shortcode).
- AGPL-3.0-only license (`LICENSE`, `NOTICE.md`).

Confirmed constraints:

- Node.js gateway (`engines >=22.5.0`); embedded SQLite requires
  `node:sqlite` (Node ≥23.4 in practice for the no-Postgres path).
- Serverless hosts (Vercel/Cloud Run/Render) have ephemeral filesystems —
  a Postgres `DATABASE_URL` is required there; data does not survive on
  SQLite alone.
- SMS auto-verify needs a powered, connected Android phone with the merchant
  SIM; a missed/late SMS leaves the invoice pending (never falsely paid).
- Per-transaction-fee rails are intentionally absent; card/BDT auto-capture
  is out of scope.
- Undecided (recorded, not invented): a formal accessibility standard/WCAG
  target has not been adopted yet; future UI work should spot-check contrast
  (≥4.5:1 body) and visible focus per the Impeccable craft floor.

## Brand Commitments

- Name and identity: **FREE Payment Gateways**, lightning-bolt mark in amber
  on deep navy (see `DESIGN.md`); owner iamtanzir, AGPL-3.0.
- Voice: honest about money — "free" means zero monthly/setup and
  genuinely-free rails, never a claim that networks charge nothing.
- Merchant-facing copy is Bangla-first where the audience is Bangladeshi
  merchants; control labels name their action plainly.

## Evidence on Hand

- Product/docs: `README.md`, `docs/MERCHANT-SETUP.md`,
  `docs/DEPLOYMENT.md`, `docs/DEPLOY-ANYWHERE.md`, `docs/USE-CASES.md`,
  `docs/AUTO-VERIFY.md`, `docs/DATABASE.md`.
- Running surfaces: landing page (`public/index.html`), server-rendered
  admin/checkout (`src/views.js`), embedded React dashboard
  (`src/dashboard/`), WordPress plugin (`wordpress/`).
- Tests: `test/smoke.js` (end-to-end gateway), `test/mfs-parser.test.js`,
  `test/pg-config.js`, dashboard vitest suite.
- Absences not to fabricate: no testimonials, pricing benchmarks, or
  merchant-count claims are established; dashboard preview imagery on the
  landing page is labelled sample data.

## Product Principles

1. **Free rails only.** No per-transaction-fee provider ships in this
   project; if a rail charges the merchant per payment, it does not belong.
2. **Merchant owns the money flow.** The merchant's wallet, phone, server,
   and data stay theirs; the software never intermediates funds.
3. **Never falsely paid.** Ambiguity (duplicate amounts, replayed TrxIDs,
   amounts above the auto-approve ceiling) defaults to manual review.
4. **Zero-setup first.** `npm start` must work offline with zero external
   services; every optional integration (Postgres, Supabase SPA, SMS
   forwarder) is opt-in and degrades to clear instructions, not crashes.
5. **Honest copy.** Docs and UI state limits (cold starts, sleeps, SMS
   spoofing risk, ephemeral filesystems) instead of hiding them.

## Accessibility & Inclusion

No formal standard is adopted yet (undecided, above). Standing practice from
the incumbent UI, to preserve and extend: visible focus outlines on inputs
and buttons, status conveyed by labelled pills (not colour alone), and
≥40px primary touch targets on checkout actions. Future surfaces spot-check
contrast and keyboard focus before shipping (Impeccable craft floor).
