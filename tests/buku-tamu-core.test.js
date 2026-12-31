const test = require("node:test");
const assert = require("node:assert/strict");
const B = require("../buku-tamu-core.js");

const valid = {
  nama: " Andi ",
  hp: "0851-6607-7311",
  instansi: "Universitas Hasanuddin",
  dicari: "Jumlah penduduk per kecamatan 2025",
  jk: "Perempuan",
  pekerjaan: "Pelajar/Mahasiswa",
  tujuan: "Tugas sekolah/kuliah",
};

test("normalizeHp: format umum jadi +62", () => {
  assert.equal(B.normalizeHp("0851-6607-7311"), "+6285166077311");
  assert.equal(B.normalizeHp("+62 851-6607-7311"), "+6285166077311");
  assert.equal(B.normalizeHp("6285166077311"), "+6285166077311");
  assert.equal(B.normalizeHp("0811 3373 018"), "+628113373018");
});

test("normalizeHp: nomor tidak sah jadi null", () => {
  assert.equal(B.normalizeHp("12345"), null);
  assert.equal(B.normalizeHp("08abc"), null);
  assert.equal(B.normalizeHp(""), null);
  assert.equal(B.normalizeHp(undefined), null);
});

test("validateGuest: kolom wajib kosong muncul di errors", () => {
  const r = B.validateGuest({});
  assert.equal(r.ok, false);
  for (const k of ["nama", "hp", "instansi", "dicari"]) assert.ok(r.errors[k], k);
});

test("validateGuest: pilihan di luar daftar ditolak", () => {
  const r = B.validateGuest({ ...valid, pekerjaan: "Astronot" });
  assert.equal(r.ok, false);
  assert.ok(r.errors.pekerjaan);
});

test("validateGuest: isian lengkap valid dan dirapikan", () => {
  const r = B.validateGuest(valid);
  assert.equal(r.ok, true);
  assert.deepEqual(r.errors, {});
  assert.equal(r.value.nama, "Andi");
  assert.equal(r.value.hp, "+6285166077311");
});

test("validateGuest: pilihan opsional boleh kosong", () => {
  const r = B.validateGuest({ ...valid, jk: "", pekerjaan: "", tujuan: "" });
  assert.equal(r.ok, true);
});

test("validateService: kanal kosong ditolak, catatan opsional", () => {
  const base = { layanan: "Konsultasi statistik", kanal: "WhatsApp", statusData: "Belum diperoleh", petugas: "Ryanda" };
  assert.ok(B.validateService({ ...base, kanal: "" }).errors.kanal);
  assert.equal(B.validateService(base).ok, true);
  assert.equal(B.validateService({ ...base, layanan: "Ngopi" }).ok, false);
});

test("newId: unik", () => {
  assert.notEqual(B.newId(), B.newId());
});

test("queueAdd/queueRemove: murni dan tanpa duplikat", () => {
  const q0 = [];
  const e = { id: "a", action: "tambah", data: {} };
  const q1 = B.queueAdd(q0, e);
  const q2 = B.queueAdd(q1, e);
  assert.equal(q0.length, 0);
  assert.equal(q2.length, 1);
  const q3 = B.queueAdd(q2, { id: "b", action: "tambah", data: {} });
  assert.deepEqual(B.queueRemove(q3, "a").map((x) => x.id), ["b"]);
  assert.equal(q3.length, 2);
});
