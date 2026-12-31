/**
 * Buku Tamu PST (tanpa DOM): daftar pilihan, validasi isian, nomor HP, dan antrean kirim ulang.
 * Dipakai app.js lewat window.PSTBukuTamu; diuji dengan `node --test tests/`.
 */
(function (root) {
  "use strict";

  const JENIS_KELAMIN = ["Laki-laki", "Perempuan"];
  const PEKERJAAN = [
    "ASN/TNI/Polri",
    "Pegawai BUMN/BUMD",
    "Pegawai swasta",
    "Wiraswasta",
    "Pelajar/Mahasiswa",
    "Peneliti/Dosen",
    "Lainnya",
  ];
  const TUJUAN = ["Tugas sekolah/kuliah", "Pemerintahan", "Penelitian", "Bisnis/Komersial", "Lainnya"];
  const LAYANAN = [
    "Perpustakaan",
    "Konsultasi statistik",
    "Penjualan produk statistik",
    "Rekomendasi kegiatan statistik",
    "Lainnya",
  ];
  const KANAL = ["Datang langsung", "WhatsApp", "Email", "Online"];
  const STATUS_DATA = ["Diperoleh, sesuai", "Diperoleh, tidak sesuai", "Belum diperoleh"];

  const clean = (v) => (typeof v === "string" ? v.trim() : "");

  function normalizeHp(raw) {
    const s = clean(raw);
    if (!s || /[^\d\s+().-]/.test(s)) return null;
    let digits = s.replace(/\D/g, "");
    if (digits.startsWith("0")) digits = "62" + digits.slice(1);
    if (!digits.startsWith("62")) return null;
    const rest = digits.slice(2);
    if (rest.length < 9 || rest.length > 13 || rest.startsWith("0")) return null;
    return "+" + digits;
  }

  function checkRequired(value, errors, key, label) {
    if (!value[key]) errors[key] = `${label} wajib diisi.`;
  }

  function checkChoice(value, errors, key, options) {
    if (value[key] && !options.includes(value[key])) errors[key] = "Pilih salah satu pilihan yang tersedia.";
  }

  function validateGuest(f, opts) {
    const src = f || {};
    const hpOptional = Boolean(opts && opts.hpOptional);
    const value = {
      nama: clean(src.nama),
      hp: clean(src.hp),
      instansi: clean(src.instansi),
      dicari: clean(src.dicari),
      jk: clean(src.jk),
      pekerjaan: clean(src.pekerjaan),
      tujuan: clean(src.tujuan),
    };
    const errors = {};
    checkRequired(value, errors, "nama", "Nama");
    checkRequired(value, errors, "instansi", "Instansi/asal");
    checkRequired(value, errors, "dicari", "Data yang dicari");
    if (!value.hp) {
      if (!hpOptional) errors.hp = "No. HP/WhatsApp wajib diisi.";
    } else {
      const hp = normalizeHp(value.hp);
      if (hp) value.hp = hp;
      else errors.hp = "Nomor HP tidak dikenali. Contoh: 0812-3456-7890.";
    }
    checkChoice(value, errors, "jk", JENIS_KELAMIN);
    checkChoice(value, errors, "pekerjaan", PEKERJAAN);
    checkChoice(value, errors, "tujuan", TUJUAN);
    return { ok: Object.keys(errors).length === 0, errors, value };
  }

  function validateService(f) {
    const src = f || {};
    const value = {
      layanan: clean(src.layanan),
      kanal: clean(src.kanal),
      statusData: clean(src.statusData),
      petugas: clean(src.petugas),
      catatan: clean(src.catatan),
    };
    const errors = {};
    checkRequired(value, errors, "layanan", "Jenis layanan");
    checkRequired(value, errors, "kanal", "Kanal");
    checkRequired(value, errors, "statusData", "Status data");
    checkRequired(value, errors, "petugas", "Nama petugas");
    checkChoice(value, errors, "layanan", LAYANAN);
    checkChoice(value, errors, "kanal", KANAL);
    checkChoice(value, errors, "statusData", STATUS_DATA);
    return { ok: Object.keys(errors).length === 0, errors, value };
  }

  function newId() {
    const c = typeof crypto !== "undefined" ? crypto : null;
    if (c && typeof c.randomUUID === "function") return c.randomUUID();
    return `bt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function queueAdd(queue, entry) {
    const list = Array.isArray(queue) ? queue : [];
    if (list.some((e) => e.id === entry.id)) return list.slice();
    return [...list, entry];
  }

  function queueRemove(queue, id) {
    return (Array.isArray(queue) ? queue : []).filter((e) => e.id !== id);
  }

  // Kirim antrean satu per satu. Antrean dibaca ulang sebelum tiap penghapusan supaya entri yang
  // masuk selama pengiriman tidak tertimpa. Galat jaringan atau balasan {retry:true}: berhenti, entri tetap.
  // Balasan ok atau galat permanen (data rusak): entri dikeluarkan.
  async function flushQueue(io) {
    const result = { sent: 0, dropped: 0, left: 0 };
    for (const entry of io.read()) {
      let reply;
      try {
        reply = await io.send(entry);
      } catch (_) {
        break;
      }
      if (!reply || reply.retry) break;
      if (reply.ok) result.sent += 1;
      else result.dropped += 1;
      io.write(queueRemove(io.read(), entry.id));
    }
    result.left = io.read().length;
    return result;
  }

  const api = {
    JENIS_KELAMIN,
    PEKERJAAN,
    TUJUAN,
    LAYANAN,
    KANAL,
    STATUS_DATA,
    normalizeHp,
    validateGuest,
    validateService,
    newId,
    queueAdd,
    queueRemove,
    flushQueue,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.PSTBukuTamu = api;
})(typeof window !== "undefined" ? window : null);
