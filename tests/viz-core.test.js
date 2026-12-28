const test = require("node:test");
const assert = require("node:assert/strict");
const V = require("../viz-core.js");

const series = (label, data, extra = {}) => ({ label, data, ...extra });
const years = (n) => Array.from({ length: n }, (_, i) => String(2020 + i));

test("form: column with one series is columns", () => {
  assert.equal(V.form({ kind: "bar", labels: years(3), datasets: [series("a", [1, 2, 3])] }), "columns");
});
test("form: signed column is diverging", () => {
  assert.equal(V.form({ kind: "bar", signed: true, labels: years(2), datasets: [series("a", [1, -2])] }), "diverging");
});
test("form: stacked column is stacked", () => {
  assert.equal(V.form({ kind: "bar", stacked: true, labels: years(2), datasets: [series("L", [1, 2]), series("P", [1, 2])] }), "stacked");
});
test("form: several unstacked columns is compare", () => {
  assert.equal(V.form({ kind: "bar", labels: years(2), datasets: [series("ADHB", [1, 2]), series("ADHK", [1, 2])] }), "compare");
});
test("form: line is lines", () => {
  assert.equal(V.form({ kind: "line", labels: years(2), datasets: [series("a", [1, 2])] }), "lines");
});
test("form: horizontal bar is ranked, signed one is hdiverging", () => {
  assert.equal(V.form({ kind: "hbar", labels: ["x", "y"], datasets: [series("a", [1, 2])] }), "ranked");
  assert.equal(V.form({ kind: "hbar", signed: true, labels: ["x", "y"], datasets: [series("a", [1, -2])] }), "hdiverging");
});
test("form: tile and pyramid pass through", () => {
  assert.equal(V.form({ kind: "tile", labels: ["2019", "2024"], datasets: [series("a", [1, 2])] }), "tile");
  assert.equal(V.form({ kind: "pyramid", labels: ["0-4"], datasets: [series("L", [1]), series("P", [1])] }), "pyramid");
});

test("mainIndex: picks Total/Gabungan/Umum, else first", () => {
  assert.equal(V.mainIndex({ datasets: [series("Laki-laki", []), series("Perempuan", []), series("Total", [])] }), 2);
  assert.equal(V.mainIndex({ datasets: [series("Hotel berbintang", []), series("Gabungan", [])] }), 1);
  assert.equal(V.mainIndex({ datasets: [series("ADHB", []), series("ADHK", [])] }), 0);
});

test("headline: percent metric that fell, better down, is a good drop in poin", () => {
  const h = V.headline({ kind: "line", unit: "%", better: "down", labels: years(3), datasets: [series("P0", [8.5, 8.1, 7.9])] });
  assert.equal(h.value, 7.9);
  assert.equal(h.prevValue, 8.1);
  assert.equal(h.label, "2022");
  assert.equal(h.prevLabel, "2021");
  assert.ok(Math.abs(h.delta - -0.2) < 1e-9);
  assert.equal(h.deltaKind, "poin");
  assert.equal(h.dir, "down");
  assert.equal(h.tone, "good");
});
test("headline: amount without better is a relative change with neutral tone", () => {
  const h = V.headline({ kind: "bar", unit: "orang", labels: years(2), datasets: [series("a", [100, 110])] });
  assert.ok(Math.abs(h.delta - 10) < 1e-9);
  assert.equal(h.deltaKind, "pct");
  assert.equal(h.dir, "up");
  assert.equal(h.tone, "neutral");
});
test("headline: rise on a better-down metric is bad", () => {
  const h = V.headline({ kind: "line", unit: "%", better: "down", labels: years(2), datasets: [series("TPT", [2, 3])] });
  assert.equal(h.tone, "bad");
});
test("headline: tahun and hari deltas stay in their own unit", () => {
  assert.equal(V.headline({ kind: "line", unit: "tahun", labels: years(2), datasets: [series("UHH", [70, 70.5])] }).deltaKind, "unit");
  assert.equal(V.headline({ kind: "bar", unit: "hari", labels: years(2), datasets: [series("a", [1, 2])] }).deltaKind, "unit");
});
test("headline: index without unit is in poin", () => {
  assert.equal(V.headline({ kind: "line", labels: years(2), datasets: [series("IPM", [70, 71])] }).deltaKind, "poin");
});
test("headline: stacked sums the series", () => {
  const h = V.headline({ kind: "bar", stacked: true, unit: "orang", labels: years(2), datasets: [series("L", [10, 20]), series("P", [5, 6])] });
  assert.equal(h.value, 26);
  assert.equal(h.prevValue, 15);
});
test("headline: main series ending in null uses its last non-null value", () => {
  const h = V.headline({
    kind: "bar", unit: "%", labels: years(4),
    datasets: [series("Laki-laki", [1, 2, 3, null]), series("Total", [4, 3, null, 2.4])],
  });
  assert.equal(h.value, 2.4);
  assert.equal(h.label, "2023");
  assert.equal(h.prevValue, 3);
  assert.equal(h.prevLabel, "2021");
});
test("headline: previous value 0 on a relative delta gives no delta", () => {
  const h = V.headline({ kind: "bar", unit: "orang", labels: years(2), datasets: [series("a", [0, 5])] });
  assert.equal(h.value, 5);
  assert.equal(h.delta, null);
});
test("headline: single value has no delta", () => {
  const h = V.headline({ kind: "bar", unit: "orang", labels: years(1), datasets: [series("a", [5])] });
  assert.equal(h.value, 5);
  assert.equal(h.delta, null);
});
test("headline: equal values are flat and neutral", () => {
  const h = V.headline({ kind: "line", unit: "%", better: "up", labels: years(2), datasets: [series("a", [5, 5])] });
  assert.equal(h.dir, "flat");
  assert.equal(h.tone, "neutral");
});
test("headline: none for headline:false, ranked, hdiverging, pyramid, lines over 6 series", () => {
  const one = [series("a", [1, 2])];
  assert.equal(V.headline({ kind: "bar", headline: false, labels: years(2), datasets: one }), null);
  assert.equal(V.headline({ kind: "hbar", labels: ["x", "y"], datasets: one }), null);
  assert.equal(V.headline({ kind: "hbar", signed: true, labels: ["x", "y"], datasets: one }), null);
  assert.equal(V.headline({ kind: "pyramid", labels: ["x", "y"], datasets: [series("L", [1, 2]), series("P", [1, 2])] }), null);
  const seven = Array.from({ length: 7 }, (_, i) => series("s" + i, [1, 2]));
  assert.equal(V.headline({ kind: "line", labels: years(2), datasets: seven }), null);
});
test("headline: tile compares last with first", () => {
  const h = V.headline({ kind: "tile", unit: "hektare", better: "up", labels: ["2019", "2024"], datasets: [series("a", [49000, 47000])] });
  assert.equal(h.value, 47000);
  assert.equal(h.prevLabel, "2019");
  assert.equal(h.deltaKind, "pct");
  assert.equal(h.tone, "bad");
});

test("average: ignores nulls", () => {
  assert.equal(V.average([1, null, 3]), 2);
  assert.equal(V.average([null]), null);
});

test("order: descending by dataset, nulls last", () => {
  const spec = { labels: ["a", "b", "c", "d"], datasets: [series("x", [2, null, 5, 1])] };
  assert.deepEqual(V.order(spec, 0), [2, 0, 3, 1]);
});
test("order: aggregate row PDRB or Umum stays first", () => {
  const spec = { labels: ["PDRB", "a", "b"], datasets: [series("x", [1, 3, 9])] };
  assert.deepEqual(V.order(spec, 0), [0, 2, 1]);
  const spec2 = { labels: ["Umum", "a", "b"], datasets: [series("x", [1, 3, 9])] };
  assert.deepEqual(V.order(spec2, 0), [0, 2, 1]);
});
test("order: sort false keeps the natural order", () => {
  const spec = { sort: false, labels: ["75+", "70-74", "65-69"], datasets: [series("x", [1, 9, 3])] };
  assert.deepEqual(V.order(spec, 0), [0, 1, 2]);
});

test("deltaText: poin uses the chart decimals and Indonesian comma", () => {
  assert.equal(V.deltaText({ delta: -0.35, deltaKind: "poin", dir: "down" }, { decimals: 2 }), "↓ 0,35 poin");
});
test("deltaText: relative change has one decimal and a percent sign", () => {
  assert.equal(V.deltaText({ delta: 13.4317, deltaKind: "pct", dir: "up" }, { decimals: 0 }), "↑ 13,4%");
});
test("deltaText: own unit is spelled out", () => {
  assert.equal(V.deltaText({ delta: 0.21, deltaKind: "unit", dir: "up" }, { decimals: 2, unit: "tahun" }), "↑ 0,21 tahun");
});
test("deltaText: flat says tetap, missing delta gives empty text", () => {
  assert.equal(V.deltaText({ delta: 0, deltaKind: "poin", dir: "flat" }, { decimals: 2 }), "→ tetap");
  assert.equal(V.deltaText({ delta: null, deltaKind: "pct", dir: "flat" }, { decimals: 2 }), "");
});
test("deltaText: thousands use a dot", () => {
  assert.equal(V.deltaText({ delta: 1234.5, deltaKind: "unit", dir: "up" }, { decimals: 1, unit: "hari" }), "↑ 1.234,5 hari");
});

test("headline: quarterly series compares with the same quarter a year earlier", () => {
  const labels = ["I·24", "II·24", "III·24", "IV·24", "I·25", "II·25", "III·25", "IV·25"];
  const h = V.headline({ kind: "bar", unit: "miliar Rp", better: "up", labels, datasets: [series("a", [10, 11, 12, 11, 11, 12, 14, 12])] });
  assert.equal(h.prevLabel, "IV·24");
  assert.equal(h.prevValue, 11);
  assert.equal(h.dir, "up");
  assert.equal(h.tone, "good");
});
test("headline: quarterly series without a year-ago quarter compares with the previous one, neutral", () => {
  const h = V.headline({ kind: "bar", unit: "miliar Rp", better: "up", labels: ["TW I", "TW II", "TW III"], datasets: [series("a", [10, 12, 11])] });
  assert.equal(h.prevLabel, "TW II");
  assert.equal(h.dir, "down");
  assert.equal(h.tone, "neutral");
});
test("headline: quarterly growth rates (signed) still compare with the previous period", () => {
  const labels = ["I·24", "II·24", "III·24", "IV·24", "I·25"];
  const h = V.headline({ kind: "bar", signed: true, unit: "%", better: "up", labels, datasets: [series("q", [1, 2, 3, -1, 2])] });
  assert.equal(h.prevLabel, "IV·24");
});

const sectorSpec = () => ({
  kind: "hbar",
  trend: true,
  headline: false,
  unit: "miliar Rp",
  decimals: 2,
  better: "up",
  labels: ["Pertanian", "Industri"],
  datasets: [series("2023", [10, 3]), series("2024", [12, 4]), series("2025", [15, 5])],
});
test("rowSeries: one ranked row becomes a series over the periods", () => {
  const r = V.rowSeries(sectorSpec(), 1);
  assert.deepEqual(r.labels, ["2023", "2024", "2025"]);
  assert.equal(r.datasets.length, 1);
  assert.equal(r.datasets[0].label, "Industri");
  assert.deepEqual(r.datasets[0].data, [3, 4, 5]);
});
test("rowSeries: the row gets its own change from the headline rules", () => {
  const r = V.rowSeries(sectorSpec(), 1);
  const h = V.headline(r);
  assert.equal(h.value, 5);
  assert.equal(h.prevLabel, "2024");
  assert.equal(h.tone, "good");
  assert.equal(V.deltaText(h, r), "↑ 25,0%");
});
test("sparkPoints: spreads values across the width, highest value at the top", () => {
  assert.deepEqual(V.sparkPoints([1, 3, 2], 100, 20, 2), [[2, 18], [50, 2], [98, 10]]);
});
test("sparkPoints: a flat row sits in the middle", () => {
  assert.deepEqual(V.sparkPoints([5, 5], 10, 20, 0), [[0, 10], [10, 10]]);
});
test("sparkPoints: missing values stay null, fewer than two numbers gives no line", () => {
  assert.deepEqual(V.sparkPoints([1, null, 3], 100, 20, 0), [[0, 20], null, [100, 0]]);
  assert.deepEqual(V.sparkPoints([null, 4], 100, 20, 0), []);
});
