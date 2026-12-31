const test = require("node:test");
const assert = require("node:assert/strict");

global.window = global;
require("../data-makro.js");
const charts = global.PST_MAKRO_DATA.topik.flatMap((t) => t.charts || []);
const chart = (id) => charts.find((c) => c.id === id);
const last = (c, label) => {
  const ds = c.datasets.find((d) => d.label === label);
  return ds.data[ds.data.length - 1];
};

test("ch-08-013: Oktober 2026 memakai y-on-y BRS No. 14/11/7311 (Tabel 1)", () => {
  const c = chart("ch-08-013");
  assert.equal(c.labels.at(-1), "Okt");
  assert.equal(last(c, "Umum"), 3.63);
  assert.equal(last(c, "Makanan, minuman & tembakau"), 6.9);
  assert.equal(last(c, "Perumahan, air, listrik & BBRT"), 1.19);
  assert.equal(last(c, "Perawatan pribadi & jasa lainnya"), 3.73);
  assert.equal(last(c, "Transportasi"), 2.15);
  assert.doesNotMatch(c.note || "", /y-to-d/);
});

test("ch-08-012: tingkat inflasi per kelompok tetap sampai Oktober (tanpa perkiraan November)", () => {
  const c = chart("ch-08-012");
  assert.deepEqual(c.datasets.map((d) => d.label), ["Okt 2026"]);
});

test("ch-08-017: andil y-on-y per kelompok November 2026 (BRS No. 16/12/7311)", () => {
  const c = chart("ch-08-017");
  assert.ok(c, "grafik andil per kelompok belum ada");
  assert.equal(c.title, "Andil inflasi y-on-y per kelompok, November 2026");
  assert.equal(c.unit, "persen poin");
  const v = Object.fromEntries(c.labels.map((l, i) => [l, c.datasets[0].data[i]]));
  assert.equal(v["Umum"], 3.47);
  assert.equal(v["Makanan, minuman & tembakau"], 2.61);
  assert.equal(v["Transportasi"], 0.25);
  assert.equal(v["Kesehatan"], 0.01);
  const kelompok = c.labels.filter((l) => l !== "Umum").reduce((s, l) => s + v[l], 0);
  assert.ok(Math.abs(kelompok - 3.47) < 0.005, `jumlah andil kelompok ${kelompok}`);
  assert.equal(c.labels.length, 12);
});
