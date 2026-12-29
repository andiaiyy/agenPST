const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

global.window = {};
require("../data-makro.js");
require("../data-interpretasi.js");
const M = window.PST_MAKRO_DATA;
const T = window.PST_MAKRO_TAFSIR;
const root = path.join(__dirname, "..");

const chartIds = M.topik.flatMap((t) => (t.charts || []).map((c) => c.id));

test("interpretasi: setiap grafik punya entri", () => {
  const missing = chartIds.filter((id) => !T.charts[id]);
  assert.deepEqual(missing, [], "grafik tanpa interpretasi");
});

test("interpretasi: tidak ada entri untuk grafik yang tidak ada", () => {
  const extra = Object.keys(T.charts).filter((id) => !chartIds.includes(id));
  assert.deepEqual(extra, [], "id interpretasi tanpa grafik (id grafik berubah?)");
});

test("interpretasi: arti dan tafsir berisi teks, sumber merujuk daftar sumber", () => {
  for (const [id, e] of Object.entries(T.charts)) {
    assert.ok(typeof e.arti === "string" && e.arti.trim().length > 20, `${id}: arti kosong`);
    assert.ok(typeof e.tafsir === "string" && e.tafsir.trim().length > 30, `${id}: tafsir kosong`);
    assert.ok(Array.isArray(e.src) && e.src.length > 0, `${id}: sumber kosong`);
    for (const s of e.src) assert.ok(T.sumber[s], `${id}: kode sumber "${s}" tidak dikenal`);
  }
});

test("interpretasi: dimuat di index.html sebelum app.js", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const a = html.indexOf('<script src="data-interpretasi.js">');
  const b = html.indexOf('<script src="app.js">');
  assert.ok(a > -1, "index.html tidak memuat data-interpretasi.js");
  assert.ok(a < b, "data-interpretasi.js harus dimuat sebelum app.js");
});

test("interpretasi: ikut di-upload ke Vercel", () => {
  const ignore = fs.readFileSync(path.join(root, ".vercelignore"), "utf8").split(/\r?\n/);
  assert.ok(ignore.includes("!data-interpretasi.js"), ".vercelignore belum mengizinkan data-interpretasi.js");
});
