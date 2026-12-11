---
name: FREE Payment Gateways
description: Self-hosted, zero-monthly-fee payment gateway for Bangladesh — deep navy surfaces, struck-amber primary actions, ice-on-navy text.
colors:
  midnight-navy: "#0b1220"
  soft-navy: "#111a2e"
  card-navy: "#16223c"
  border-navy: "#243356"
  radial-navy: "#1b2b4d"
  code-navy: "#0d1425"
  ice-text: "#e8edf7"
  ice-dim: "#cdd6ec"
  heading-ice: "#c9d3f5"
  muted-bluegrey: "#9aa7c4"
  struck-amber: "#fbbf24"
  amber-deep: "#d4a016"
  warning-orange: "#f58f0a"
  ledger-green: "#34d399"
  paid-deep: "#064e3b"
  paid-bright: "#6ee7b7"
  pending-deep: "#422006"
  pending-bright: "#fcd34d"
  failed-deep: "#450a0a"
  failed-bright: "#fca5a5"
  cancelled-bright: "#d1d5db"
  alert-ok-bright: "#a7f3d0"
  alert-ok-deep: "#065f46"
  alert-err-bright: "#fecaca"
  alert-err-deep: "#7f1d1d"
  alert-warn-bright: "#fde68a"
  alert-warn-deep: "#78350f"
  danger-red: "#f87171"
  heart-rose: "#fb7185"
  ink-on-amber: "#241a02"
  ink-on-red: "#3f0a0a"
  ink-on-green: "#052e21"
typography:
  display:
    fontFamily: "\"Segoe UI\", system-ui, -apple-system, \"Noto Sans Bengali\", sans-serif"
    fontSize: "clamp(2rem, 5.5vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.5px"
  headline:
    fontFamily: "\"Segoe UI\", system-ui, -apple-system, \"Noto Sans Bengali\", sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "\"DM Sans\", system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "\"DM Sans\", system-ui, -apple-system, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.5px"
  mono:
    fontFamily: "ui-monospace, \"Cascadia Code\", Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "6px"
  md: "10px"
  lg: "12px"
  xl: "14px"
  card: "16px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.struck-amber}"
    textColor: "{colors.ink-on-amber}"
    rounded: "{rounded.lg}"
    padding: "14px 26px"
  button-primary-hover:
    backgroundColor: "{colors.amber-deep}"
    textColor: "{colors.ink-on-amber}"
  card:
    backgroundColor: "{colors.card-navy}"
    textColor: "{colors.ice-text}"
    rounded: "{rounded.card}"
    padding: "20px"
  input:
    backgroundColor: "{colors.soft-navy}"
    textColor: "{colors.ice-text}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  status-paid:
    backgroundColor: "{colors.paid-deep}"
    textColor: "{colors.paid-bright}"
  status-pending:
    backgroundColor: "{colors.pending-deep}"
    textColor: "{colors.pending-bright}"
  status-failed:
    backgroundColor: "{colors.failed-deep}"
    textColor: "{colors.failed-bright}"
---

# Design System: FREE Payment Gateways

## Overview

**Creative North Star: "The Midnight Ledger"**

The incumbent system (inferred naming, recorded 2026-11-17 during Impeccable
`init`/`document`; see the note under Do's and Don'ts) is a dark, ledger-like
money surface: deep navy grounds, crisp ice text, and one struck-amber action
colour — like a gold seal stamped on a midnight ledger book. Every surface
(server-rendered admin/checkout in `src/views.js`, the static landing in
`public/index.html`, and the React dashboard in `src/dashboard/`) shares this
palette family; the React dashboard expresses the same roles as HSL custom
properties in `src/dashboard/src/index.css` (`--background`, `--card`,
`--primary`, …) which resolve to the same navy/amber/green family as the hex
tokens above.

Amber is spent only on the primary action and on money that matters (the
checkout amount, the brand bolt). Everything else stays navy, ice, and
blue-grey so the one amber gesture reads instantly — especially on a
customer's phone at a checkout counter.

**Key Characteristics:**

- Deep navy (`#0b1220`) ground with a soft radial lift toward the top centre.
- Struck amber (`#fbbf24`) is the single primary-action colour; dark ink text on it.
- Status is always a labelled pill (paid/pending/failed/cancelled), never colour alone.
- Dense, scannable Operate surfaces (dashboard, checkout) over decorative ones.
- Bangla-capable type stack (`Noto Sans Bengali` fallback) on server pages.

## Colors

One navy family, one amber accent, semantic status colours at 10% tints in the SPA badges.

### Primary

- **Struck Amber** (`#fbbf24`): primary buttons, checkout amount emphasis, brand bolt, focus rings.
- **Amber Deep** (`#d4a016`): primary-button hover only.

### Neutral

- **Midnight Navy** (`#0b1220`): app/page background.
- **Soft Navy** (`#111a2e`): secondary surfaces, inputs, soft panels.
- **Card Navy** (`#16223c`): cards and raised panels.
- **Border Navy** (`#243356`): 1px borders and dividers everywhere.
- **Ice Text** (`#e8edf7`): primary text.
- **Muted Bluegrey** (`#9aa7c4`): secondary text, labels, captions (tinted from the navy hue, never neutral grey on navy).

### Semantic

- **Ledger Green** (`#34d399`): success/paid/active (pill ground `#064e3b`, text `#6ee7b7`).
- **Danger Red** (`#f87171`): destructive actions, failed/rejected (pill ground `#450a0a`, text `#fca5a5`).
- **Pending Amber** (pill ground `#422006`, text `#fcd34d`): pending/review states.
- **Ink on Amber** (`#241a02`): text on struck-amber fills.

### Named Rules

**The One Amber Rule.** Amber appears on the primary action, the money figure, and the brand mark — nowhere decorative. If everything is amber, nothing is.

**The Tinted Muted Rule.** Secondary text on navy is always bluegrey (`#9aa7c4`), tinted from the ground hue — never neutral grey, which goes muddy on navy and fails contrast.

## Typography

**Display / Body / Label Fonts:** Two stacks coexist by surface (recorded honestly, not unified): server-rendered pages (landing, checkout, legacy admin in `src/views.js`) use `"Segoe UI", system-ui, -apple-system, "Noto Sans Bengali", sans-serif`; the React dashboard SPA uses `DM Sans` (loaded in `src/dashboard/src/index.css`, body rule and section headings) with system fallbacks. New surfaces should use the frontmatter `body` token and include the Bengali fallback where Bangla copy appears. Mono (`ui-monospace, Consolas, monospace`) is reserved for keys, IDs, amounts-in-context, and code — never as a costume.

### Hierarchy

- **Display** (800, `clamp(2rem, 5.5vw, 3.4rem)`, 1.15): landing hero only.
- **Headline** (700, 26px/1.3): server-admin page titles; SPA card titles use the dashboard type scale (24px/700 in `index.css`).
- **Title** (600–700, 19px): section headings on server pages (`h2`).
- **Body** (400, 14px/1.6): dashboard and form copy; landing body copy runs 0.9–1.1rem in the same stack.
- **Label** (600, 12px, uppercase, 0.5px tracking, muted): field labels and table headers.

## Layout

- Server pages: centred column, `max-width: 1080px`, 16px side padding (24px on landing), generous bottom padding (64px).
- Checkout: a single centred card capped at 520px, vertically centred, amount at 40px/800.
- Dashboard SPA: sidebar + content shell (`DashboardLayout`/`AppSidebar`), container centred with 2rem padding, max screen 1400px (Tailwind config).
- Rhythm: 8px-based spacing (`spacing` tokens); tight groups inside cards (8–12px), generous separation between sections (16–24px+), more space above a heading than below it.
- Grids: `auto-fit` card grids — `minmax(280px, 1fr)` (landing), `minmax(200px, 1fr)` (stat cards), `minmax(300px, 1fr)` (two-up forms).

## Elevation & Depth

Tonal layering first, shadow second. Cards are card-navy on midnight or soft navy with a 1px border-navy edge; the server card shadow is `0 12px 40px rgba(0,0,0,.35)` and the landing browser-preview shadow is `0 24px 60px rgba(0,0,0,.45)`. The React dashboard keeps elevation near-flat (`shadow-sm` on cards, borders carry structure). No zero-offset coloured halos; shadows always carry offset + soft blur.

### Shadow Vocabulary

- **card-lift** (`0 12px 40px rgba(0,0,0,.35)`): server-rendered cards.
- **preview-lift** (`0 24px 60px rgba(0,0,0,.45)`): the landing dashboard illustration frame.
- **flat** (none, border only): dashboard SPA cards and tables.

## Shapes

Gently rounded throughout: inputs 10px, landing buttons 12px, landing cards 14px, server/dashboard cards 16px (dashboard `--radius: 1rem`), dashboard buttons/inputs 6px (`rounded-md` in `button.tsx`/`input.tsx`). Status badges are full pills (999px). Borders are full 1px `border-navy` — never one-sided side-bars. The lightning-bolt brand mark is an inline SVG path, not a unicode glyph.

## Components

### Buttons (primary, ghost)

Character line: one amber action per view, everything else ghost or neutral. Landing/server primary: struck-amber fill, ink text, 12px radius, 14×26px padding, hover deepens to amber-deep, 40px+ height. Dashboard primary (`button.tsx` default): amber fill, `h-10 px-4`, 6px radius, focus-visible 2px amber ring with offset, disabled at 50% opacity and `pointer-events-none`. Ghost: transparent with 1px border-navy, hover border amber (landing) / accent fill (dashboard). Always visible focus; never colour-only affordance.

### Cards

Character line: flat navy slabs that group one job. Card-navy fill, 1px border-navy, 14–16px radius, 20–24px padding (server cards 22px, SPA card header/content 24px), subtle lift shadow on server pages, flat on the SPA. Never nest cards inside cards; stat cards sit in a flat grid.

### Inputs & Forms

Character line: soft-navy wells with an amber focus edge. Server inputs: soft-navy fill, 1px border-navy, 10px radius, 10×12px padding, focus 2px amber outline (no border-colour swap). Dashboard inputs: `h-10`, 6px radius, 2px focus ring with offset, disabled 50% opacity. Labels are 12px uppercase muted above every field. Errors name the problem and the fix in the product's own language (Bangla where the surface is Bangla).

### Status Badges & Pills

Character line: state you can read without colour. 11–12px semibold pills, 2×9px to 2.5px padding, tinted grounds (paid `#064e3b`/`#6ee7b7`, pending `#422006`/`#fcd34d`, failed `#450a0a`/`#fca5a5`, cancelled neutral `#1f2937`/`#d1d5db`). SPA `StatusBadge` maps ~16 statuses onto these four colour roles with a capitalised text label. The landing pill (amber at 12% alpha, 0.78rem) is the one decorative exception.

### Navigation

Character line: sticky, opaque navy bar — never translucent over scrolling content on the server pages (`rgba(19,26,51,.85)` in `views.js` is the incumbent exception to avoid copying for new sticky chrome on Android). Brand left (bolt + wordmark), plain text links, logout pushed right. SPA: sidebar navigation (`AppSidebar`) with one destination per entry.

### Signature Component — Hosted Checkout Card

The centred 520px card with the oversized amount (40px/800), provider buttons stacked full-width, and a quiet cancel underneath. On the React SPA the same job becomes `CheckoutPreview`. Every future payment surface must keep the amount findable in seconds and the primary provider button unambiguous.

## Do's and Don'ts

### Do:

- **Do** spend struck amber (`#fbbf24`) only on the primary action, the amount, and the brand bolt.
- **Do** tint secondary text from the navy hue (`#9aa7c4`); check body contrast ≥4.5:1 on every navy ground.
- **Do** label every status in words (pill text), never colour alone.
- **Do** keep Bangla (`Noto Sans Bengali` fallback) anywhere Bangla copy renders.
- **Do** give every interactive element hover, visible focus, active, disabled, and error states; primary targets ≥40px.
- **Do** verify the rendered result at phone (~390px) and desktop widths before shipping, and run `impeccable detect` on changed UI files.

### Don't:

- **Don't** introduce purple→blue gradients, gradient text, or a second accent colour. (The server wordmark was de-gradiented to solid struck amber in the 2026-11 Impeccable polish pass; keep it solid.)
- **Don't** nest cards in cards, or use identical icon+heading+text card grids as page structure.
- **Don't** use eyebrow/kicker labels above headings, section numbers, or glassmorphism as decoration.
- **Don't** use grey text on coloured grounds, one-sided border bars, hard offset shadows, or emoji/unicode glyphs as icons (draw SVG in one stroke weight).
- **Don't** ship sticky chrome with backdrop blur on Android targets, or apply safe-area padding in two places.
- **Don't** invent testimonials, prices, or merchant counts — evidence limits live in `PRODUCT.md`.

> Naming note: "The Midnight Ledger" and the colour character names above were
> inferred during scan-mode documentation (2026-11-17) from the incumbent
> code rather than confirmed in an interview. Rename the North Star freely;
> the token values are the contract.
