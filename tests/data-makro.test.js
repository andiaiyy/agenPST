const test = require("node:test");
const assert = require("node:assert/strict");

global.window = {};
require("../data-makro.js");
const M = window.PST_MAKRO_DATA;

const chartGroups = (t) => new Set((t.charts || []).map((c) => c.group || "Grafik"));

test("infoGrafik: setiap grup cocok dengan grup grafik di bagiannya", () => {
  for (const t of M.topik) {
    const groups = chartGroups(t);
    for (const info of t.infoGrafik || []) {
      assert.ok(groups.has(info.grup), `${t.id}: grup "${info.grup}" tidak ada di grafik (nama grup berubah?)`);
    }
  }
});

test("infoGrafik: satu entri per grup", () => {
  for (const t of M.topik) {
    const names = (t.infoGrafik || []).map((x) => x.grup);
    assert.equal(new Set(names).size, names.length, `${t.id}: grup ganda di infoGrafik`);
  }
});

test("infoGrafik: tabel dan catatan berupa daftar teks", () => {
  for (const t of M.topik) {
    for (const info of t.infoGrafik || []) {
      for (const key of ["tabel", "catatan"]) {
        assert.ok(Array.isArray(info[key]), `${t.id} / ${info.grup}: "${key}" harus daftar`);
        info[key].forEach((s) => assert.equal(typeof s, "string", `${t.id} / ${info.grup}: isi "${key}" harus teks`));
      }
    }
  }
});

test("sumber: setiap bagian punya sumber sensus/survei", () => {
  for (const t of M.topik) {
    assert.ok(Array.isArray(t.sumberSurvei) && t.sumberSurvei.length, `${t.id}: sumberSurvei kosong`);
    assert.ok(Array.isArray(t.catatanUmum || []), `${t.id}: catatanUmum harus daftar`);
  }
});
