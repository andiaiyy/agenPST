# Cheat Sheet charts: form-per-metric + expand

Date: 2026-12-28 · Status: approved in chat (keep one card per metric; rest as proposed)

## Intent

PST staff read numbers off the Cheat Sheet Indikator Makro while serving visitors. Today every card is a bare chart (90 column, 28 horizontal bar, 23 line, 1 pyramid; 142 total) and the latest figure has to be read off the plot. Goal: each card answers "what is the number now, and which way did it move" at a glance, using the chart form that fits the metric, in the style of the reference dashboard the user shared (headline number + "vs last period" delta, ranked progress lists, dark-vs-grey comparison lines). Every card also gets an expand button that opens it large.

## Goals

- Headline on every time-series card: latest value + change vs the previous period.
- Each chart drawn in the form that fits its metric (table below).
- Expand (↗) on every card: large view, all labels, zoom, data table; Esc/✕ closes; full screen on phones.

## Non-goals

- Merging cards. One card per metric stays (user decision).
- Changing any number, label text, grouping, section order, or the Excel download format.
- New data or new sections.

## Anti-goals

- A number that becomes harder to find than today (e.g. dropping a quarter from view without it being one tap away).
- Color as the only carrier of meaning (delta arrows + text always present).
- Breaking the Edit Data panel, theme switching, print, or the PDRB zoom chart.

## Approaches considered

1. **Derive the form from each chart's data shape, plus a few markers in the data file** (picked). The renderer already knows kind, dataset count, signed, stacked. Most forms follow automatically; data gets only `better`, a handful of `kind` changes, `sort: false`, `headline: false`.
2. Add an explicit `form` field to all 142 specs. Most explicit, but 142 hand edits for information the data already carries, and new charts would need it too.
3. Rebuild the cheat sheet on a dashboard library. Throws away the working renderer, Edit panel and Excel export.

## Form per metric (the rules the renderer applies)

| Data shape | Form |
|---|---|
| Column, 1 series, not signed (totals over years: penduduk, produksi padi) | Columns, latest highlighted, dotted average line with a "Rata-rata" tag (>= 4 points) |
| Column, signed (growth q-to-q, y-on-y, LPE, m-to-m) | Diverging columns (blue up, orange down), as now |
| Column, several series, stacked (L+P, Primer/Sekunder/Tersier) | Stacked, as now; headline = sum |
| Column, several series, not stacked, not signed (ADHB vs ADHK, tamu asing vs domestik) | Compare: first series accent, others solid grey, legend chips |
| Line (any) | Minimal line style (the PDRB-17 style): main series ink, others grey, smooth, no dots, hover highlights nearest line. <= 6 series: end labels (name + value, de-overlapped) and all-series tooltip. > 6: only the active line labeled |
| Horizontal bar, not signed (shares/rankings: distribusi per kategori, komposisi) | Ranked list (HTML): name + value over a thin bar, largest first. With several periods: latest period solid, previous period thin grey bar under it; all periods in the row tooltip and in the expanded table |
| Horizontal bar, signed (growth per kategori, andil inflasi) | Diverging bars sorted by the latest period, aggregate row ("PDRB", "Umum") pinned on top. With several periods: latest colored, earlier grey, value labels on the latest only |
| Two values only (luas lahan baku sawah 2019 vs 2024) | Number tile, no chart |
| Pyramid | As now |

Main series for the headline/emphasis: the dataset labelled Total/Gabungan/Umum if any, else the first.

### Headline

- Value: latest non-null value of the main series (sum of series for stacked), formatted with the chart's decimals and unit.
- Delta vs the previous non-null period of the same series: in **poin** for `%`, `persen poin`, indices (no unit / `indeks`); in the chart's own unit for `tahun`, `hari`; otherwise relative **%**. Text: "↑ 0,31 poin vs 2024".
- Color: green when the move is good, red when bad, grey when neutral, from a per-chart `better: "up" | "down"` (absent = neutral). Arrow + text always shown.
- Not shown on: ranked lists, horizontal diverging lists, pyramid, lines with > 6 series, share/distribution charts and the per-year m-to-m small multiples (`headline: false`).

### Data markers to add (data-makro.js)

- `better: "down"`: P0, jumlah miskin, P1, P2, Gini, TPT, pengangguran, rasio ketergantungan, IKG, all inflation charts.
- `better: "up"`: IPM and components, IPG, IDG, TPAK, bekerja, LPE/PDRB levels and growth, PDRB per kapita, wisatawan, TPK, padi/beras/luas panen, lahan sawah.
- `kind: "line"`: TPT (03-001), TPAK (03-002), TPK hotel (09-003).
- `kind: "tile"`: luas lahan baku sawah (10-004).
- `sort: false`: total per kelompok umur (01-007, natural age order).
- `headline: false`: 06-005, 06-006, 06-023, 08-006..08-011.

## Expand

- ↗ button next to the download button on every card (always visible, 26px, keyboard reachable).
- Opens a dialog (reuse the Edit panel's backdrop/morph pattern): title, unit, headline, the chart rebuilt large (value labels on, zoom on for canvas charts), and a "Tabel data" section listing labels × series.
- Esc, ✕ or backdrop click closes; focus moves to ✕ on open and back to the ↗ button on close; page scroll locked while open.
- Phones (<= 640px): full screen.

## Constraints

- Static site, no build step; Chart.js 4.6.4 + zoom plugin are self-hosted in `vendor/`.
- Any new file served by the site must be added to `.vercelignore`.
- Edits saved in the browser are keyed by chart id and keep their own labels/data; render-time sorting must not change stored data or Excel output.

## Builder's calls (not discussed, decided here)

- Comparison series use solid grey, not hatching (texture adds noise; dataviz guidance).
- Pure logic (headline/delta, average, sort order, main-series pick) goes in a new `viz-core.js` with Node tests (`node --test`), loaded before `app.js`; tests are not deployed.
- Card canvas heights unchanged; the headline adds its own row above the plot.
- Inflation `better: "down"` even though very low inflation is not always good: matches how the cheat sheet is read at the desk.
