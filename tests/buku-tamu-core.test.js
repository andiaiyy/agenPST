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

function memQueue(initial) {
  let q = initial.slice();
  return { read: () => q.slice(), write: (v) => { q = v.slice(); }, get: () => q };
}

test("flushQueue: tamu yang masuk antrean saat pengiriman tidak hilang (I-1)", async () => {
  const m = memQueue([{ id: "a", action: "tambah", data: {} }]);
  await B.flushQueue({
    read: m.read,
    write: m.write,
    send: async () => {
      m.write(B.queueAdd(m.read(), { id: "x", action: "tambah", data: {} }));
      return { ok: true };
    },
  });
  assert.deepEqual(m.get().map((e) => e.id), ["x"]);
});

test("flushQueue: balasan retry menyimpan entri dan berhenti (I-2)", async () => {
  const m = memQueue([{ id: "a" }, { id: "b" }]);
  const sent = [];
  await B.flushQueue({ read: m.read, write: m.write, send: async (e) => { sent.push(e.id); return { ok: false, retry: true, error: "Server sibuk" }; } });
  assert.deepEqual(m.get().map((e) => e.id), ["a", "b"]);
  assert.deepEqual(sent, ["a"]);
});

test("flushQueue: galat jaringan menyimpan entri", async () => {
  const m = memQueue([{ id: "a" }]);
  await B.flushQueue({ read: m.read, write: m.write, send: async () => { throw new Error("offline"); } });
  assert.deepEqual(m.get().map((e) => e.id), ["a"]);
});

test("flushQueue: ok dan galat permanen dikeluarkan, hasil dihitung", async () => {
  const m = memQueue([{ id: "a" }, { id: "b" }, { id: "c" }]);
  const r = await B.flushQueue({ read: m.read, write: m.write, send: async (e) => (e.id === "b" ? { ok: false, error: "Data tidak lengkap" } : { ok: true }) });
  assert.deepEqual(m.get(), []);
  assert.deepEqual(r, { sent: 2, dropped: 1, left: 0 });
});

test("validateGuest: hpOptional membolehkan HP kosong tapi tetap menolak HP salah (M-8)", () => {
  const g = { nama: "Bu Rina", instansi: "Bappeda", dicari: "PDRB" };
  assert.equal(B.validateGuest(g, { hpOptional: true }).ok, true);
  assert.equal(B.validateGuest({ ...g, hp: "123" }, { hpOptional: true }).ok, false);
  assert.equal(B.validateGuest(g).ok, false);
});
