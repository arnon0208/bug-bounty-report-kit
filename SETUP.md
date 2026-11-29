# SETUP.md — Hyper Elements Template scaffold

## Build notes — Bug Bounty Report Kit (30 Nov 2026 ~00:05–00:15 WIB)

User picked the Bug Bounty Report Kit. Built on this scaffold; nothing was
signed in, no repo created, nothing submitted (parent's job, needs the
user's GitHub 2FA).

**What was built** (see README.md for the full story):
- `data/report.json` — one fictional report (Northwind Lending, invented
  program/finding; timeline deliberately out of order in the file).
- `src/severity.ts` — severity → score range / payout band / badge colour /
  guidance, computed in one place. `src/data.ts` — typed access, timeline
  sorted by date, days-to-fix (4) and days-to-disclosure (11) computed.
- `src/brand.ts` — dark security theme + `canvasFonts` (Inter 400/700 URLs).
- `src/content.tsx` — shared SeverityBadge / SeverityBar / ReportFacts /
  Timeline / PocSteps / NextSteps / KitFooter / BrandHeader.
- `designs/` — `email.tsx` (triage email), `report.tsx` (PDF, 2 pages,
  PageNumber footer), `advisory.tsx` (public advisory page),
  `og-card.tsx` (Canvas 1200×630). Old scaffold `page.tsx` deleted.
- `docs/` — README screenshots: og-card.png, email.png, email-gmail.png
  (Gmail client preview), advisory-page.png, report-page1.png.

**Fixes made while building:**
- Installed `@types/react` (dev) — typecheck failed on `react/jsx-runtime`
  declarations without it.
- `canvasFonts` needed an explicit type annotation (`style: "normal" |
  "italic"`) — `as const` made it readonly and unassignable to
  `FontFaceInput[]`.
- Contrast lint: white text on High orange #ea580c was 3.55:1 — darkened
  High badge to #c2410c (~5.2:1) and Medium to #b45309 (~5.0:1); theme
  tokens kept in sync in `src/brand.ts`.
- `flex: "none"` pills in a Row need an explicit `width` for Outlook
  (`email/width` warning) — badge pill 120px, brand chip 112px, text
  centred. Same rule applies to any future `flex: "none"` Column in Email.
- Canvas `flex` lesson: Row children default to flex 1 — pills stretch
  unless `flex: "none"` (plus an explicit width in Email).

**Final verification (30 Nov ~00:15 WIB):** `npm run typecheck` clean;
`npm run check` 4 designs 0 errors 0 warnings; `npm run render` all four
outputs (email.html+txt, report.pdf 2 pages, advisory.html, og-card.png
1200×630); `npm run preview` 7 client previews 0 errors 0 warnings.
Content verified: computed values present in outputs (High, score 7.0–8.9,
payout $5,000–$15,000, timeline sorted 11-14→11-25, PDF page 1 of 2);
screenshots viewed: og-card, advisory page, email, Gmail client preview.

Pick-independent groundwork for the Hyper Elements Template Challenge
(deadline 30 Nov 2026, 06:59 WIB). The user picked the Bug Bounty Report
Kit (see build notes above); the scaffold sections below record the
toolchain and commands the build used.

## PDF + image outputs (verified 30 Nov 2026 ~00:00 WIB)

- Optional peer deps installed (all three template ideas need PDF + image outputs): `@react-pdf/renderer@4.9.0`, `@resvg/resvg-js@2.6.2`, `satori@0.33.5` (from `@hyper-elements/react` peerDependencies).
- Verified end-to-end with temporary smoke designs (deleted after verifying): `<Document>` → `out/designs/smoke-doc.pdf` (valid 1-page PDF, 2,133 B); `<Canvas 1200×630>` → `out/designs/smoke-card.png` (valid PNG 1200×630). Final `npm run check` after cleanup: 2 designs, 0 errors, 0 warnings.
- **Canvas needs fonts supplied or it errors** (`image/font`: "give a font file in renderImage's fonts option"). Working pattern (same as official brands): pass `fonts={[{ family: "Inter", src: "https://hyperelements.dev/generated/gallery/assets/fonts/Inter-400.ttf", weight: 400, style: "normal" }, { family: "Inter", src: ".../Inter-700.ttf", weight: 700, style: "normal" }]}` on the `<Canvas>` — the CLI fetches them. The build agent should move this into the template's brand file (a `fonts` array) and reuse it for every Canvas design.

## Toolchain (verified on this VM, 29 Nov 2026 ~23:55 WIB)

- **Node:** v24.22.1
- **npm:** 10.9.4
- **@hyper-elements/react:** 0.5.2
- **@hyper-elements/cli:** 0.3.3
- **@hyper-elements/email-clients:** 0.5.3
- **react / react-dom:** 19.3.1
- **tsx:** 4.23.15 (dev, runs .tsx designs/scripts)
- **typescript:** 7.0.2 (dev, `npm run typecheck` only)

## Install commands used

```bash
mkdir -p ~/workspace/hyper-elements-template && cd ~/workspace/hyper-elements-template
npm init -y
npm install @hyper-elements/react react react-dom
npm install -D @hyper-elements/cli
npm install -D tsx typescript @hyper-elements/email-clients
```

Package names come from the official repo README
(https://github.com/hyper-elements/hyper-elements): library
`@hyper-elements/react`, CLI `@hyper-elements/cli`, email-client emulator
`@hyper-elements/email-clients`. The repo's own templates folder
(`templates/` in the cloned repo, kept at /tmp/hyper-elements-repo) was used
as the pattern reference: one shared theme + shared content component,
design files per root (`designs/email.tsx`, `designs/page.tsx`).

## Layout

```
hyper-elements-template/
  package.json          scripts: check / render / preview / outline / dev / typecheck
  tsconfig.json
  README.md             skeleton — fill in when the idea is picked
  SETUP.md              this file
  src/brand.ts          placeholder brand + defineTheme() — REPLACE on pick
  src/content.tsx       shared TemplateContent() — REPLACE on pick
  designs/email.tsx     <Email> root design (default export)
  designs/page.tsx      <Page> root design (default export, same content)
  out/                  generated output (gitignored)
```

## Verified OK

| Command | Result |
|---|---|
| `npm run check` | 2 designs: **0 errors, 0 warnings**, 0 skipped (info-level notes only: borderRadius square in classic Outlook, Button hover, 12px footer text under the 14px lint guidance) |
| `npm run render` | 2 designs: **0 errors** — `out/designs/email.html` (7,531 B, proper email HTML with Outlook VML namespaces), `out/designs/email.txt` (457 B), `out/designs/page.html` (3,480 B) |
| `npm run preview` | 1 design: **0 errors** — 7 email-client previews under `out/clients/designs/email/` (outlook, outlook-com, outlook-com.mac, gmail, gmail.mac, apple-mail, apple-mail.iphone) |
| `npm run outline` | Prints the laid-out design (widths + text) — works |

## Commands for the build agent

```bash
cd ~/workspace/hyper-elements-template
npm run check    # hyper-elements check designs/ — gate: fix errors, review warnings
npm run render   # hyper-elements render designs/ --out out
npm run preview  # hyper-elements preview designs/email.tsx --out out
npm run outline  # hyper-elements outline designs/email.tsx
npm run dev      # hyper-elements dev designs/ — live preview server on 127.0.0.1
npm run typecheck # tsc --noEmit -p tsconfig.json
```

## Notes / gotchas

- A design file is a module whose default export is a component rendering one
  root (`<Email>`, `<Page>`, `<Document>`, `<Canvas>`). The CLI finds designs
  by scanning folders (it skips `node_modules` and folders starting with `.`
  or `_`).
- Styles go in `style={{ ... }}`, never as props; no margins — use the
  parent's `gap`; root width is a prop (`<Email width={600}>`); text is
  elements, not raw HTML. See `node_modules/@hyper-elements/react/GUIDE.md`.
- Images: `src={{ src, width, height }}` with real dimensions; use
  `https://placehold.co/<w>x<h>/png?text=...` placeholders for images that
  don't exist yet (never invent a URL — it renders broken). `data:` URIs work
  in Page/Document/Canvas but Gmail hides them in Email.
- `render` for Document (PDF) and Canvas (PNG/SVG) needs the extra imports
  `@hyper-elements/react/pdf` and `@hyper-elements/react/image` plus their
  optional deps — not installed in this scaffold yet; add them if the picked
  template needs PDF/image outputs (see GUIDE.md "A Canvas as an image").
- No GitHub repo was created, nothing was signed in, nothing was submitted.
  Submission (parent agent's job, browser): public repo + star
  hyper-elements/hyper-elements + GitHub Discussion in Challenge Submissions.
