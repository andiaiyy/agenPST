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

// Sensus/survei sumber per indikator (dokumen "Sumber Indikator Makro.docx")
test("sensus/survei sumber: setiap grafik punya kegiatan statistik dan periode rilis", () => {
  assert.equal(typeof T.sumberData, "function", "PST_MAKRO_TAFSIR.sumberData belum ada");
  for (const id of chartIds) {
    const d = T.sumberData(id);
    assert.ok(d && typeof d.nama === "string" && d.nama.length > 10, `${id}: kegiatan sumber kosong`);
    assert.ok(typeof d.rilis === "string" && d.rilis.length > 3, `${id}: periode rilis kosong`);
    assert.ok(Array.isArray(d.catatan), `${id}: catatan harus array`);
  }
});

test("sensus/survei sumber: indikator dalam satu bagian bisa berbeda sumber", () => {
  const nama = (id) => T.sumberData(id).nama;
  assert.match(nama("ch-01-001"), /SP2020/);
  assert.match(nama("ch-03-001"), /Sakernas/);
  assert.match(nama("ch-04-003"), /kependudukan/i); // UHH
  assert.match(nama("ch-04-005"), /Susenas/); // RLS
  assert.match(nama("ch-08-001"), /Survei Harga Konsumen/);
  assert.match(nama("ch-09-001"), /Dinas Pariwisata/); // kunjungan wisatawan
  assert.match(nama("ch-09-003"), /Penghunian Kamar/); // TPK hotel
  assert.match(nama("ch-10-001"), /Kerangka Sampel Area/);
  assert.match(nama("ch-10-004"), /ATR\/BPN/); // lahan baku sawah
});

test("sensus/survei sumber: catatan teknis ikut ke indikator yang relevan", () => {
  const cat = (id) => T.sumberData(id).catatan.join(" ");
  assert.match(cat("ch-01-002"), /SP2010/); // cara hitung LPP
  assert.match(cat("ch-01-003"), /4\.567,36/); // perubahan luas wilayah
  assert.match(cat("ch-08-003"), /tahun dasar/i);
  assert.match(cat("ch-06-007"), /q-to-q/);
  assert.match(cat("ch-05-001"), /angka sangat sementara/);
  assert.equal(cat("ch-03-001").includes("belum tersedia"), false, "catatan TPT/TPAK JK 2026 sudah usang");
});

test("sumber: setiap rujukan (kecuali angka grafik) punya tautan ke halaman BPS", () => {
  assert.ok(T.tautan, "PST_MAKRO_TAFSIR.tautan belum ada");
  for (const key of Object.keys(T.sumber)) {
    if (key === "DATA") continue;
    assert.match(T.tautan[key] || "", /^https:\/\/[a-z.]*bps\.go\.id\//, `${key}: tautan kosong atau bukan situs BPS`);
  }
  for (const key of Object.keys(T.tautan)) assert.ok(T.sumber[key], `tautan untuk kode sumber tak dikenal: ${key}`);
});
