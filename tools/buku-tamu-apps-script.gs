/**
 * Buku Tamu PST BPS Kabupaten Bone: penyimpan ke Google Sheet.
 *
 * Tempel seluruh isi file ini di Ekstensi > Apps Script pada Google Sheet kantor,
 * isi Script Properties PIN_PETUGAS, lalu Terapkan > Deployment baru > Aplikasi web
 * (Jalankan sebagai: saya, Akses: Siapa saja). Langkah lengkap ada di README.md.
 *
 * Situs mengirim POST text/plain berisi JSON:
 *   { action: "tambah",   id, data, pin?, website? }  -> { ok, duplicate? }
 *   { action: "daftar",   pin }                       -> { ok, tamu: [...] }
 *   { action: "lengkapi", pin, id, data }             -> { ok }
 * Galat sementara (kunci sibuk, Sheets timeout) dibalas { ok:false, retry:true } supaya situs
 * menyimpan isian dan mencoba lagi. "website" adalah kolom jebakan spam yang disembunyikan.
 */

var SHEET_NAME = "Buku Tamu";
var ZONA = "Asia/Makassar";
var KOLOM = [
  "id", "waktu", "tanggal", "nama", "hp", "instansi", "jk", "pekerjaan", "tujuan", "dicari",
  "status", "layanan", "kanal", "statusData", "petugas", "catatan", "selesai",
];
var KOLOM_TAMU = ["nama", "hp", "instansi", "jk", "pekerjaan", "tujuan", "dicari"];
var KOLOM_LAYANAN = ["layanan", "kanal", "statusData", "petugas", "catatan"];
var PIN_MAKS_GAGAL = 5;
var PIN_KUNCI_DETIK = 600;
var HEADER = [
  "ID", "Waktu (WITA)", "Tanggal", "Nama", "No. HP", "Instansi/asal", "Jenis kelamin", "Pekerjaan",
  "Tujuan penggunaan data", "Data yang dicari", "Status", "Jenis layanan", "Kanal", "Status data",
  "Petugas", "Catatan", "Selesai (WITA)",
];

function teks_(v) {
  var s = v == null ? "" : String(v).trim().slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function tampil_(v) {
  var s = v == null ? "" : String(v);
  return /^'[=+\-@]/.test(s) ? s.slice(1) : s;
}

function ambil_(data, keys) {
  var out = {};
  for (var i = 0; i < keys.length; i++) out[keys[i]] = teks_(data && data[keys[i]]);
  return out;
}

function pinBenar_(pin, props) {
  return Boolean(props.pin) && String(pin || "") === String(props.pin);
}

// Cek PIN petugas dengan batas percobaan (cache: CacheService). Mengembalikan null bila PIN benar.
function cekPin_(pin, props) {
  var cache = props.cache;
  var gagal = cache ? Number(cache.get("pin_gagal") || 0) : 0;
  if (gagal >= PIN_MAKS_GAGAL) return { ok: false, error: "Terlalu banyak percobaan PIN. Coba lagi 10 menit lagi." };
  if (pinBenar_(pin, props)) {
    if (cache && gagal) cache.remove("pin_gagal");
    return null;
  }
  if (cache) cache.put("pin_gagal", String(gagal + 1), PIN_KUNCI_DETIK);
  return { ok: false, error: "PIN salah" };
}

// No. HP disimpan sebagai angka saja (mis. 6285166077311): tidak bisa jadi rumus, jadi tanpa awalan '.
function angkaHp_(v) {
  return String(v == null ? "" : v).replace(/\D/g, "").slice(0, 15);
}

function tampilHp_(v) {
  var s = tampil_(v);
  return /^\d+$/.test(s) ? "+" + s : s;
}

function handleRequest_(body, store, props) {
  var b = body || {};
  var now = props.now || new Date();
  var hariIni = Utilities.formatDate(now, ZONA, "yyyy-MM-dd");

  if (b.action === "tambah") {
    if (b.website) return { ok: true };
    if (!b.id || !b.data || !String(b.data.nama || "").trim()) return { ok: false, error: "Data tidak lengkap" };
    var semua = store.rows();
    for (var i = 0; i < semua.length; i++) {
      if (semua[i].id === b.id) return { ok: true, duplicate: true };
    }
    var row = ambil_(b.data, KOLOM_TAMU);
    row.hp = angkaHp_(b.data.hp);
    row.id = teks_(b.id);
    row.waktu = Utilities.formatDate(now, ZONA, "yyyy-MM-dd HH:mm:ss");
    row.tanggal = hariIni;
    row.status = "Menunggu";
    var layanan = ambil_({}, KOLOM_LAYANAN);
    if (pinBenar_(b.pin, props) && b.data.layanan) {
      layanan = ambil_(b.data, KOLOM_LAYANAN);
      row.status = "Selesai";
      row.selesai = row.waktu;
    }
    for (var k in layanan) row[k] = layanan[k];
    store.append(row);
    return { ok: true };
  }

  if (b.action === "daftar") {
    var tolak = cekPin_(b.pin, props);
    if (tolak) return tolak;
    var tamu = store.rows().filter(function (r) {
      return r.status === "Menunggu" && r.tanggal === hariIni;
    }).map(function (r) {
      var o = { id: r.id, waktu: r.waktu };
      for (var j = 0; j < KOLOM_TAMU.length; j++) o[KOLOM_TAMU[j]] = tampil_(r[KOLOM_TAMU[j]]);
      o.hp = tampilHp_(r.hp);
      return o;
    });
    return { ok: true, tamu: tamu };
  }

  if (b.action === "lengkapi") {
    var tolakPin = cekPin_(b.pin, props);
    if (tolakPin) return tolakPin;
    var patch = ambil_(b.data, KOLOM_LAYANAN);
    patch.status = "Selesai";
    patch.selesai = Utilities.formatDate(now, ZONA, "yyyy-MM-dd HH:mm:ss");
    return store.update(b.id, patch) ? { ok: true } : { ok: false, error: "Tamu tidak ditemukan" };
  }

  return { ok: false, error: "Aksi tidak dikenal" };
}

function sheetStore_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, sheet.getMaxRows(), KOLOM.length).setNumberFormat("@");
    sheet.appendRow(HEADER);
    sheet.setFrozenRows(1);
  }
  function baca() {
    var n = sheet.getLastRow() - 1;
    if (n < 1) return [];
    return sheet.getRange(2, 1, n, KOLOM.length).getDisplayValues();
  }
  return {
    rows: function () {
      return baca().map(function (v) {
        var o = {};
        for (var i = 0; i < KOLOM.length; i++) o[KOLOM[i]] = v[i];
        return o;
      });
    },
    append: function (row) {
      // Format teks dipasang per baris baru, supaya tanggal tidak berubah jadi Date setelah baris ke-1000.
      var r = sheet.getLastRow() + 1;
      sheet.getRange(r, 1, 1, KOLOM.length).setNumberFormat("@")
        .setValues([KOLOM.map(function (k) { return row[k] == null ? "" : row[k]; })]);
    },
    update: function (id, patch) {
      var values = baca();
      for (var i = 0; i < values.length; i++) {
        if (values[i][0] !== id) continue;
        for (var k in patch) {
          var col = KOLOM.indexOf(k);
          if (col >= 0) sheet.getRange(i + 2, col + 1).setValue(patch[k]);
        }
        return true;
      }
      return false;
    },
  };
}

var GALAT_SEMENTARA = { ok: false, retry: true, error: "Server sedang sibuk. Isian akan dicoba kirim lagi." };

// Bungkus handleRequest_: galat tak terduga (Sheets timeout dan sebagainya) jadi balasan retry.
function respond_(body, makeStore, props) {
  try {
    return handleRequest_(body, makeStore(), props);
  } catch (err) {
    console.error(err);
    return GALAT_SEMENTARA;
  }
}

function doPost(e) {
  var body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  } catch (_) {
    return jsonOut_({ ok: false, error: "Permintaan tidak valid" });
  }
  var props = {
    pin: PropertiesService.getScriptProperties().getProperty("PIN_PETUGAS") || "",
    now: new Date(),
    cache: CacheService.getScriptCache(),
  };
  if (body.action === "daftar") return jsonOut_(respond_(body, sheetStore_, props)); // hanya membaca: tanpa kunci
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return jsonOut_(GALAT_SEMENTARA);
  try {
    return jsonOut_(respond_(body, sheetStore_, props));
  } finally {
    lock.releaseLock();
  }
}

function jsonOut_(res) {
  return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, layanan: "Buku Tamu PST" }))
    .setMimeType(ContentService.MimeType.JSON);
}
