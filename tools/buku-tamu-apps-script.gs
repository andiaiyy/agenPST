/**
 * Buku Tamu PST BPS Kabupaten Bone: penyimpan ke Google Sheet.
 *
 * Tempel seluruh isi file ini di Ekstensi > Apps Script pada Google Sheet kantor,
 * isi Script Properties PIN_PETUGAS, lalu Terapkan > Deployment baru > Aplikasi web
 * (Jalankan sebagai: saya, Akses: Siapa saja). Langkah lengkap ada di README.md.
 *
 * Situs mengirim POST text/plain berisi JSON:
 *   { action: "tambah",   id, data, pin?, hp_trap? }  -> { ok, duplicate? }
 *   { action: "daftar",   pin }                       -> { ok, tamu: [...] }
 *   { action: "lengkapi", pin, id, data }             -> { ok }
 */

var SHEET_NAME = "Buku Tamu";
var ZONA = "Asia/Makassar";
var KOLOM = [
  "id", "waktu", "tanggal", "nama", "hp", "instansi", "jk", "pekerjaan", "tujuan", "dicari",
  "status", "layanan", "kanal", "statusData", "petugas", "catatan", "selesai",
];
var KOLOM_TAMU = ["nama", "hp", "instansi", "jk", "pekerjaan", "tujuan", "dicari"];
var KOLOM_LAYANAN = ["layanan", "kanal", "statusData", "petugas", "catatan"];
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

function handleRequest_(body, store, props) {
  var b = body || {};
  var now = props.now || new Date();
  var hariIni = Utilities.formatDate(now, ZONA, "yyyy-MM-dd");

  if (b.action === "tambah") {
    if (b.hp_trap) return { ok: true };
    if (!b.id || !b.data || !String(b.data.nama || "").trim()) return { ok: false, error: "Data tidak lengkap" };
    var semua = store.rows();
    for (var i = 0; i < semua.length; i++) {
      if (semua[i].id === b.id) return { ok: true, duplicate: true };
    }
    var row = ambil_(b.data, KOLOM_TAMU);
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
    if (!pinBenar_(b.pin, props)) return { ok: false, error: "PIN salah" };
    var tamu = store.rows().filter(function (r) {
      return r.status === "Menunggu" && r.tanggal === hariIni;
    }).map(function (r) {
      var o = { id: r.id, waktu: r.waktu };
      for (var j = 0; j < KOLOM_TAMU.length; j++) o[KOLOM_TAMU[j]] = tampil_(r[KOLOM_TAMU[j]]);
      return o;
    });
    return { ok: true, tamu: tamu };
  }

  if (b.action === "lengkapi") {
    if (!pinBenar_(b.pin, props)) return { ok: false, error: "PIN salah" };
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
      sheet.appendRow(KOLOM.map(function (k) { return row[k] == null ? "" : row[k]; }));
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

function doPost(e) {
  var lock = LockService.getScriptLock();
  var res;
  try {
    lock.waitLock(10000);
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var pin = PropertiesService.getScriptProperties().getProperty("PIN_PETUGAS") || "";
    res = handleRequest_(body, sheetStore_(), { pin: pin, now: new Date() });
  } catch (err) {
    res = { ok: false, error: "Gagal menyimpan: " + (err && err.message ? err.message : err) };
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
  return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, layanan: "Buku Tamu PST" }))
    .setMimeType(ContentService.MimeType.JSON);
}
