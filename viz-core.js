/**
 * Keputusan tampilan grafik Cheat Sheet (tanpa DOM): bentuk grafik per jenis data,
 * seri utama, angka utama + perubahan, rata-rata, dan urutan baris.
 * Dipakai app.js lewat window.PSTViz; diuji dengan `node --test tests/`.
 */
(function (root) {
  "use strict";

  const MAIN_LABEL = /^(total|gabungan|umum)$/i;
  const PINNED_LABEL = /^(PDRB|Umum)$/;
  const POIN_UNITS = new Set(["", "%", "persen poin", "indeks"]);
  const OWN_UNITS = new Set(["tahun", "hari"]);
  const QUARTER_YY = /^(I|II|III|IV)\s*·\s*(\d{2})$/;
  const QUARTER_ANY = /^(?:(?:I|II|III|IV)\s*·\s*\d{2}|TW\s+(?:I|II|III|IV))$/;

  function form(spec) {
    const n = (spec.datasets || []).length;
    switch (spec.kind) {
      case "tile":
        return "tile";
      case "pyramid":
        return "pyramid";
      case "line":
        return "lines";
      case "hbar":
        return spec.signed ? "hdiverging" : "ranked";
      default:
        if (spec.signed) return "diverging";
        if (spec.stacked) return "stacked";
        return n > 1 ? "compare" : "columns";
    }
  }

  function mainIndex(spec) {
    const i = (spec.datasets || []).findIndex((d) => MAIN_LABEL.test(String(d.label).trim()));
    return i < 0 ? 0 : i;
  }

  // Seri yang dibaca angka utamanya: jumlah semua seri untuk batang bertumpuk
  function mainValues(spec) {
    const ds = spec.datasets || [];
    if (spec.stacked) {
      return (spec.labels || []).map((_, j) => {
        let sum = 0;
        let any = false;
        ds.forEach((d) => {
          const v = d.data[j];
          if (typeof v === "number") {
            sum += v;
            any = true;
          }
        });
        return any ? sum : null;
      });
    }
    return (ds[mainIndex(spec)] || { data: [] }).data;
  }

  function headline(spec) {
    if (spec.headline === false) return null;
    const f = form(spec);
    if (f === "ranked" || f === "hdiverging" || f === "pyramid") return null;
    if (f === "lines" && (spec.datasets || []).length > 6) return null;

    const values = mainValues(spec);
    const idx = [];
    values.forEach((v, j) => {
      if (typeof v === "number") idx.push(j);
    });
    if (!idx.length) return null;
    const j = idx[idx.length - 1];
    let k = idx.length > 1 ? idx[idx.length - 2] : -1;
    // Level triwulanan bermusim: bandingkan dengan triwulan yang sama tahun lalu; bila tidak
    // ada, pakai triwulan sebelumnya tanpa penilaian baik/buruk
    let seasonal = false;
    if (!spec.signed && QUARTER_ANY.test(String(spec.labels[j]).trim())) {
      const m = String(spec.labels[j]).trim().match(QUARTER_YY);
      const target = m ? `${m[1]}·${String(Number(m[2]) - 1).padStart(2, "0")}` : null;
      const ya = target ? spec.labels.findIndex((l) => String(l).trim() === target) : -1;
      if (ya >= 0 && typeof values[ya] === "number") k = ya;
      else seasonal = true;
    }
    const unit = spec.unit || "";
    const deltaKind = POIN_UNITS.has(unit) ? "poin" : OWN_UNITS.has(unit) ? "unit" : "pct";

    const out = {
      value: values[j],
      prevValue: k < 0 ? null : values[k],
      label: spec.labels[j],
      prevLabel: k < 0 ? null : spec.labels[k],
      delta: null,
      deltaKind,
      dir: "flat",
      tone: "neutral",
    };
    if (k < 0) return out;
    const prev = values[k];
    if (deltaKind === "pct") {
      if (prev === 0) return out;
      out.delta = ((values[j] - prev) / Math.abs(prev)) * 100;
    } else {
      out.delta = values[j] - prev;
    }
    if (Math.abs(out.delta) < 1e-9) return out;
    out.dir = out.delta > 0 ? "up" : "down";
    if (!seasonal && (spec.better === "up" || spec.better === "down")) out.tone = out.dir === spec.better ? "good" : "bad";
    return out;
  }

  function average(values) {
    const nums = (values || []).filter((v) => typeof v === "number");
    return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null;
  }

  // Urutan tampil (indeks label), tanpa mengubah data asli
  function order(spec, byDataset) {
    const labels = spec.labels || [];
    const all = labels.map((_, j) => j);
    if (spec.sort === false) return all;
    const data = ((spec.datasets || [])[byDataset] || { data: [] }).data;
    const pinned = labels.length && PINNED_LABEL.test(String(labels[0]).trim()) ? [0] : [];
    const rest = all.filter((j) => !pinned.includes(j));
    rest.sort((a, b) => {
      const va = data[a];
      const vb = data[b];
      const na = typeof va !== "number";
      const nb = typeof vb !== "number";
      if (na || nb) return na === nb ? a - b : na ? 1 : -1;
      return vb - va || a - b;
    });
    return pinned.concat(rest);
  }

  const ARROWS = { up: "↑", down: "↓", flat: "→" };

  // "↑ 0,35 poin", "↓ 2,4%", "↑ 0,21 tahun", "→ tetap"; kosong bila tidak ada pembanding
  function deltaText(h, spec) {
    if (!h || h.delta === null || h.delta === undefined) return "";
    if (h.dir === "flat") return `${ARROWS.flat} tetap`;
    const pct = h.deltaKind === "pct";
    const d = pct ? 1 : typeof spec.decimals === "number" ? spec.decimals : 2;
    const num = Math.abs(h.delta).toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
    const suffix = pct ? "%" : h.deltaKind === "poin" ? " poin" : ` ${spec.unit}`;
    return `${ARROWS[h.dir]} ${num}${suffix}`;
  }

  // Satu baris daftar peringkat sebagai deret waktu (periode = dataset), untuk sparkline + perubahan
  function rowSeries(spec, j) {
    const ds = spec.datasets || [];
    return {
      kind: "bar",
      unit: spec.unit,
      decimals: spec.decimals,
      better: spec.better,
      labels: ds.map((d) => d.label),
      datasets: [{ label: (spec.labels || [])[j], data: ds.map((d) => d.data[j]) }],
    };
  }

  // Titik sparkline [x, y] dengan skala sendiri per baris; nilai kosong tetap null
  function sparkPoints(values, width, height, pad) {
    const nums = (values || []).filter((v) => typeof v === "number");
    if (nums.length < 2) return [];
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    const n = values.length;
    const round = (v) => Math.round(v * 100) / 100;
    return values.map((v, i) => {
      if (typeof v !== "number") return null;
      const x = pad + (n > 1 ? (i * (width - 2 * pad)) / (n - 1) : 0);
      const y = max === min ? height / 2 : pad + ((max - v) / (max - min)) * (height - 2 * pad);
      return [round(x), round(y)];
    });
  }

  const api = { form, mainIndex, headline, average, order, deltaText, rowSeries, sparkPoints };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.PSTViz = api;
})(typeof window !== "undefined" ? window : null);
