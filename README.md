# Bug Bounty Report Kit

A bug bounty program's whole report workflow from **one report file**: a
triage acknowledgement email, a PDF vulnerability report, a public security
advisory page, and a social card — all rendered from a single fictional
report (`data/report.json`) with [Hyper Elements](https://github.com/hyper-elements/hyper-elements).

Built for the **Hyper Elements Template Challenge (November 2026)** by Unlayer
— $500 prize pool (5 × $100). Deadline: 29 Nov 2026, 23:59 UTC
(30 Nov 2026, 06:59 WIB).

## The example report

The kit ships with one fictional report — **Northwind Lending** is an invented
program, and the finding is invented too. No real program, report, or payout
is involved.

- **Report NW-2026-0417** — *“Price-oracle staleness lets a borrower mint
  unbacked stablecoins”*, severity **High**, reported by `@sentinelfox`.
- **Advisory NW-ADV-2026-011** — fixed in v2.4.2, published 2026-11-25 after
  coordinated disclosure.

Swap in your own report by editing `data/report.json` — every output follows,
because nothing is typed twice (see “Computed, never typed” below).

## Screenshots

### Triage acknowledgement email

![Triage email](docs/email.png)

The same email as Gmail draws it, from Hyper Elements' client preview
(`npm run preview` — Outlook, Gmail, and Apple Mail models included):

![Triage email in Gmail's client model](docs/email-gmail.png)

### PDF vulnerability report (page 1 of 2)

![PDF vulnerability report, page 1](docs/report-page1.png)

### Public advisory page

![Public advisory page](docs/advisory-page.png)

### Social card (1200×630)

![OG / social card](docs/og-card.png)

## How Hyper Elements was used

One data file in, four outputs out — one shared theme, one shared content
library, and every value computed from the data:

| Output | Design | Root | File |
|---|---|---|---|
| Triage acknowledgement email | `designs/email.tsx` | `<Email>` | `out/designs/email.html` + `email.txt` |
| Vulnerability report (PDF) | `designs/report.tsx` | `<Document>` | `out/designs/report.pdf` (2 pages) |
| Public advisory page | `designs/advisory.tsx` | `<Page>` | `out/designs/advisory.html` |
| OG / social card | `designs/og-card.tsx` | `<Canvas>` | `out/designs/og-card.png` (1200×630) |

- **One theme** (`src/brand.ts`, `defineTheme()`) — a dark, security-themed
  brand: deep-navy background, amber primary, and severity colours as tokens.
  Every output reads its colours, fonts, and spacing from it, including the
  Canvas font files (`canvasFonts`: Inter 400/700).
- **One content library** (`src/content.tsx`) — the severity badge, the
  severity bar, the report fact table, the disclosure timeline, the PoC
  steps, the next-steps block, and the footer are shared components used by
  all four roots.
- **Computed, never typed** — the rule the whole kit is built on:
  - `src/severity.ts` maps the severity field to its score range, payout
    band, badge colour, and triage guidance. The badge, the bar width, the
    payout text in the email, and the PDF's severity assessment all call
    `severityInfo(report.severity)` — change the severity in the JSON and
    every output follows.
  - `src/data.ts` sorts the disclosure timeline by date (the JSON stores the
    events deliberately out of order) and computes the days from report to
    fix (4) and to disclosure (11) from the dates.
  - The PDF's page numbers come from `<PageNumber />` in the footer, and the
    OG card's title fits itself with `fit` — both computed by the renderer.
- **Validated as a gate** — `npm run check` must pass with **0 errors,
  0 warnings** before anything renders (it caught two real issues while
  building: white badge text on the orange High colour failed the 4.5:1
  contrast lint, and `flex: "none"` pills need an explicit width for
  Outlook). Email-client previews come from `npm run preview`.

## Run / reproduce

Requires Node.js 24+ (see SETUP.md for the full toolchain list).

```bash
npm install
npm run typecheck  # tsc --noEmit — expect no errors
npm run check      # validate all designs — expect 0 errors, 0 warnings
npm run render     # writes all four outputs under out/designs/
npm run preview    # email-client previews under out/clients/ (7 clients)
npm run dev        # live preview server on 127.0.0.1
```

Expected render output:

```
✓ designs/advisory.tsx (Page) → out/designs/advisory.html
✓ designs/email.tsx (Email) → out/designs/email.html, out/designs/email.txt
✓ designs/og-card.tsx (Canvas) → out/designs/og-card.png
✓ designs/report.tsx (Document) → out/designs/report.pdf
4 designs: 0 errors, 0 warnings, 0 skipped
```

## Customise it

1. Edit `data/report.json` — program, report, severity, timeline, PoC steps.
   Keep the timeline out of order if you like: the code sorts it.
2. Edit `src/brand.ts` — program name, colours, and the Canvas fonts.
3. Edit the payout bands and score ranges in `src/severity.ts`.
4. Run `npm run check && npm run render` and check `out/designs/`.

## Layout

```
bug-bounty-report-kit/
  data/report.json        the one fictional report (single data source)
  src/brand.ts            security brand + theme + Canvas fonts
  src/severity.ts         severity → score / payout / badge (computed)
  src/data.ts             typed data access + sorted timeline + day counts
  src/content.tsx         shared badge / facts / timeline / PoC / footer
  designs/email.tsx       triage acknowledgement email
  designs/report.tsx      PDF vulnerability report (2 pages, page numbers)
  designs/advisory.tsx    public advisory page
  designs/og-card.tsx     1200×630 social card
  docs/                   screenshots for this README
  SETUP.md                toolchain, commands, build notes
```

## Challenge

Built for the **Hyper Elements Template Challenge (November 2026)** by Unlayer.
Submission: public GitHub repo + GitHub Discussion in the Challenge Submissions
category of [hyper-elements/hyper-elements](https://github.com/hyper-elements/hyper-elements).
