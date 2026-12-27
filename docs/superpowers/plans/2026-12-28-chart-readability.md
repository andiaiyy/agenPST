# Chart Readability + Expand Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every Cheat Sheet card shows its headline figure and uses the chart form that fits its metric, and every card can be expanded.

**Architecture:** Pure decisions (which form, main series, headline/delta, average, sort order) live in a new `viz-core.js` exposed as `window.PSTViz` and tested with `node --test`. `app.js` asks `PSTViz.form(spec)` and renders: HTML for headline, ranked list and tile; Chart.js for the rest via one extracted `createMakroChart(spec, canvas, topic, opts)` that both the cards and the expand dialog use.

**Tech Stack:** Vanilla JS (no build), Chart.js 4.6.4 + chartjs-plugin-zoom 2.2.0 (vendor/), Node 24 test runner.

**Spec:** `docs/superpowers/specs/2026-12-28-chart-readability-design.md`

## Global Constraints

- No build step; scripts load in order `vendor/chart.umd.js`, `vendor/hammer.min.js`, `vendor/chartjs-plugin-zoom.min.js`, `data.js`, `data-makro.js`, `viz-core.js`, `app.js`.
- `.vercelignore` is an allowlist: add `!viz-core.js`; `tests/` and `docs/` stay undeployed.
- Never mutate `spec.labels` / `dataset.data` order for display (Edit panel + Excel use them); sort via index arrays.
- Numbers formatted with existing `formatNumberId(value, decimals)` (Indonesian separators).
- Delta copy: `↑ 0,31 poin vs 2024`, `↓ 2,4% vs 2024`, `→ 0 poin vs 2024`; arrow + text always present.
- Commit + push to `main` after each task (user's standing preference); no Claude attribution.

## Review Focus

- Main series ends in null (TPT 2026 only Total): headline uses latest non-null of the main series, delta vs its previous non-null. → test in Task 1.
- Previous value 0 or missing for a relative delta: no "Infinity%"; show value without delta. → test in Task 1.
- A browser with saved Edit-panel data for a chart: headline/list recompute from edited spec after Save. → manual check in Task 6.
- Theme switch while expand dialog is open: dialog chart re-renders in the new theme or closes cleanly, no orphan Chart instances. → manual check in Task 5.
- Print: ranked lists and tiles print; ↗ and download buttons hidden. → manual check in Task 6.

---

### Task 1: viz-core.js decisions

**Files:** Create `viz-core.js`, `tests/viz-core.test.js`; Modify `index.html`, `.vercelignore`

**Interfaces (Produces, on `window.PSTViz` and `module.exports`):**
- `form(spec) -> "columns"|"diverging"|"stacked"|"compare"|"lines"|"ranked"|"hdiverging"|"tile"|"pyramid"`
- `mainIndex(spec) -> number` (dataset labelled /^(total|gabungan|umum)$/i, else 0)
- `headline(spec) -> null | { value, prevValue, label, prevLabel, delta, deltaKind: "poin"|"pct"|"unit", dir: "up"|"down"|"flat", tone: "good"|"bad"|"neutral" }`
- `average(values) -> number|null` (ignores null)
- `order(spec, byDataset) -> number[]` (indices, desc by `byDataset`'s values, nulls last; label 0 pinned first when it matches /^(PDRB|Umum)$/; identity when `spec.sort === false`)

- [ ] Step 1: tests — `form`: bar 1 series → columns; bar signed → diverging; bar stacked → stacked; bar 2 series → compare; line → lines; hbar → ranked; hbar signed → hdiverging; tile → tile. `headline` for P0 `[..., 8.1, 7.9]`, unit `%`, better down → delta -0.2, deltaKind poin, dir down, tone good; amounts `[100, 110]` unit `orang` → delta 10 (pct), tone neutral without `better`; stacked sums series; main series `[.., 3, null]` uses 3 vs its previous; prev 0 with pct → delta null; `headline:false`, ranked, hdiverging, pyramid, lines with > 6 series → null; tile `[49000, 47000]` → value 47000, delta pct. `order` pins "PDRB", honours `sort:false`.
- [ ] Step 2: `node --test tests/` fails (module missing).
- [ ] Step 3: implement; UMD-style footer exporting to `window.PSTViz` / `module.exports`. deltaKind: poin for unit `%`, `persen poin`, `indeks`, `""`/missing; unit for `tahun`, `hari`; pct otherwise. Flat when |delta| < 1e-9.
- [ ] Step 4: tests pass; add script tag + `.vercelignore`; commit + push.

### Task 2: Data markers

**Files:** Modify `data-makro.js`

- [ ] Step 1: add `better`, `kind`, `sort`, `headline` exactly as listed in the spec's "Data markers"; in 03-001/03-002/09-003 the Total/Gabungan series stays where it is (`mainIndex` finds it).
- [ ] Step 2: verify with a node one-liner that every chart id still loads, kinds counted, and `PSTViz.form` covers all 142 without "unknown".
- [ ] Step 3: commit + push.

### Task 3: Card shell — headline, ranked list, tile, expand button

**Files:** Modify `app.js` (`makroTopicBodyHtml`), `style.css`

**Produces:** `vizHeadlineHtml(spec) -> string`, `vizRankedHtml(spec, opts?) -> string`, `vizTileHtml(spec) -> string`; card button `<button class="viz-x" data-expand-chart="{id}" aria-label="Perbesar grafik {title}">`.

- [ ] Step 1: headline row under the title: value (large, proportional figures), unit, delta chip (`.is-good` green, `.is-bad` red, `.is-neutral` muted) + "vs {prevLabel}".
- [ ] Step 2: ranked list: rows sorted by `PSTViz.order(spec, last)`; name + value of latest period; bar width = value / max of latest; previous period as thin grey bar; row `title` lists every period. No canvas for ranked/tile.
- [ ] Step 3: tile: headline only, plus "{prevLabel}: {prevValue}" line.
- [ ] Step 4: screenshot sections 03, 05, 07, 10 (light + dark); commit + push.

### Task 4: Canvas forms

**Files:** Modify `app.js` (`renderMakroCharts` → extracted `createMakroChart`, `makroMinimalLine`, `makroValueLabelPlugin`)

**Produces:** `createMakroChart(spec, canvas, topic, { expanded: boolean }) -> Chart`.

- [ ] Step 1: extract `buildChart` into `createMakroChart`; cards call it; behaviour unchanged (screenshot 05 before/after).
- [ ] Step 2: columns — dotted average line + "Rata-rata" tag at left when >= 4 points.
- [ ] Step 3: compare — dataset `mainIndex` accent, others `pal.mute`; legend chips.
- [ ] Step 4: lines — all line charts use the minimal style; main = `mainIndex`; <= 6 series: end labels (name + value; single series value only) de-overlapped >= 13px, legend chips (main filled ink, others hollow grey), tooltip shows all series; > 6 unchanged.
- [ ] Step 5: hdiverging — display order from `PSTViz.order(spec, last)`, latest dataset signed colours, earlier datasets grey, value labels on latest only.
- [ ] Step 6: screenshot 01, 03, 05, 06, 07, 08 light + dark; commit + push.

### Task 5: Expand dialog

**Files:** Modify `app.js`, `style.css`

- [ ] Step 1: `openVizExpand(spec, topic, originBtn)`: dialog (role=dialog, aria-modal, labelled by title) with headline, large canvas via `createMakroChart(..., { expanded: true })` (value labels on, zoom on, height 70vh) or ranked list/tile HTML, and a "Tabel data" table (labels × datasets). Close on Esc/✕/backdrop; focus ✕ on open, return to origin on close; destroy its Chart on close; body scroll locked; full screen at <= 640px.
- [ ] Step 2: theme switch while open re-renders the dialog chart.
- [ ] Step 3: headless check: open, Esc closes, focus returns, no Chart left (`Chart.instances` count back); commit + push.

### Task 6: Verification pass

- [ ] Step 1: `node --test tests/`; screenshot every section light + dark at 1280px and 390px; fix collisions.
- [ ] Step 2: Edit panel: change a value, Save → headline changes; Reset → back.
- [ ] Step 3: print preview (emulate print media) shows lists/tiles, hides buttons.
- [ ] Step 4: commit + push; confirm Vercel status success and live files.
