const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function load() {
  const src = fs.readFileSync(path.join(__dirname, "../tools/buku-tamu-apps-script.gs"), "utf8");
  const ctx = {
    Utilities: {
      formatDate: (d, tz, fmt) => {
        const p = Object.fromEntries(
          new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
            .formatToParts(d)
            .map((x) => [x.type, x.value])
        );
        return fmt.replace("yyyy", p.year).replace("MM", p.month).replace("dd", p.day).replace("HH", p.hour).replace("mm", p.minute).replace("ss", p.second);
      },
    },
  };
  vm.runInNewContext(src, ctx);
  return ctx;
}

function fakeStore() {
  const rows = [];
  return {
    data: rows,
    rows: () => rows.map((r) => ({ ...r })),
    append: (r) => rows.push({ ...r }),
    update: (id, patch) => {
      const r = rows.find((x) => x.id === id);
      if (!r) return false;
      Object.assign(r, patch);
      return true;
    },
  };
}

const guest = { nama: "Andi", hp: "+6285166077311", instansi: "Unhas", dicari: "Penduduk 2025", jk: "Laki-laki", pekerjaan: "", tujuan: "" };
const service = { layanan: "Konsultasi statistik", kanal: "Datang langsung", statusData: "Belum diperoleh", petugas: "Ryanda", catatan: "" };
const props = (iso = "2026-12-31T02:00:00Z") => ({ pin: "1234", now: new Date(iso) });

test("tambah dua kali dengan id sama: satu baris, kedua duplicate", () => {
  const g = load(), s = fakeStore();
  assert.equal(g.handleRequest_({ action: "tambah", id: "x1", data: guest }, s, props()).ok, true);
  const r2 = g.handleRequest_({ action: "tambah", id: "x1", data: guest }, s, props());
  assert.equal(r2.ok, true);
  assert.equal(r2.duplicate, true);
  assert.equal(s.data.length, 1);
  assert.equal(s.data[0].status, "Menunggu");
});

test("hp_trap terisi: tidak disimpan", () => {
  const g = load(), s = fakeStore();
  assert.equal(g.handleRequest_({ action: "tambah", id: "x2", data: guest, hp_trap: "bot" }, s, props()).ok, true);
  assert.equal(s.data.length, 0);
});

test("isian diawali = disimpan sebagai teks", () => {
  const g = load(), s = fakeStore();
  g.handleRequest_({ action: "tambah", id: "x3", data: { ...guest, nama: "=HYPERLINK(1)", instansi: "+62", dicari: "-1", hp: "@x" } }, s, props());
  assert.equal(s.data[0].nama, "'=HYPERLINK(1)");
  assert.equal(s.data[0].instansi, "'+62");
  assert.equal(s.data[0].dicari, "'-1");
});

test("daftar dengan PIN salah: error tanpa tamu", () => {
  const g = load(), s = fakeStore();
  g.handleRequest_({ action: "tambah", id: "x4", data: guest }, s, props());
  const r = g.handleRequest_({ action: "daftar", pin: "0000" }, s, props());
  assert.equal(r.ok, false);
  assert.equal(r.error, "PIN salah");
  assert.equal("tamu" in r, false);
  assert.equal(g.handleRequest_({ action: "daftar" }, s, props()).error, "PIN salah");
});

test("tanggal memakai WITA: 07.30 WITA masuk hari ini", () => {
  const g = load(), s = fakeStore();
  g.handleRequest_({ action: "tambah", id: "x5", data: guest }, s, props("2026-12-30T23:30:00Z"));
  assert.equal(s.data[0].tanggal, "2026-12-31");
  const r = g.handleRequest_({ action: "daftar", pin: "1234" }, s, props("2026-12-31T02:00:00Z"));
  assert.equal(r.ok, true);
  assert.deepEqual(r.tamu.map((t) => t.id), ["x5"]);
});

test("daftar: hanya Menunggu hari ini", () => {
  const g = load(), s = fakeStore();
  g.handleRequest_({ action: "tambah", id: "kemarin", data: guest }, s, props("2026-12-30T02:00:00Z"));
  g.handleRequest_({ action: "tambah", id: "hariini", data: guest }, s, props());
  g.handleRequest_({ action: "tambah", id: "selesai", data: guest }, s, props());
  g.handleRequest_({ action: "lengkapi", pin: "1234", id: "selesai", data: service }, s, props());
  const r = g.handleRequest_({ action: "daftar", pin: "1234" }, s, props());
  assert.deepEqual(r.tamu.map((t) => t.id), ["hariini"]);
});

test("lengkapi: status Selesai dan layanan terisi", () => {
  const g = load(), s = fakeStore();
  g.handleRequest_({ action: "tambah", id: "x6", data: guest }, s, props());
  assert.equal(g.handleRequest_({ action: "lengkapi", pin: "1234", id: "x6", data: service }, s, props()).ok, true);
  assert.equal(s.data[0].status, "Selesai");
  assert.equal(s.data[0].layanan, "Konsultasi statistik");
  assert.ok(s.data[0].selesai);
});

test("lengkapi id tak dikenal dan PIN salah", () => {
  const g = load(), s = fakeStore();
  assert.equal(g.handleRequest_({ action: "lengkapi", pin: "1234", id: "nope", data: service }, s, props()).error, "Tamu tidak ditemukan");
  g.handleRequest_({ action: "tambah", id: "x7", data: guest }, s, props());
  assert.equal(g.handleRequest_({ action: "lengkapi", pin: "9", id: "x7", data: service }, s, props()).error, "PIN salah");
  assert.equal(s.data[0].status, "Menunggu");
});

test("tambah dengan PIN benar dan data layanan: langsung Selesai", () => {
  const g = load(), s = fakeStore();
  g.handleRequest_({ action: "tambah", id: "x8", pin: "1234", data: { ...guest, ...service, kanal: "WhatsApp" } }, s, props());
  assert.equal(s.data[0].status, "Selesai");
  assert.equal(s.data[0].kanal, "WhatsApp");
});

test("tambah dengan PIN salah dan data layanan: kolom petugas diabaikan", () => {
  const g = load(), s = fakeStore();
  g.handleRequest_({ action: "tambah", id: "x9", pin: "0", data: { ...guest, ...service } }, s, props());
  assert.equal(s.data[0].status, "Menunggu");
  assert.equal(s.data[0].layanan, "");
});

test("aksi tidak dikenal", () => {
  const g = load(), s = fakeStore();
  assert.equal(g.handleRequest_({ action: "hapus" }, s, props()).error, "Aksi tidak dikenal");
});

test("PIN belum diatur di Script Properties: daftar ditolak", () => {
  const g = load(), s = fakeStore();
  assert.equal(g.handleRequest_({ action: "daftar", pin: "" }, s, { pin: "", now: new Date() }).error, "PIN salah");
});

test("daftar: awalan ' pelindung rumus tidak ikut ditampilkan", () => {
  const g = load(), s = fakeStore();
  g.handleRequest_({ action: "tambah", id: "x10", data: { ...guest, nama: "=Andi" } }, s, props());
  const t = g.handleRequest_({ action: "daftar", pin: "1234" }, s, props()).tamu[0];
  assert.equal(t.hp, "+6285166077311");
  assert.equal(t.nama, "=Andi");
});
