# DECISIONS (append-only)

## 2026-12-11 · License: MIT → AGPL-3.0-only
- **Why:** owner's choice; copyleft keeps modifications open, and the project is distributed as a network service (§13).
- **Rejected:** staying MIT (would allow closed forks); dual licensing for now (owner can relicense later as sole rights holder).
- **Evidence:** `LICENSE`, `NOTICE.md`, commit "Relicense MIT -> AGPL-3.0-only".

## 2026-12-11 · Free rails only: removed Stripe + bKash Tokenized
- **Why:** owner explicitly wants no per-transaction-fee provider in the MFS system.
- **Rejected:** keeping them disabled by default (still ships fee-based code paths).
- **Evidence:** commit "Free rails only: remove Stripe and bKash Tokenized providers", CHANGELOG v1.3.0.

## 2026-12-11 · Git history squashed to one clean root commit
- **Why:** owner asked for a clean single-commit history before going public; tree verified byte-identical (`git diff` empty).
- **Rejected:** keeping the old history (owner's explicit request).
- **Trade-off:** old SHAs remain in GitHub's caches/forks; history cannot be truly erased.

## 2026-12-11 · Impeccable design workflow adopted
- **Why:** user installed the Impeccable skill and asked for consistent UI quality.
- **Rejected:** ad-hoc styling without a documented design system.
- **Evidence:** `PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json`, `.opencode/skills/impeccable/`.

## 2026-12-21 · Agent Space + Agent Harness discipline adopted
- **Why:** owner asked for durable project memory plus mechanically verifiable "done".
- **Evidence:** `.agent-space/`, `scripts/gates.mjs`, `.github/workflows/gates.yml`.

## 2026-12-21 · Version source of truth stays `package.json` (no root `VERSION` file)
- **Why:** npm tooling, the Dockerfile and the SPA all already read `package.json`; a second `VERSION` file would create two conflicting truths.
- **Deliberate deviation:** from the Agent Harness "VERSION file at repo root" suggestion.
- **Rule:** bump `package.json` `version`, then tag `vX.Y.Z` on the verified commit.

## 2026-12-21 · SPA gradient utility kept, hue corrected
- **Why:** `.gradient-primary` is used by many pages; renaming/removing it would be a larger refactor. Changing only its colour stops preserves call sites.
- **Rejected:** deleting the utility everywhere (risk without design payoff).

## 2026-12-21 · Koyeb dropped from free recommendations
- **Why:** verified 2026-11: the free Nano tier was discontinued; ECO is per-second billed.
- **Rejected:** keeping it listed as "$0 forever" (would be false).
