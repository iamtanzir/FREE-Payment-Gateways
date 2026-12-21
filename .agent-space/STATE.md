# STATE

- **Objective:** Keep FREE-Payment-Gateways shipping as a 100% free, self-hosted MFS gateway for Bangladesh with every change verified by gates.
- **Phase:** shipped (v1.13.1) → maintaining
- **Last checkpoint:** 2026-12-21
- **Version:** 1.13.1 (single source of truth: `package.json`)

## Done (verified)

- Impeccable design workflow adopted (PRODUCT.md + DESIGN.md + sidecar) and both design surfaces polished — evidence: commits `8f50edf`, `081311e`, `98e4032`; `npm test` green; detector 81 → 31 findings (2 warnings, both false positives).
- SPA re-tokenized to the Midnight Ledger amber family (no `hsl(249 …)` purple left) — evidence: commit `98e4032`; `tsc` clean, vitest 3/3, vite build OK.
- Login password toggle + recovery help, invoice flash messages, Pay Link copy buttons — evidence: commit `98e4032`, live render checked on localhost.
- Agent Space + Agent Harness adopted — evidence: this directory + `scripts/gates.mjs` + `.github/workflows/gates.yml`.

## Next move

1. After any change: `node scripts/gates.mjs` and confirm the CI `gates` workflow is green on the pushed commit (`gh run list --workflow=gates.yml`).
2. Remaining design backlog (from `.impeccable/critique/`): F34 Settings grouping, F41 SMS Bridge stepper, F37 status taxonomy.
3. `lint:app` baseline cleanup (307 pre-existing problems) as a separate, scoped task.

## Blockers / not testable here

- Live deployment (Vercel/Render) needs the owner's platform account + env vars (`DATABASE_URL`, `TURSO_*` or Postgres) — verify at the platform URL once the owner configures secrets.
- PHP plugin smoke test (`npm run test:plugin`) needs a `php` binary, absent on this machine — verify on a host with PHP or CI.
