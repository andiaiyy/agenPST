/**
 * Aplikasi Buku Pedoman Digital
 * SOP & FAQ Pelayanan Statistik Terpadu (PST) BPS Kabupaten Bone - Edisi Desember 2026
 * Vanilla JavaScript (tanpa build tools, berjalan langsung di browser & GitHub Pages)
 */
(function () {
  "use strict";

  const DATA = window.PST_HANDBOOK_DATA;
  const MAKRO = window.PST_MAKRO_DATA || null;
  if (!DATA || !Array.isArray(DATA.bagian)) {
    console.error("Data buku pedoman (data.js) tidak ditemukan.");
    return;
  }

  // =========================================================================
  // Constants & Storage Keys
  // =========================================================================
  const STORAGE_KEYS = {
    THEME: "pst_bone_theme",
    ACTIVE_MODE: "pst_bone_active_mode",
  };
  // Panel Tanya SOP & FAQ (dengan Gemini API Key) sudah dihapus; key lama dibersihkan dari browser
  const OLD_GEMINI_KEY = "pst_bone_gemini_api_key";
  // URL aplikasi web Google Apps Script untuk Buku Tamu (berakhiran /exec). Cara membuatnya ada di README.
  const BUKU_TAMU_URL = "";

  const STOPWORDS_ID = new Set([
    "apa", "apakah", "bagaimana", "gimana", "kapan", "dimana", "di", "ke", "dari",
    "yang", "dan", "atau", "dengan", "untuk", "pada", "oleh", "adalah", "itu", "ini",
    "saya", "kami", "kita", "anda", "bapak", "ibu", "bisa", "boleh", "harus", "perlu",
    "ada", "tidak", "jika", "bila", "kalau", "saat", "ketika", "tentang",
    "sebagai", "dalam", "akan", "sudah", "belum", "masih", "saja", "juga", "lebih",
    "cara", "berapa", "siapa", "kenapa", "mengapa", "tolong", "jelaskan", "minta",
    "sebutkan", "cari", "tanya", "mohon", "ya", "kah", "nya", "pun",
  ]);

  const DOMAIN_SYNONYMS = {
    wa: ["whatsapp", "chat"],
    whatsapp: ["wa", "chat", "online"],
    gratis: ["biaya", "tarif", "nol rupiah", "pnbp"],
    bayar: ["berbayar", "tarif", "pnbp", "billing", "silastik"],
    biaya: ["tarif", "pnbp", "gratis", "berbayar", "nol rupiah"],
    "nol": ["nol rupiah", "rp0,00"],
    skripsi: ["mahasiswa", "tesis", "peneliti", "kampus"],
    mahasiswa: ["skripsi", "tesis", "peneliti", "magang"],
    jam: ["jam layanan", "buka", "wita", "jadwal"],
    buka: ["jam layanan", "wita", "senin"],
    komplain: ["pengaduan", "marah", "keluhan", "lapor"],
    pengaduan: ["komplain", "keluhan", "kotak saran", "lapor"],
    rahasia: ["pasal 21", "individu", "nama", "alamat", "kerahasiaan"],
    peta: ["wilkerstat", "peta digital"],
    wilkerstat: ["peta", "peta digital"],
    dinas: ["opd", "instansi", "pemerintah daerah"],
    opd: ["dinas", "instansi", "romantik", "sektoral"],
    survei: ["romantik", "sektoral", "skd", "skm"],
    stempel: ["legalisasi", "pengesahan"],
    template: ["chat", "surat", "balasan"],
    kontak: ["subject matter", "petugas", "fungsi"],
    waktu: ["standar waktu", "hari kerja", "lama"],
    lama: ["hari kerja", "standar waktu", "10 hari", "15 hari"],
    ipm: ["pembangunan manusia", "uhh", "hls", "rls", "ppp", "komposit", "72,60"],
    idg: ["gender", "ipg", "ikg", "belum rilis"],
    pdrb: ["ekonomi", "adhb", "adhk", "triwulanan", "neraca wilayah", "bintang", "q-to-q", "y-on-y", "c-to-c"],
    ekonomi: ["pdrb", "pertumbuhan ekonomi", "6,03", "16.827,86"],
    inflasi: ["ihk", "shk", "watampone", "tahun dasar", "115,77", "104,35", "3,47", "tabel 6.5"],
    ihk: ["inflasi", "shk", "tahun dasar", "januari 2024", "115,77", "104,35"],
    miskin: ["kemiskinan", "susenas", "p0", "p1", "p2", "gini", "8,99"],
    kemiskinan: ["susenas", "p0", "p1", "p2", "gini", "garis kemiskinan", "8,99"],
    pengangguran: ["tpt", "tpak", "sakernas", "ketenagakerjaan", "2,40"],
    tpt: ["pengangguran", "tpak", "sakernas", "ketenagakerjaan", "2,40"],
    penduduk: ["kependudukan", "sp2020", "proyeksi", "luas wilayah", "kepadatan", "844,02"],
    luas: ["luas wilayah", "4.559", "4.571,03", "4.567,36", "kepadatan", "lbs"],
    wisata: ["pariwisata", "wisatawan", "tpk", "vhts", "hotel", "117.824"],
    hotel: ["tpk", "vhts", "pariwisata", "tidak bisa rilis", "rlmt"],
    padi: ["produksi padi", "beras", "gkg", "ksa", "ubinan", "lbs", "745.475"],
    beras: ["produksi padi", "padi", "gkg", "ksa", "ubinan"],
    ksa: ["produksi padi", "luas panen", "ubinan", "padi"],
    ubinan: ["produksi padi", "produktivitas", "ksa", "padi"],
    susenas: ["kemiskinan", "ipm", "pengeluaran", "p0", "p1", "p2"],
    sakernas: ["ketenagakerjaan", "tpt", "tpak", "pengangguran"],
  };

  // =========================================================================
  // Indexing Data (SOP/FAQ: 11 Bagian, 60 Topik + Makro: 10 Bagian)
  // =========================================================================
  const allTopics = [];
  const topicById = new Map();
  const topicByNumber = new Map();
  const bagianById = new Map();

  DATA.bagian.forEach((bag) => {
    bagianById.set(bag.id, bag);
    bag.topik.forEach((top) => {
      const idx = allTopics.length;
      const enriched = Object.assign({}, top, {
        index: idx,
        sourceType: "sop",
        searchTitle: normalizeText(`${top.nomor} ${top.jenis} ${top.judul} ${top.bagianJudul}`),
        searchBody: normalizeText(top.plainText || ""),
      });
      allTopics.push(enriched);
      topicById.set(enriched.id, enriched);
      topicByNumber.set(enriched.nomor, enriched);
      topicByNumber.set(String(parseInt(enriched.nomor, 10)), enriched);
    });
  });

  // =========================================================================
  // Edit data makro: perubahan disimpan di browser (localStorage) di atas data asli
  // =========================================================================
  const MAKRO_EDIT_KEY = "pst_bone_makro_edits_v1";
  const MAKRO_ORIGINAL = MAKRO
    ? JSON.parse(
        JSON.stringify({
          topik: (MAKRO.topik || []).map((t) => ({ id: t.id, kpiUtama: t.kpiUtama || null, charts: t.charts || [] })),
          kpis: MAKRO.kpis || [],
        })
      )
    : null;

  function loadMakroEdits() {
    try {
      const raw = localStorage.getItem(MAKRO_EDIT_KEY);
      const o = raw ? JSON.parse(raw) : null;
      if (o && typeof o === "object") return { charts: o.charts || {}, kpi: o.kpi || {}, updatedAt: o.updatedAt || null };
    } catch (_) {}
    return { charts: {}, kpi: {}, updatedAt: null };
  }

  function saveMakroEdits(edits) {
    try {
      const empty = !Object.keys(edits.charts).length && !Object.keys(edits.kpi).length;
      if (empty) localStorage.removeItem(MAKRO_EDIT_KEY);
      else localStorage.setItem(MAKRO_EDIT_KEY, JSON.stringify({ ...edits, updatedAt: new Date().toISOString() }));
      return true;
    } catch (_) {
      return false;
    }
  }

  // Kembalikan angka asli lalu terapkan editan; objek diubah di tempat agar referensi tetap
  function applyMakroEdits(edits) {
    if (!MAKRO || !MAKRO_ORIGINAL) return;
    MAKRO.topik.forEach((t) => {
      const orig = MAKRO_ORIGINAL.topik.find((o) => o.id === t.id);
      if (!orig) return;
      (t.charts || []).forEach((spec) => {
        const oc = orig.charts.find((c) => c.id === spec.id);
        if (!oc) return;
        spec.labels = oc.labels.slice();
        spec.datasets.forEach((d, i) => {
          d.data = (oc.datasets[i] ? oc.datasets[i].data : []).slice();
        });
        spec.totals = oc.totals ? oc.totals.slice() : undefined;
        spec.edited = false;
        const e = edits.charts[spec.id];
        if (e && Array.isArray(e.labels) && Array.isArray(e.data)) {
          spec.labels = e.labels.slice();
          spec.datasets.forEach((d, i) => {
            d.data = spec.labels.map((_, j) => (e.data[i] && e.data[i][j] != null ? e.data[i][j] : null));
          });
          spec.totals = undefined; // total tumpukan dihitung ulang dari angka baru
          spec.edited = true;
        }
      });
      const ek = edits.kpi[t.id];
      if (t.kpiUtama && orig.kpiUtama) {
        Object.assign(t.kpiUtama, orig.kpiUtama, ek ? { nilai: ek.nilai, pembanding: ek.pembanding } : {});
      }
      const kpi = (MAKRO.kpis || []).find((k) => k.targetId === t.id);
      const okpi = MAKRO_ORIGINAL.kpis.find((k) => k.targetId === t.id);
      if (kpi && okpi) {
        kpi.nilai = okpi.nilai;
        kpi.pembanding = okpi.pembanding;
        kpi.trendText = okpi.trendText;
        if (ek) {
          if (ek.kpiNilai) kpi.nilai = ek.kpiNilai;
          if (ek.pembanding) kpi.pembanding = ek.pembanding;
          kpi.trendText = "Diperbarui manual";
        }
      }
    });
  }

  applyMakroEdits(loadMakroEdits());

  const allMakroTopics = [];
  const makroById = new Map();
  const makroByNumber = new Map();

  if (MAKRO && Array.isArray(MAKRO.topik)) {
    MAKRO.topik.forEach((mt, idx) => {
      const stripMd = (s) => String(s || "").replace(/\*\*/g, "").replace(/`/g, "");
      const plainParts = [
        `Bagian ${mt.nomor} Indikator Makro: ${mt.judul}`,
        mt.kpiUtama
          ? `Angka terbaru: ${mt.kpiUtama.label} = ${mt.kpiUtama.nilai} (Pembanding: ${mt.kpiUtama.pembanding})`
          : "",
        `Periode rilis: ${mt.periodeRilis}`,
        `Sumber Sensus/Survei: ${(mt.sumberSurvei || []).map(stripMd).join(" ")}`,
        `Indikator yang dihasilkan: ${(mt.indikator || []).map(stripMd).join(" ")}`,
        `Catatan: ${(mt.catatanUmum || []).map(stripMd).join(" ")}`,
        `Tabel & catatan grafik: ${(mt.infoGrafik || [])
          .flatMap((g) => [...(g.tabel || []), ...(g.catatan || [])])
          .map(stripMd)
          .join(" ")}`,
      ].filter(Boolean);

      const plainText = plainParts.join("\n");
      const enriched = Object.assign({}, mt, {
        index: idx,
        sourceType: "makro",
        jenis: "Makro",
        plainText,
        searchTitle: normalizeText(`makro ${mt.nomor} bagian ${mt.nomor} ${mt.judul}`),
        searchBody: normalizeText(plainText),
      });
      allMakroTopics.push(enriched);
      makroById.set(enriched.id, enriched);
      makroByNumber.set(enriched.nomor, enriched);
      makroByNumber.set(String(parseInt(enriched.nomor, 10)), enriched);
    });
  }

  function loadSavedMode() {
    try {
      const m = localStorage.getItem(STORAGE_KEYS.ACTIVE_MODE);
      if (m === "makro" && MAKRO) return "makro";
    } catch (_) {}
    return "sop";
  }

  function saveActiveMode(mode) {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_MODE, mode);
    } catch (_) {}
  }

  // =========================================================================
  // Application State
  // =========================================================================
  const state = {
    activeMode: loadSavedMode(), // 'sop' | 'makro'
    activeRoute: "beranda", // 'beranda', 'bab-XX-YY', 'makro-ringkasan', or 'makro-XX'
    lastSopRoute: "beranda",
    lastMakroRoute: "makro-ringkasan",
    expandedBagian: new Set(["bagian-01"]),
    searchQuery: "",
    activeHighlightQuery: "",
    categoryFilter: "all", // 'all' | 'SOP' | 'FAQ' | 'Lampiran'
    sidebarDesktopCollapsed: false,
    mobileSidebarOpen: false,
  };

  // =========================================================================
  // DOM References
  // =========================================================================
  const dom = {
    appLayout: document.getElementById("appLayout"),
    modeBtnSop: document.getElementById("modeBtnSop"),
    modeBtnMakro: document.getElementById("modeBtnMakro"),
    sidebar: document.getElementById("sidebar"),
    sidebarToggleBtn: document.getElementById("sidebarToggleBtn"),
    sidebarBackdrop: document.getElementById("sidebarBackdrop"),
    sidebarSearch: document.getElementById("sidebarSearch"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    searchStatus: document.getElementById("searchStatus"),
    sopFilterPills: document.getElementById("sopFilterPills"),
    sopShortcuts: document.getElementById("sopShortcuts"),
    makroShortcuts: document.getElementById("makroShortcuts"),
    navMakroSummaryLink: document.getElementById("navMakroSummaryLink"),
    sidebarFooter: document.getElementById("sidebarFooter"),
    filterPills: document.querySelectorAll(".filter-pill"),
    sidebarNav: document.getElementById("sidebarNav"),
    navHomeLink: document.getElementById("navHomeLink"),
    expandAllBtn: document.getElementById("expandAllBtn"),
    collapseAllBtn: document.getElementById("collapseAllBtn"),
    mainContent: document.getElementById("mainContent"),
    readerContainer: document.getElementById("readerContainer"),
    readingProgressBar: document.getElementById("readingProgressBar"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon"),
    toast: document.getElementById("toast"),
  };

  // =========================================================================
  // Utility Functions
  // =========================================================================
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegex(str) {
    return String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^\p{L}\p{N}\s.,/-]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  let toastTimer = null;
  function showToast(message) {
    // Toast yang masih tampil berganti isi lewat crossfade + blur
    if (dom.toast.classList.contains("show") && dom.toast.textContent !== message) {
      swapText(dom.toast, message);
    } else {
      dom.toast.textContent = message;
    }
    dom.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove("show");
    }, 2400);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below
      }
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  // =========================================================================
  // Inline Rich Formatting (Bold, Italic, Konfirmasi, [isi], Links, Cross-Refs)
  // =========================================================================
  function formatInlineText(rawText, highlightQuery) {
    let html = escapeHtml(rawText);

    // 1. Markdown-like inline code, bold & italic. Isi `kode` disisihkan dulu agar
    //    tanda bintang di dalamnya (mis. `**` = angka sangat sementara) tidak dibaca sebagai tebal/miring.
    const codeSpans = [];
    html = html.replace(/`([^`]+)`/g, (_, c) => `\u0000${codeSpans.push(c) - 1}\u0000`);
    html = html.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, "<em>$1</em>");
    html = html.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codeSpans[i]}</code>`);

    // 2. Highlight "(Konfirmasi ...)" or "(konfirmasi)" or "Konfirmasi tenggat internal"
    html = html.replace(
      /(\([Kk]onfirmasi[^)]*\))/g,
      '<span class="marker-confirm" title="Perlu konfirmasi ketentuan lokal BPS Kabupaten Bone">$1</span>'
    );
    html = html.replace(
      /(^|&gt;|>\s*)(Konfirmasi tenggat internal\.?)/g,
      '$1<span class="marker-confirm" title="Perlu konfirmasi ketentuan internal BPS Kabupaten Bone">$2</span>'
    );

    // 3. Highlight bracket placeholders like [isi], [nama petugas], [tautan], etc.
    html = html.replace(
      /(\[[^\]]+\])/g,
      '<span class="marker-placeholder" title="Kolom isian yang perlu dilengkapi petugas">$1</span>'
    );

    // 4. Internal cross-references: SOP 07, SOP 16, FAQ 49, Lampiran 56-59
    html = html.replace(/\b(SOP|FAQ|Lampiran)\s+(\d{1,2})\b/g, (match, prefix, numStr) => {
      const padded = numStr.padStart(2, "0");
      const target = topicByNumber.get(padded);
      if (!target) return match;
      return `<a href="#${target.id}" class="ref-link" title="Buka ${target.jenis} ${target.nomor}: ${escapeHtml(target.judul)}">${match}</a>`;
    });

    // 5. Email links
    html = html.replace(
      /\b([a-zA-Z0-9._%+-]+@bps\.go\.id)\b/g,
      '<a href="mailto:$1" class="ext-link">$1</a>'
    );

    // 5b. Nomor WhatsApp (+62 ...) jadi tautan wa.me
    html = html.replace(/\+62[\s-]?\d{3}-\d{4}-\d{3,4}\b/g, (num) => {
      const digits = num.replace(/\D/g, "");
      return `<a href="https://wa.me/${digits}" target="_blank" rel="noopener noreferrer" class="ext-link" title="Chat WhatsApp layanan PST">${num}</a>`;
    });

    // 6. Official domain links
    html = html.replace(
      /\b((?:bonekab|pst|silastik|perpustakaan|pengaduan)\.bps\.go\.id|romantik\.web\.bps\.go\.id|lapor\.go\.id)\b/g,
      '<a href="https://$1" target="_blank" rel="noopener noreferrer" class="ext-link">$1</a>'
    );

    // 7. Optional search term highlighting (safe: only outside HTML tags)
    if (highlightQuery && highlightQuery.trim().length >= 2) {
      html = applySafeHighlight(html, highlightQuery);
    }

    return html;
  }

  function applySafeHighlight(html, query) {
    const terms = query
      .trim()
      .split(/\s+/)
      .filter((t) => t.length >= 2)
      .sort((a, b) => b.length - a.length);
    if (!terms.length) return html;

    const regex = new RegExp(`(${terms.map(escapeRegex).join("|")})`, "gi");
    // Split by HTML tags so we never replace inside tag attributes
    return html
      .split(/(<[^>]+>)/g)
      .map((part) => {
        if (part.startsWith("<")) return part;
        return part.replace(regex, '<mark class="search-mark">$1</mark>');
      })
      .join("");
  }

  // =========================================================================
  // Theme Management (Light / Dark Mode)
  // =========================================================================
  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEYS.THEME);
    } catch (_) {}
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light";
    applyTheme(theme, false);
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    // Matahari/bulan bertukar lewat crossfade + blur (.is-off), bukan display:none
    dom.themeIconSun.classList.remove("hidden");
    dom.themeIconMoon.classList.remove("hidden");
    dom.themeIconSun.classList.toggle("is-off", theme !== "dark");
    dom.themeIconMoon.classList.toggle("is-off", theme === "dark");
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, theme);
      } catch (_) {}
      refreshLogosForTheme();
      // Re-render active Chart.js charts so text/grid contrast updates immediately
      // (tanpa animasi masuk ulang, supaya pergantian tema terasa instan)
      skipChartAnimOnce = true;
      if (state.activeMode === "makro" && makroById.has(state.activeRoute)) {
        renderMakroCharts(makroById.get(state.activeRoute));
      } else if (
        state.activeRoute === "makro-ringkasan" &&
        dashPickIndex != null &&
        dom.readerContainer.querySelector("[data-dash-detail] canvas")
      ) {
        renderMakroCharts(allMakroTopics[dashPickIndex]);
      }
      if (vizExpandState) vizExpandState.rerender();
      skipChartAnimOnce = false;
    }
  }

  // Ganti tema: tampilan baru tersingkap lewat topeng lingkaran dari tombol tema
  function switchThemeWithReveal(next, origin) {
    const apply = () => applyTheme(next, true);
    if (!document.startViewTransition || prefersReducedMotion() || !origin) {
      apply();
      return;
    }
    const r = origin.getBoundingClientRect();
    const x = Math.round(r.left + r.width / 2);
    const y = Math.round(r.top + r.height / 2);
    const radius = Math.ceil(
      Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    );
    const vt = document.startViewTransition(apply);
    vt.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 420, easing: EASE_POWER4_OUT, pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {});
  }

  // =========================================================================
  // Reading Progress Bar, Fade-In Transition, Icons & Indonesian Formatting
  // =========================================================================
  function updateReadingProgress() {
    if (!dom.readingProgressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = docHeight > 20 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    dom.readingProgressBar.style.width = `${pct.toFixed(1)}%`;
  }

  function triggerFadeIn() {
    if (!dom.readerContainer) return;
    dom.readerContainer.classList.remove("fade-in-view");
    void dom.readerContainer.offsetWidth;
    dom.readerContainer.classList.add("fade-in-view");
  }

  function formatNumberId(val, decimals) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return "–";
    const num = Number(val);
    const d = typeof decimals === "number" ? decimals : 2;
    return num.toLocaleString("id-ID", {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    });
  }

  function getCategoryIconSvg(name, size) {
    const s = size || 20;
    const icons = {
      users: `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
      shield: `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>`,
      briefcase: `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
      award: `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"></path></svg>`,
      trending: `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>`,
      layers: `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
      activity: `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>`,
      compass: `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>`,
      leaf: `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>`,
    };
    return icons[name] || icons.layers;
  }

  function getSopStatusBadges(topic) {
    const badges = [];
    const num = topic.nomor;

    if (["08", "09", "14", "15", "19", "32", "33", "36", "45", "48", "50"].includes(num)) {
      badges.push({ label: "Gratis / Publik", tone: "green" });
    }
    if (["11", "12", "24", "32", "47", "52"].includes(num)) {
      badges.push({ label: "Berbayar (PNBP) / Nol Rupiah", tone: "amber" });
    }
    if (["17", "41"].includes(num)) {
      badges.push({ label: "Rahasia · Pasal 21 UU 16/1997", tone: "red" });
    }
    if (["04", "21", "26", "29", "31"].includes(num)) {
      badges.push({ label: "Perlu Konfirmasi / Isian Lokal", tone: "amber" });
    }
    return badges;
  }

  function renderStatusBadgesHtml(badges) {
    if (!badges || !badges.length) return "";
    const pills = badges
      .map((b) => `<span class="status-badge status-badge-${b.tone}">${escapeHtml(b.label)}</span>`)
      .join("");
    return `<div class="status-badges-row">${pills}</div>`;
  }

  // =========================================================================
  // Chart.js Rendering & High-Contrast PNG Download
  // =========================================================================
  let activeCharts = [];
  let vizExpandState = null; // dialog perbesar grafik yang sedang terbuka

  // Grafik dibangun saat kartunya masuk layar; lihat scheduleMakroCharts
  let chartObserver = null;
  const pendingChartBuilds = new Map();
  let skipChartAnimOnce = false;
  let chartsPrinting = false;

  function destroyActiveCharts() {
    if (chartObserver) {
      chartObserver.disconnect();
      chartObserver = null;
    }
    pendingChartBuilds.clear();
    activeCharts.forEach((entry) => {
      try {
        if (entry.chart && typeof entry.chart.destroy === "function") {
          entry.chart.destroy();
        }
      } catch (_) {}
    });
    activeCharts = [];
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || "#005A9C").replace("#", "");
    const full =
      clean.length === 3
        ? clean
            .split("")
            .map((c) => c + c)
            .join("")
        : clean;
    const n = parseInt(full, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // =========================================================================
  // Unduh data grafik sebagai Excel (.xlsx) — tanpa pustaka luar
  // =========================================================================
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  // ZIP tanpa kompresi (metode "store") — cukup untuk berkas xlsx kecil
  function buildZip(files) {
    const enc = new TextEncoder();
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
    const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const chunks = [];
    const central = [];
    let offset = 0;
    files.forEach((f) => {
      const name = enc.encode(f.name);
      const data = enc.encode(f.content);
      const crc = crc32(data);
      const local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true);
      local.setUint16(4, 20, true);
      local.setUint16(6, 0x0800, true);
      local.setUint16(8, 0, true);
      local.setUint16(10, dosTime, true);
      local.setUint16(12, dosDate, true);
      local.setUint32(14, crc, true);
      local.setUint32(18, data.length, true);
      local.setUint32(22, data.length, true);
      local.setUint16(26, name.length, true);
      local.setUint16(28, 0, true);
      chunks.push(new Uint8Array(local.buffer), name, data);
      const cd = new DataView(new ArrayBuffer(46));
      cd.setUint32(0, 0x02014b50, true);
      cd.setUint16(4, 20, true);
      cd.setUint16(6, 20, true);
      cd.setUint16(8, 0x0800, true);
      cd.setUint16(10, 0, true);
      cd.setUint16(12, dosTime, true);
      cd.setUint16(14, dosDate, true);
      cd.setUint32(16, crc, true);
      cd.setUint32(20, data.length, true);
      cd.setUint32(24, data.length, true);
      cd.setUint16(28, name.length, true);
      cd.setUint32(42, offset, true);
      central.push(new Uint8Array(cd.buffer), name);
      offset += 30 + name.length + data.length;
    });
    const cdSize = central.reduce((s, c) => s + c.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true);
    end.setUint32(16, offset, true);
    return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
  }

  const xmlEsc = (s) =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");

  function xlsxColName(i) {
    let s = "";
    for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
    return s;
  }

  // rows: array of { cells: [...], style?: "title"|"head"|"note" }, angka -> sel numerik
  function xlsxSheetXml(rows, decimals, widths) {
    const numStyle = { 0: 2, 1: 3, 2: 4, 3: 5 }[Math.min(3, Math.max(0, decimals | 0))];
    const rowStyle = { title: 1, head: 6, note: 7 };
    const body = rows
      .map((row, r) => {
        const cells = row.cells
          .map((v, c) => {
            const ref = `${xlsxColName(c)}${r + 1}`;
            if (v === null || v === undefined || v === "") return "";
            if (typeof v === "number" && isFinite(v)) {
              return `<c r="${ref}" s="${row.style === "head" ? 6 : numStyle}"><v>${v}</v></c>`;
            }
            const s = rowStyle[row.style] || 0;
            return `<c r="${ref}" t="inlineStr"${s ? ` s="${s}"` : ""}><is><t xml:space="preserve">${xmlEsc(v)}</t></is></c>`;
          })
          .join("");
        return `<row r="${r + 1}">${cells}</row>`;
      })
      .join("");
    const cols = widths
      .map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`)
      .join("");
    return (
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      `<sheetViews><sheetView workbookViewId="0"/></sheetViews><cols>${cols}</cols><sheetData>${body}</sheetData></worksheet>`
    );
  }

  function buildXlsx(sheets) {
    const sheetEntries = sheets.map((s, i) => `<sheet name="${xmlEsc(s.name.slice(0, 31))}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("");
    const rels = sheets
      .map((s, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`)
      .join("");
    const styles =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0.0"/><numFmt numFmtId="165" formatCode="#,##0.000"/></numFmts>' +
      '<fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="13"/><name val="Calibri"/></font>' +
      '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><i/><sz val="10"/><color rgb="FF555555"/><name val="Calibri"/></font></fonts>' +
      '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FF3D5CFF"/><bgColor indexed="64"/></patternFill></fill></fills>' +
      '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="8">' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
      '<xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
      '<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
      '<xf numFmtId="4" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
      '<xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +
      '<xf numFmtId="0" fontId="2" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>' +
      '<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
      "</cellXfs></styleSheet>";
    const files = [
      {
        name: "[Content_Types].xml",
        content:
          '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
          '<Default Extension="xml" ContentType="application/xml"/>' +
          '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
          '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
          sheets.map((s, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("") +
          "</Types>",
      },
      {
        name: "_rels/.rels",
        content:
          '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
          "</Relationships>",
      },
      {
        name: "xl/workbook.xml",
        content:
          '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
          `<sheets>${sheetEntries}</sheets></workbook>`,
      },
      {
        name: "xl/_rels/workbook.xml.rels",
        content:
          '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          rels +
          `<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
          "</Relationships>",
      },
      { name: "xl/styles.xml", content: styles },
      ...sheets.map((s, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, content: xlsxSheetXml(s.rows, s.decimals, s.widths) })),
    ];
    return buildZip(files);
  }

  function slugifyFile(s) {
    return String(s)
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^A-Za-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 70) || "data";
  }

  function makroChartSheets(spec) {
    const horizontal = spec.kind === "hbar" || spec.kind === "pyramid";
    const edited = Boolean(loadMakroEdits().charts[spec.id]);
    const unit = spec.unit ? `Satuan: ${spec.unit}` : "";
    const withTotal = spec.stacked && spec.datasets.length > 1;
    const head = [horizontal ? "Kategori" : "Periode", ...spec.datasets.map((d) => d.label), ...(withTotal ? ["Total"] : [])];
    const dataRows = spec.labels.map((lbl, i) => {
      const vals = spec.datasets.map((d) => (d.data[i] == null ? null : d.data[i]));
      const row = [lbl, ...vals];
      if (withTotal) {
        const sum = vals.reduce((s, v) => s + (v || 0), 0);
        const tot = !edited && Array.isArray(spec.totals) && spec.totals[i] != null ? spec.totals[i] : Math.round(sum * 1000) / 1000;
        row.push(vals.every((v) => v == null) ? null : tot);
      }
      return { cells: row };
    });
    const today = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    const rows = [
      { cells: [spec.title], style: "title" },
      { cells: [spec.group || ""], style: "note" },
      { cells: [unit], style: "note" },
      { cells: [] },
      { cells: head, style: "head" },
      ...dataRows,
      { cells: [] },
    ];
    if (spec.note) rows.push({ cells: [`Catatan: ${spec.note}`], style: "note" });
    rows.push({ cells: ["Sel kosong = data tidak tersedia / belum rilis."], style: "note" });
    if (edited) rows.push({ cells: ["Perhatian: angka grafik ini telah diedit manual di browser ini (fitur Edit Data)."], style: "note" });
    rows.push({ cells: ["Sumber: BPS Kabupaten Bone — Indikator Makro Sosial Ekonomi Kabupaten Bone 2026"], style: "note" });
    rows.push({ cells: [`Diunduh dari MACCA PST pada ${today}`], style: "note" });
    const labelW = Math.min(48, Math.max(12, ...spec.labels.map((l) => String(l).length + 2)));
    const sheets = [
      {
        name: "Data grafik",
        rows,
        decimals: spec.decimals,
        widths: [labelW, ...head.slice(1).map((h) => Math.min(30, Math.max(12, String(h).length + 3)))],
      },
    ];
    if (spec.table && Array.isArray(spec.table.rows)) {
      const t = spec.table;
      const trows = [
        { cells: [t.title || "Tabel sumber"], style: "title" },
        { cells: [] },
        { cells: t.headers, style: "head" },
        ...t.rows.map((r) => ({ cells: r })),
        { cells: [] },
      ];
      if (t.note) trows.push({ cells: [`Catatan: ${t.note}`], style: "note" });
      trows.push({ cells: ["Sumber: BPS Kabupaten Bone — Indikator Makro Sosial Ekonomi Kabupaten Bone 2026"], style: "note" });
      sheets.push({
        name: "Tabel sumber",
        rows: trows,
        decimals: typeof t.decimals === "number" ? t.decimals : spec.decimals,
        widths: [Math.min(40, Math.max(14, ...t.rows.map((r) => String(r[0]).length + 2))), ...t.headers.slice(1).map((h) => Math.max(11, String(h).length + 2))],
      });
    }
    return sheets;
  }

  function downloadChartData(spec) {
    if (!spec) return;
    try {
      const blob = buildXlsx(makroChartSheets(spec));
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Bone2026_${slugifyFile(spec.title)}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast(spec.table ? "Data grafik + tabel sumber diunduh (Excel)" : "Data grafik diunduh (Excel)");
    } catch (_) {
      showToast("Gagal mengunduh data grafik");
    }
  }

  // =========================================================================
  // Grafik makro ringkas (gaya dashboard padat: satu aksen biru, label angka langsung)
  // =========================================================================
  function makroChartPalette(isDark) {
    return isDark
      ? { a: "#5aa2ff", a2: "#2f6fc4", a3: "#1d3a63", ink: "#eef0f6", mute: "#525c70", neg: "#fb923c", text: "#cbd2e1", soft: "#8792a8", grid: "rgba(148,163,184,0.14)", axis: "rgba(148,163,184,0.3)", inkLine: "#bcdcff", card: "#1a1d26", shadow: "rgba(0,0,0,0.45)" }
      : { a: "#1a66db", a2: "#8ab8f5", a3: "#d4e5fc", ink: "#141a2e", mute: "#c3c9d6", neg: "#ff8a4c", text: "#3b4459", soft: "#8a93a8", grid: "rgba(31,111,235,0.10)", axis: "rgba(20,26,46,0.15)", inkLine: "#0b3d82", card: "#ffffff", shadow: "rgba(25,75,150,0.22)" };
  }

  function hexAlpha(hex, alpha) {
    const h = String(hex).replace("#", "");
    const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
  }

  // Pil angka melayang (gaya kartu nilai pada desain referensi)
  function drawValuePill(chart, txt, x, y, pal, strong, below) {
    const ctx = chart.ctx;
    ctx.save();
    ctx.font = '700 10px "Inter", "Segoe UI", sans-serif';
    const w = ctx.measureText(txt).width + 14;
    const h = 19;
    const area = chart.chartArea;
    let px = Math.min(Math.max(x - w / 2, 1), chart.width - w - 1);
    let py = below ? y + 9 : y - h - 9;
    if (py < 1) py = y + 9;
    if (py + h > area.bottom + 6) py = y - h - 9;
    ctx.shadowColor = pal.shadow;
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = strong ? pal.a : pal.card;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(px, py, w, h, 9.5);
    else ctx.rect(px, py, w, h);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = strong ? "#ffffff" : pal.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(txt, px + w / 2, py + h / 2 + 0.5);
    ctx.restore();
  }

  // Plugin label angka: di atas batang/titik, total di atas tumpukan, di ujung batang horizontal
  function makroValueLabelPlugin(spec, pal) {
    const lastIndexOf = (data) => {
      let k = -1;
      data.forEach((v, j) => {
        if (v != null) k = j;
      });
      return k;
    };
    return {
      id: "makroValueLabels",
      // Garis rata-rata bertitik + tag "Rerata" di tepi kiri (kolom satu seri, >= 4 periode)
      afterDraw(chart) {
        if (spec._avg == null || !chart.isDatasetVisible(0)) return;
        const area = chart.chartArea;
        const y = chart.scales.y.getPixelForValue(spec._avg);
        if (!area || y < area.top || y > area.bottom) return;
        const ctx = chart.ctx;
        ctx.save();
        ctx.strokeStyle = hexAlpha(pal.ink, 0.5);
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.moveTo(area.left, y);
        ctx.lineTo(area.right, y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = '700 9px "Inter", "Segoe UI", sans-serif';
        const txt = "Rerata";
        const w = ctx.measureText(txt).width + 10;
        const h = 15;
        const x = Math.max(1, area.left - w - 4);
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y - h / 2, w, h, 4);
        else ctx.rect(x, y - h / 2, w, h);
        ctx.fill();
        ctx.fillStyle = pal.card;
        ctx.textBaseline = "middle";
        ctx.fillText(txt, x + 5, y + 0.5);
        ctx.restore();
      },
      afterDatasetsDraw(chart) {
        if (spec.kind === "line") return;
        const mode = spec.valueLabels || "auto";
        if (mode === "none") return;
        const ctx = chart.ctx;
        const dec = typeof spec.labelDecimals === "number" ? spec.labelDecimals : spec.decimals;
        const fmt = (v) => formatNumberId(spec.kind === "pyramid" ? Math.abs(v) : v, dec);
        const horizontal = spec.kind === "hbar" || spec.kind === "pyramid";
        const visible = chart.data.datasets
          .map((d, i) => i)
          .filter((i) => chart.isDatasetVisible(i) && (spec._labelOnly == null || i === spec._labelOnly));
        const nPoints = (chart.data.labels || []).length;
        ctx.save();
        ctx.font = '600 9.5px "Inter", "Segoe UI", sans-serif';
        ctx.textBaseline = "middle";

        if (spec.stacked && (mode === "total" || mode === "auto")) {
          const totals = spec.totals;
          ctx.textAlign = "center";
          const tops = [];
          for (let j = 0; j < nPoints; j++) {
            let top = Infinity;
            let sum = 0;
            visible.forEach((i) => {
              const el = chart.getDatasetMeta(i).data[j];
              const v = chart.data.datasets[i].data[j];
              if (!el || v == null) return;
              sum += v;
              top = Math.min(top, el.y, el.base);
            });
            if (top === Infinity) continue;
            const val = totals && visible.length === chart.data.datasets.length ? totals[j] : sum;
            tops.push({ j, top, val, x: chart.getDatasetMeta(visible[0]).data[j].x });
          }
          tops.forEach((t, n) => {
            if (n === tops.length - 1 && !spec._noPill) {
              ctx.restore();
              drawValuePill(chart, fmt(t.val), t.x, t.top, pal, true);
              ctx.save();
              return;
            }
            ctx.font = '600 9.5px "Inter", "Segoe UI", sans-serif';
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = pal.soft;
            const gap = tops.length > 1 ? Math.abs(tops[1].x - tops[0].x) : Infinity;
            if (ctx.measureText(fmt(t.val)).width + 6 > gap) return;
            ctx.fillText(fmt(t.val), t.x, t.top - 8);
          });
          ctx.restore();
          return;
        }

        if (spec.stacked && mode === "inside") {
          ctx.textAlign = "center";
          visible.forEach((i) => {
            chart.getDatasetMeta(i).data.forEach((el, j) => {
              const v = chart.data.datasets[i].data[j];
              if (v == null || Math.abs(el.base - el.y) < 12) return;
              ctx.fillStyle = i === 0 ? "#ffffff" : pal.ink;
              ctx.fillText(fmt(v), el.x, (el.y + el.base) / 2);
            });
          });
          ctx.restore();
          return;
        }

        const pills = [];
        const total = visible.length * nPoints;
        visible.forEach((i, vi) => {
          const meta = chart.getDatasetMeta(i);
          const data = chart.data.datasets[i].data;
          const lastIdx = lastIndexOf(data);
          meta.data.forEach((el, j) => {
            const v = data[j];
            if (v == null || !el) return;
            if (spec.kind === "line") {
              const onlyLast = mode === "last" || (mode === "auto" && (visible.length > 2 || nPoints > 12));
              if (j === lastIdx && vi === 0) {
                pills.push({ txt: fmt(v), x: el.x, y: el.y, strong: true });
                return;
              }
              if (onlyLast && j !== lastIdx) return;
              ctx.fillStyle = vi === 0 ? pal.text : pal.soft;
              ctx.textAlign = onlyLast ? "left" : "center";
              const dy = vi % 2 === 0 ? -10 : 11;
              ctx.fillText(fmt(v), onlyLast ? el.x + 7 : el.x, onlyLast ? el.y : el.y + dy);
              return;
            }
            if (mode === "auto" && total > 64) return;
            ctx.fillStyle = pal.soft;
            if (horizontal) {
              const neg = el.x < el.base;
              ctx.textAlign = neg ? "right" : "left";
              ctx.fillStyle = pal.text;
              ctx.fillText(fmt(v), el.x + (neg ? -5 : 5), el.y);
            } else {
              const neg = el.y > el.base;
              const txt = fmt(v);
              // Batang terakhir dataset utama: pil aksen
              if (visible.length === 1 && j === lastIdx && !neg && !spec._noPill) {
                pills.push({ txt, x: el.x, y: el.y, strong: true });
                return;
              }
              // Label hanya jika muat di atas batang; jika sempit, cukup titik terakhir
              const fits = ctx.measureText(txt).width <= (el.width || 0) * (visible.length > 1 ? 1.05 : 1.6) + 4;
              if (!fits && j !== lastIdx) return;
              if (!fits && visible.length > 1) {
                if (vi === 0 && !neg && !spec._noPill) pills.push({ txt, x: el.x, y: el.y, strong: true });
                return;
              }
              ctx.textAlign = !fits && j === lastIdx ? "right" : "center";
              const x = !fits && j === lastIdx ? el.x + (el.width || 0) / 2 + 2 : el.x;
              if (!fits && visible.length > 1) ctx.fillStyle = vi === 0 ? pal.text : pal.soft;
              ctx.fillText(txt, x, el.y + (neg ? 9 : -9) - (!fits && visible.length > 1 && vi === 0 ? 10 : 0));
            }
          });
        });
        ctx.restore();
        pills.forEach((p) => drawValuePill(chart, p.txt, p.x, p.y, pal, p.strong));
      },
    };
  }

  // Garis bergaya minimal (semua grafik garis): seri aktif berwarna tinta, sisanya abu-abu
  // tipis, kurva halus tanpa titik. Seri aktif = garis terdekat dengan kursor/sentuhan.
  // <= 6 seri: seri utama aktif saat diam, setiap garis diberi label ujung (nama + angka),
  // chip legenda, dan tooltip memuat semua seri. > 6 seri (mis. PDRB 17 kategori): hanya
  // garis aktif yang diberi label; saat diam aktif = nilai terakhir terbesar yang tampak.
  function makroMinimalLine(spec, pal, isDark) {
    const n = spec.datasets.length;
    const few = n <= 6;
    const lastIdxOf = (data) => {
      let k = -1;
      data.forEach((v, j) => {
        if (v != null) k = j;
      });
      return k;
    };
    const lastVal = (d) => {
      const k = lastIdxOf(d.data);
      return k < 0 ? -Infinity : d.data[k];
    };
    let largest = 0;
    spec.datasets.forEach((d, i) => {
      if (lastVal(d) > lastVal(spec.datasets[largest])) largest = i;
    });
    const defaultIdx = few ? window.PSTViz.mainIndex(spec) : largest;
    const state = { active: defaultIdx };
    const ink = pal.ink;
    const grey = isDark ? "#4a5366" : "#c9ced8";
    const greyText = pal.soft;
    const isActive = (c) => c.datasetIndex === state.active;
    const fmt = (v) => `${formatNumberId(v, typeof spec.labelDecimals === "number" ? spec.labelDecimals : spec.decimals)}${spec.unit === "%" ? "%" : ""}`;

    const datasetStyle = (d) => ({
      label: d.label,
      data: d.data,
      borderColor: (c) => (isActive(c) ? ink : grey),
      backgroundColor: (c) => (isActive(c) ? ink : grey),
      borderWidth: (c) => (isActive(c) ? 2.2 : 1.5),
      borderCapStyle: "round",
      borderJoinStyle: "round",
      fill: false,
      pointRadius: 0,
      pointHitRadius: 0,
      pointHoverRadius: (c) => (isActive(c) || few ? 4 : 0),
      pointHoverBackgroundColor: (c) => (isActive(c) ? ink : pal.card),
      pointHoverBorderColor: (c) => (isActive(c) ? pal.card : grey),
      pointHoverBorderWidth: 2,
      tension: 0.4,
      spanGaps: false,
    });

    // Default saat diam; bila diperbesar dan seri itu keluar layar, pakai yang terbesar yang tampak
    const visibleDefault = (chart) => {
      const area = chart.chartArea;
      const inView = (i) => {
        const el = chart.getDatasetMeta(i).data[lastIdxOf(chart.data.datasets[i].data)];
        return el && area && el.y >= area.top - 1 && el.y <= area.bottom + 1;
      };
      if (!area || inView(defaultIdx)) return defaultIdx;
      let best = -1;
      chart.data.datasets.forEach((d, i) => {
        if (!chart.isDatasetVisible(i) || !inView(i)) return;
        if (best < 0 || lastVal(d) > lastVal(chart.data.datasets[best])) best = i;
      });
      return best < 0 ? defaultIdx : best;
    };
    const setActive = (chart, next) => {
      if (next !== state.active) {
        state.active = next;
        chart.update("none");
      }
    };
    const resetActive = (chart) => setActive(chart, visibleDefault(chart));

    // Seri yang garisnya paling dekat dengan titik (x, y), diinterpolasi antar titik data
    const nearestAt = (chart, x, y) => {
      let best = -1;
      let bestDist = Infinity;
      chart.data.datasets.forEach((_, i) => {
        if (!chart.isDatasetVisible(i)) return;
        const pts = chart.getDatasetMeta(i).data.filter((p) => p && !p.skip);
        for (let k = 0; k < pts.length - 1; k++) {
          const a = pts[k];
          const b = pts[k + 1];
          if (x < a.x || x > b.x) continue;
          const t = b.x === a.x ? 0 : (x - a.x) / (b.x - a.x);
          const dist = Math.abs(a.y + (b.y - a.y) * t - y);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
          break;
        }
      });
      return best;
    };

    const onHover = (evt, _els, chart) => {
      if (n === 1) return;
      const area = chart.chartArea;
      let next = visibleDefault(chart);
      if (evt.type !== "mouseout" && area && evt.x >= area.left && evt.x <= area.right && evt.y >= area.top - 12 && evt.y <= area.bottom + 12) {
        const found = nearestAt(chart, Math.min(Math.max(evt.x, area.left), area.right), evt.y);
        if (found >= 0) next = found;
      }
      setActive(chart, next);
    };

    // Chip legenda: seri aktif bulat penuh tinta, lainnya lingkaran kosong abu-abu
    const legend = {
      display: few && n > 1,
      position: "top",
      align: "start",
      onHover: (_e, item, l) => setActive(l.chart, item.datasetIndex),
      onLeave: (_e, _item, l) => resetActive(l.chart),
      labels: {
        color: pal.text,
        boxWidth: 7,
        boxHeight: 7,
        usePointStyle: true,
        pointStyle: "circle",
        padding: 12,
        font: { size: 10, weight: "600" },
        generateLabels(chart) {
          return window.Chart.defaults.plugins.legend.labels.generateLabels(chart).map((it) => {
            const on = it.datasetIndex === state.active;
            return Object.assign(it, { fillStyle: on ? ink : "transparent", strokeStyle: on ? ink : grey, lineWidth: 1.6 });
          });
        },
      },
    };

    // Garis aktif digambar ulang di atas garis abu-abu, lalu label ujung (nama + angka)
    const plugin = {
      id: "makroMinimalLine",
      afterDatasetsDraw(chart) {
        const ctx = chart.ctx;
        const area = chart.chartArea;
        const act = state.active;
        if (chart.isDatasetVisible(act)) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(area.left, area.top - 6, area.right - area.left, area.bottom - area.top + 12);
          ctx.clip();
          chart.getDatasetMeta(act).dataset.draw(ctx, area);
          ctx.restore();
        }

        const labels = [];
        chart.data.datasets.forEach((d, i) => {
          if (!chart.isDatasetVisible(i) || (!few && i !== act)) return;
          const k = lastIdxOf(d.data);
          const el = chart.getDatasetMeta(i).data[k];
          if (!el || el.y < area.top - 1 || el.y > area.bottom + 1) return;
          const named = n > 1 && (n <= 3 || i === act);
          labels.push({ i, x: el.x, y: el.y, ly: el.y - 9, name: named ? d.label : "", val: fmt(d.data[k]), on: i === act });
        });
        // Label tidak saling tumpuk: urut dari atas, jarak minimal 13 px
        labels.sort((a, b) => a.ly - b.ly);
        for (let k = 1; k < labels.length; k++) labels[k].ly = Math.max(labels[k].ly, labels[k - 1].ly + 13);

        ctx.save();
        ctx.textBaseline = "bottom";
        ctx.textAlign = "right";
        ctx.lineJoin = "round";
        ctx.lineWidth = 4;
        ctx.strokeStyle = pal.card;
        labels.forEach((l) => {
          ctx.font = `${l.on ? 700 : 600} ${l.on ? 11 : 10}px "Inter", "Segoe UI", sans-serif`;
          const valW = ctx.measureText(l.val).width;
          ctx.strokeText(l.val, l.x, l.ly);
          ctx.fillStyle = l.on ? ink : greyText;
          ctx.fillText(l.val, l.x, l.ly);
          if (!l.name) return;
          ctx.font = `500 ${l.on ? 11 : 10}px "Inter", "Segoe UI", sans-serif`;
          const nameX = l.x - valW - 6;
          ctx.strokeText(l.name, nameX, l.ly);
          ctx.fillStyle = l.on ? pal.text : greyText;
          ctx.fillText(l.name, nameX, l.ly);
        });
        // Titik ujung garis aktif digambar terakhir agar tidak terpotong halo label lain
        labels
          .filter((l) => l.on)
          .forEach((l) => {
            ctx.beginPath();
            ctx.arc(l.x, l.y, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = ink;
            ctx.fill();
          });
        ctx.restore();
      },
    };

    const tooltipFilter = few ? undefined : (item) => item.datasetIndex === state.active;
    return { state, datasetStyle, onHover, plugin, legend, tooltipFilter, resetActive };
  }

  // Skala bersama untuk small-multiples (mis. m-to-m tiap tahun)
  function makroSharedRange(topic, key) {
    let min = 0;
    let max = 0;
    topic.charts
      .filter((c) => c.sameScale === key)
      .forEach((c) =>
        c.datasets.forEach((d) =>
          d.data.forEach((v) => {
            if (v == null) return;
            min = Math.min(min, v);
            max = Math.max(max, v);
          })
        )
      );
    return { min, max };
  }

  // Satu grafik Chart.js dari spesifikasinya. Bentuknya mengikuti PSTViz.form(spec);
  // dipakai kartu grafik dan tampilan perbesar (opts.expanded, opts.resetBtn).
  function createMakroChart(spec, canvas, topic, opts) {
    opts = opts || {};
    if (typeof window.Chart === "undefined") {
      const wrap = canvas.parentElement;
      if (wrap) {
        wrap.innerHTML = `<div class="chart-offline-fallback">Pustaka grafik (vendor/chart.umd.js) gagal dimuat. Coba muat ulang halaman.</div>`;
      }
      return null;
    }
    const expanded = Boolean(opts.expanded);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const pal = makroChartPalette(isDark);
    const noAnim = prefersReducedMotion() || skipChartAnimOnce || chartsPrinting;
    const F = window.PSTViz.form(spec);
    const horizontal = spec.kind === "hbar" || spec.kind === "pyramid";
    const isLine = spec.kind === "line";
    const valueAxis = horizontal ? "x" : "y";
    const catAxis = horizontal ? "y" : "x";
    const multi = spec.datasets.length > 1;
    const toneOf = (t) => (t === "ink" ? pal.inkLine : pal[t] || pal.a);
    const mainIdx = window.PSTViz.mainIndex(spec);

    // Tampilan: urutan baris diverging menurut periode terakhir (data asli tidak diubah)
    let view = Object.assign({}, spec, { _noPill: Boolean(window.PSTViz.headline(spec)) });
    if (F === "hdiverging") {
      const last = spec.datasets.length - 1;
      const idx = window.PSTViz.order(spec, last);
      view = Object.assign(view, {
        labels: idx.map((j) => spec.labels[j]),
        datasets: spec.datasets.map((d) => Object.assign({}, d, { data: idx.map((j) => d.data[j]) })),
        _labelOnly: multi ? last : null,
      });
    } else if (F === "columns" && spec.labels.length >= 4) {
      view._avg = window.PSTViz.average(spec.datasets[0].data);
    }

    const barGrad = (from, to) => (c) => {
      const area = c.chart.chartArea;
      if (!area) return from;
      const g = horizontal
        ? c.chart.ctx.createLinearGradient(area.left, 0, area.right, 0)
        : c.chart.ctx.createLinearGradient(0, area.bottom, 0, area.top);
      g.addColorStop(0, to);
      g.addColorStop(1, from);
      return g;
    };
    const minimal = isLine ? makroMinimalLine(spec, pal, isDark) : null;
    const context = hexAlpha(isDark ? "#8792a8" : "#9aa3b5", isDark ? 0.4 : 0.45);
    const datasets = view.datasets.map((d, i) => {
      if (minimal) return minimal.datasetStyle(d);
      let color = toneOf(d.tone);
      if (F === "compare") color = i === mainIdx ? pal.a : pal.mute;
      const data = spec.kind === "pyramid" && i === 0 ? d.data.map((v) => (v == null ? v : -v)) : d.data;
      let lastIdx = -1;
      data.forEach((v, j) => {
        if (v != null) lastIdx = j;
      });
      let bg = color;
      if (F === "hdiverging") {
        const emph = !multi || i === view.datasets.length - 1;
        bg = emph ? data.map((v) => (v != null && v < 0 ? pal.neg : pal.a)) : context;
      } else if (!multi && !horizontal && spec.kind !== "pyramid") {
        // Kolom tunggal: semua lembut, periode terakhir ditonjolkan
        const signed = Boolean(spec.signed);
        const soft = barGrad(pal.a2, hexAlpha(pal.a2, 0.35));
        const strong = barGrad(pal.a, hexAlpha(pal.a, 0.55));
        bg = (c) => {
          const v = data[c.dataIndex];
          if (signed && v != null && v < 0) return pal.neg;
          return c.dataIndex === lastIdx ? strong(c) : soft(c);
        };
      }
      return {
        label: d.label,
        data,
        backgroundColor: bg,
        hoverBackgroundColor: F === "hdiverging" ? bg : color,
        borderWidth: spec.stacked ? 1.5 : 0,
        borderColor: pal.card,
        borderRadius: spec.stacked ? 5 : horizontal ? 5 : 7,
        borderSkipped: spec.stacked ? false : "start",
        maxBarThickness: horizontal ? 18 : 34,
        barPercentage: horizontal ? 0.86 : multi && !spec.stacked ? 0.86 : 0.7,
        categoryPercentage: horizontal ? 0.82 : 0.78,
      };
    });

    const labelsOn = spec.valueLabels !== "none";
    const valueTicks = {
      display: isLine || !labelsOn || Boolean(spec.stacked) || spec.kind === "pyramid",
      color: pal.soft,
      font: { size: expanded ? 11 : 9.5 },
      maxTicksLimit: 5,
      callback: (v) => formatNumberId(spec.kind === "pyramid" ? Math.abs(v) : v, v === 0 || Math.abs(v) >= 100 || spec.decimals === 0 ? 0 : 1),
    };
    const scales = {
      [catAxis]: {
        stacked: Boolean(spec.stacked),
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: pal.soft,
          font: { size: expanded ? 11 : horizontal ? 10 : 9.5 },
          autoSkip: !horizontal,
          maxRotation: 0,
          padding: horizontal ? 6 : 3,
          callback(value) {
            const lbl = this.getLabelForValue(value);
            // Batas karakter ikut lebar grafik (HP sempit), maksimal sesuai lebar kartu
            const byWidth = Math.floor((this.chart.width * 0.38) / 5.6);
            const max = Math.max(10, Math.min(byWidth, expanded ? 60 : (spec.span || 1) >= 3 ? 40 : (spec.span || 1) === 2 ? 30 : 16));
            return horizontal && lbl.length > max ? lbl.slice(0, max - 1) + "…" : lbl;
          },
        },
      },
      [valueAxis]: {
        stacked: Boolean(spec.stacked),
        beginAtZero: !isLine,
        grace: isLine ? "15%" : "8%",
        grid: { color: pal.grid, drawTicks: false, lineWidth: 1 },
        border: { display: false, dash: isLine ? [2, 4] : [3, 4] },
        ticks: valueTicks,
      },
    };
    if (spec.sameScale && topic) {
      const r = makroSharedRange(topic, spec.sameScale);
      scales[valueAxis].min = Math.floor(r.min * 2) / 2;
      scales[valueAxis].max = Math.ceil(r.max * 2) / 2;
    }
    if (spec.kind === "pyramid") {
      const m = Math.max(...spec.datasets.flatMap((d) => d.data.map((v) => Math.abs(v || 0))));
      scales.x.min = -m * 1.22;
      scales.x.max = m * 1.22;
      scales.y.stacked = true;
      scales.x.stacked = true;
    }

    const unitSuffix = spec.unit ? (spec.unit === "%" ? "%" : ` ${spec.unit}`) : "";
    const config = {
      type: isLine ? "line" : "bar",
      data: { labels: view.labels, datasets },
      plugins: minimal ? [makroValueLabelPlugin(view, pal), minimal.plugin] : [makroValueLabelPlugin(view, pal)],
      options: {
        indexAxis: horizontal ? "y" : "x",
        responsive: true,
        maintainAspectRatio: false,
        animation: noAnim ? false : { duration: 420, easing: "easeOutQuart" },
        interaction: { mode: "index", intersect: false, axis: horizontal ? "y" : "x" },
        onHover: minimal ? minimal.onHover : undefined,
        layout: { padding: { top: (labelsOn && !horizontal) || isLine ? 26 : 4, right: isLine ? 8 : horizontal ? 34 : 6, left: view._avg != null ? 44 : horizontal ? 2 : 0, bottom: 0 } },
        plugins: {
          legend: minimal
            ? minimal.legend
            : {
                display: multi,
                position: "top",
                align: "start",
                labels: { color: pal.text, boxWidth: 7, boxHeight: 7, usePointStyle: true, pointStyle: "circle", padding: 10, font: { size: 10, weight: "600" } },
              },
          tooltip: {
            backgroundColor: pal.card,
            titleColor: pal.soft,
            bodyColor: pal.ink,
            borderColor: pal.grid,
            borderWidth: 1,
            padding: { x: 12, y: 10 },
            cornerRadius: 12,
            caretSize: 0,
            usePointStyle: true,
            boxWidth: 7,
            boxHeight: 7,
            boxPadding: 5,
            titleFont: { size: 10.5, weight: "600" },
            bodyFont: { size: 12, weight: "700" },
            filter: minimal ? minimal.tooltipFilter : undefined,
            itemSort: isLine ? (a, b) => (b.parsed.y ?? -Infinity) - (a.parsed.y ?? -Infinity) : undefined,
            footerColor: pal.soft,
            footerFont: { size: 10, weight: "600" },
            callbacks: {
              footer: () => (view._avg != null ? `Rerata: ${formatNumberId(view._avg, spec.decimals)}${unitSuffix}` : ""),
              label(c) {
                const raw = horizontal ? c.parsed.x : c.parsed.y;
                if (raw === null || raw === undefined) return ` ${c.dataset.label}: belum tersedia`;
                const v = spec.kind === "pyramid" ? Math.abs(raw) : raw;
                return ` ${c.dataset.label}: ${formatNumberId(v, spec.decimals)}${unitSuffix}`;
              },
            },
          },
        },
        scales,
      },
    };

    const zoomable = Boolean((spec.zoom || (expanded && F !== "pyramid")) && window.Chart.registry.plugins.get("zoom"));
    const resetBtn = opts.resetBtn || document.querySelector(`[data-zoom-reset="${spec.id}"]`);
    const zoomChanged = (chart) => {
      if (resetBtn) resetBtn.hidden = !chart.isZoomedOrPanned();
      if (minimal) minimal.resetActive(chart);
    };
    if (zoomable) {
      if (spec.zoom) scales[valueAxis].min = 0;
      scales[valueAxis].ticks.includeBounds = false;
      scales[valueAxis].ticks.maxTicksLimit = 7;
      config.options.plugins.zoom = {
        limits: {
          [valueAxis]: { min: spec.zoom ? 0 : "original", max: "original", minRange: spec.zoom ? 5 : 0.01 },
          [catAxis]: { min: "original", max: "original", minRange: 1 },
        },
        zoom: {
          mode: "xy",
          drag: { enabled: true, threshold: 8, backgroundColor: hexAlpha(pal.a, 0.12), borderColor: hexAlpha(pal.a, 0.6), borderWidth: 1 },
          pinch: { enabled: true },
          wheel: { enabled: true, modifierKey: "ctrl", speed: 0.15 },
          onZoomComplete: ({ chart }) => zoomChanged(chart),
        },
      };
    }

    const chartInstance = new window.Chart(canvas.getContext("2d"), config);
    if (zoomable) {
      // Hammer memblokir gulir halaman di atas kanvas; geser satu jari tetap menggulir,
      // cubit dua jari untuk memperbesar
      canvas.style.touchAction = "pan-y";
      canvas.addEventListener("dblclick", () => {
        chartInstance.resetZoom("none");
        zoomChanged(chartInstance);
      });
      if (resetBtn) {
        resetBtn.hidden = true;
        resetBtn.onclick = () => {
          chartInstance.resetZoom("none");
          zoomChanged(chartInstance);
        };
      }
    }
    return chartInstance;
  }

  function renderMakroCharts(topic) {
    destroyActiveCharts();
    if (!topic || !Array.isArray(topic.charts) || !topic.charts.length) return;

    const buildChart = (spec) => {
      const canvas = document.getElementById(spec.id);
      if (!canvas || !canvas.isConnected) return;
      const chart = createMakroChart(spec, canvas, topic);
      if (chart) activeCharts.push({ id: spec.id, chart, spec, canvas });
    };
    scheduleMakroCharts(topic.charts, buildChart);

    // Tombol perbesar per grafik
    dom.readerContainer.querySelectorAll("[data-expand-chart]").forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const chartId = btn.getAttribute("data-expand-chart");
        const owner = allMakroTopics.find((t) => (t.charts || []).some((c) => c.id === chartId));
        const spec = owner && owner.charts.find((c) => c.id === chartId);
        if (spec) openVizExpand(spec, owner, btn);
      });
    });

    // Tombol unduh data (Excel) per grafik
    dom.readerContainer.querySelectorAll("[data-download-chart]").forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const chartId = btn.getAttribute("data-download-chart");
        const found = activeCharts.find((c) => c.id === chartId);
        const spec = found ? found.spec : allMakroTopics.flatMap((t) => t.charts || []).find((c) => c.id === chartId);
        if (spec) {
          downloadChartData(spec);
          // Konfirmasi: ikon unduh berganti centang (crossfade + blur) dan berdenyut
          flashIconDone(btn);
          pulseConfirm(btn, "#15803d");
        } else {
          showToast("Data grafik tidak ditemukan");
        }
      });
    });
  }

  // Doherty: hanya grafik yang tampak yang dibangun saat halaman dibuka; sisanya
  // dibangun saat kartunya masuk layar, sekaligus tersingkap lewat topeng bergeser.
  function scheduleMakroCharts(specs, build) {
    const items = specs
      .map((spec) => {
        const canvas = document.getElementById(spec.id);
        return canvas ? { spec, card: canvas.closest(".viz-card") || canvas } : null;
      })
      .filter(Boolean);
    const animate = !prefersReducedMotion();
    let batch = 0;
    let batchTimer = 0;
    const run = (spec, card) => {
      if (!pendingChartBuilds.has(spec.id)) return;
      pendingChartBuilds.delete(spec.id);
      build(spec);
      if (card.classList.contains("is-masked")) {
        revealVizCard(card, batch++);
        clearTimeout(batchTimer);
        batchTimer = setTimeout(() => {
          batch = 0;
        }, 160);
      }
      card.setAttribute("data-revealed", "1");
    };
    items.forEach(({ spec, card }) => {
      pendingChartBuilds.set(spec.id, () => run(spec, card));
      if (animate && !card.hasAttribute("data-revealed")) card.classList.add("is-masked");
    });
    if (typeof IntersectionObserver !== "function" || chartsPrinting) {
      items.forEach(({ spec, card }) => run(spec, card));
      return;
    }
    chartObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (chartObserver) chartObserver.unobserve(entry.target);
          const fn = pendingChartBuilds.get(entry.target.getAttribute("data-chart-for"));
          if (fn) fn();
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.06 }
    );
    items.forEach(({ spec, card }) => {
      card.setAttribute("data-chart-for", spec.id);
      chartObserver.observe(card);
    });
  }

  // Kartu grafik tersingkap dari atas ke bawah (mask-position bergeser), berurutan per batch
  function revealVizCard(card, index) {
    card.style.animationDelay = `${Math.min(index, 5) * 60}ms`;
    card.classList.add("is-revealing");
    const done = (e) => {
      if (e && e.target !== card) return;
      card.removeEventListener("animationend", done);
      card.classList.remove("is-masked", "is-revealing");
      card.style.animationDelay = "";
    };
    card.addEventListener("animationend", done);
    setTimeout(done, 1500);
  }

  // Cetak: semua grafik yang belum masuk layar dibangun dulu, tanpa animasi
  function flushPendingCharts() {
    chartsPrinting = true;
    if (chartObserver) {
      chartObserver.disconnect();
      chartObserver = null;
    }
    Array.from(pendingChartBuilds.values()).forEach((fn) => fn());
    document
      .querySelectorAll(".viz-card.is-masked")
      .forEach((card) => card.classList.remove("is-masked", "is-revealing"));
  }

  // =========================================================================
  // Sidebar Rendering & Filtering
  // =========================================================================
  function isMobileViewport() {
    return window.innerWidth <= 960;
  }

  function setMobileSidebar(open) {
    state.mobileSidebarOpen = open;
    dom.appLayout.classList.toggle("mobile-sidebar-open", open);
    dom.sidebarBackdrop.classList.toggle("hidden", !open);
    dom.sidebarToggleBtn.setAttribute("aria-expanded", String(open));
  }

  function toggleSidebar() {
    if (isMobileViewport()) {
      setMobileSidebar(!state.mobileSidebarOpen);
    } else {
      state.sidebarDesktopCollapsed = !state.sidebarDesktopCollapsed;
      dom.appLayout.classList.toggle("sidebar-collapsed", state.sidebarDesktopCollapsed);
      dom.sidebarToggleBtn.setAttribute("aria-expanded", String(!state.sidebarDesktopCollapsed));
    }
  }

  function buildSearchSnippet(plainText, query) {
    if (!plainText || !query) return "";
    const lowerText = plainText.toLowerCase();
    const terms = query.toLowerCase().trim().split(/\s+/).filter((t) => t.length >= 2);
    let pos = lowerText.indexOf(query.toLowerCase().trim());
    if (pos === -1) {
      for (const term of terms) {
        pos = lowerText.indexOf(term);
        if (pos !== -1) break;
      }
    }
    if (pos === -1) return "";
    const start = Math.max(0, pos - 38);
    const end = Math.min(plainText.length, pos + 95);
    let snippet = plainText.slice(start, end).replace(/\s+/g, " ").trim();
    if (start > 0) snippet = "…" + snippet;
    if (end < plainText.length) snippet += "…";
    return applySafeHighlight(escapeHtml(snippet), query);
  }

  function topicMatchesFilter(topic, query, catFilter) {
    if (catFilter !== "all" && topic.jenis !== catFilter) {
      return false;
    }
    if (!query) return true;

    const normQ = normalizeText(query);
    if (!normQ) return true;

    // Exact phrase match anywhere in title or body
    if (topic.searchTitle.includes(normQ) || topic.searchBody.includes(normQ)) {
      return true;
    }
    // Multi-word AND match across title + body
    const tokens = normQ.split(" ").filter((t) => t.length >= 2);
    if (!tokens.length) return true;
    const combined = `${topic.searchTitle} ${topic.searchBody}`;
    return tokens.every((tok) => combined.includes(tok));
  }

  // =========================================================================
  // Mode Switcher (SOP & FAQ  <->  Indikator Makro)
  // =========================================================================
  function syncModeSwitcherUI() {
    const isMakro = state.activeMode === "makro" && Boolean(MAKRO);

    // On the search landing neither mode is "current"
    const onLanding = state.activeRoute === "cari";

    if (dom.modeBtnSop && dom.modeBtnMakro) {
      const sopOn = !isMakro && !onLanding;
      const makroOn = isMakro && !onLanding;
      dom.modeBtnSop.classList.toggle("active", sopOn);
      dom.modeBtnSop.setAttribute("aria-selected", String(sopOn));
      dom.modeBtnMakro.classList.toggle("active", makroOn);
      dom.modeBtnMakro.setAttribute("aria-selected", String(makroOn));
    }

    if (dom.sopFilterPills) dom.sopFilterPills.classList.toggle("hidden", isMakro);
    if (dom.sopShortcuts) dom.sopShortcuts.classList.toggle("hidden", isMakro);
    if (dom.makroShortcuts) dom.makroShortcuts.classList.toggle("hidden", !isMakro);
    if (dom.sidebarFooter) dom.sidebarFooter.classList.toggle("hidden", isMakro);

    if (dom.sidebarSearch) {
      dom.sidebarSearch.placeholder = isMakro
        ? "Cari indikator, survei, catatan (mis. IPM, KSA, IHK)..."
        : "Cari nomor, judul, isi (mis. Romantik, SKD)...";
    }
  }

  function switchAppMode(targetMode) {
    if (targetMode === "makro" && !MAKRO) return;
    if (state.activeMode === targetMode && state.activeRoute !== "cari") return;

    state.activeMode = targetMode;
    saveActiveMode(targetMode);

    // Clear sidebar search when switching modes for clean navigation
    state.searchQuery = "";
    state.activeHighlightQuery = "";
    if (dom.sidebarSearch) dom.sidebarSearch.value = "";

    const targetHash =
      targetMode === "makro"
        ? `#${state.lastMakroRoute || "makro-ringkasan"}`
        : `#${state.lastSopRoute || "beranda"}`;

    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      handleRouteChange();
    }
  }

  function makroMatchesSearch(topic, query) {
    if (!query) return true;
    const normQ = normalizeText(query);
    if (!normQ) return true;
    if (topic.searchTitle.includes(normQ) || topic.searchBody.includes(normQ)) {
      return true;
    }
    const tokens = normQ.split(" ").filter((t) => t.length >= 2);
    if (!tokens.length) return true;
    const combined = `${topic.searchTitle} ${topic.searchBody}`;
    return tokens.every((tok) => combined.includes(tok));
  }

  // =========================================================================
  // Tree Sidebar: parent rows (outline icon + bold label + count) with
  // indented child rows on a vertical guide line; dashed rules between rows.
  // Styles live in style.css under "Tree Sidebar".
  // =========================================================================
  const TREE_ICON_PATHS = {
    SOP: '<rect x="8" y="2" width="8" height="4" rx="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path>',
    FAQ: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path>',
    Lampiran: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"></path>',
  };

  function treeIcon(name, tone) {
    const paths = TREE_ICON_PATHS[name] || TREE_ICON_PATHS.SOP;
    return `<span class="tree-icon${tone ? ` tone-${tone}` : ""}" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg></span>`;
  }

  const TREE_CHEVRON =
    '<svg class="bagian-chevron" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';

  const MAKRO_SIDEBAR_GROUPS = (() => {
    const groups = [
      { judul: "Sosial & Kependudukan", tone: "orange", nomor: ["01", "02", "03", "04"] },
      { judul: "Ekonomi & Harga", tone: "green", nomor: ["05", "06", "07", "08"] },
      { judul: "Sektoral", tone: "", nomor: ["09", "10"] },
    ];
    const listed = new Set(groups.flatMap((g) => g.nomor));
    const rest = allMakroTopics.map((t) => t.nomor).filter((n) => !listed.has(n));
    if (rest.length) groups.push({ judul: "Lainnya", tone: "", nomor: rest });
    return groups;
  })();

  function renderMakroSidebar() {
    const query = state.searchQuery.trim();
    dom.clearSearchBtn.classList.toggle("hidden", query.length === 0);
    if (dom.navMakroSummaryLink) {
      dom.navMakroSummaryLink.classList.toggle("active", state.activeRoute === "makro-ringkasan");
    }

    const matching = allMakroTopics.filter((mt) => makroMatchesSearch(mt, query));

    if (matching.length === 0) {
      dom.sidebarNav.innerHTML = `
        <div class="sidebar-empty">
          Tidak ditemukan indikator makro untuk <strong>"${escapeHtml(query)}"</strong>.
          <br /><br />
          Coba kata kunci seperti <em>IPM</em>, <em>PDRB</em>, <em>IHK</em>, <em>Susenas</em>, <em>Sakernas</em>, atau <em>KSA</em>.
        </div>
      `;
    } else {
      const itemHtml = (mt) => {
        const isActive = mt.id === state.activeRoute;
        const titleHtml = query
          ? applySafeHighlight(escapeHtml(mt.judul), query)
          : escapeHtml(mt.judul);
        const snippetHtml = query ? buildSearchSnippet(mt.plainText, query) : "";
        return `
          <li>
            <a
              href="#${mt.id}"
              class="makro-nav-link tree-row tree-child ${isActive ? "active" : ""}"
              data-makro-id="${mt.id}"
            >
              <span class="tree-text">${titleHtml}</span>
              ${snippetHtml ? `<span class="topic-snippet">${snippetHtml}</span>` : ""}
            </a>
          </li>
        `;
      };

      const groupsHtml = MAKRO_SIDEBAR_GROUPS.map((group) => {
        const members = matching.filter((mt) => group.nomor.includes(mt.nomor));
        if (!members.length) return "";
        const hasActive = members.some((mt) => mt.id === state.activeRoute);
        return `
          <div class="tree-group expanded">
            <div class="tree-row tree-parent tree-static ${hasActive ? "has-active" : ""}">
              ${treeIcon("folder", group.tone)}
              <span class="tree-text">${escapeHtml(group.judul)}</span>
              <span class="tree-count">${members.length}</span>
            </div>
            <ul class="tree-children">${members.map(itemHtml).join("")}</ul>
          </div>
        `;
      }).join("");

      dom.sidebarNav.innerHTML = `<div class="tree"><p class="tree-label">Indikator Makro</p>${groupsHtml}</div>`;
    }

    if (query.length > 0) {
      dom.searchStatus.classList.remove("hidden");
      dom.searchStatus.innerHTML = `<span>Menampilkan <strong>${matching.length}</strong> dari ${allMakroTopics.length} bagian indikator makro</span>`;
    } else {
      dom.searchStatus.classList.add("hidden");
    }
  }

  function renderSidebar() {
    // Sidebar tidak dipakai lagi (navigasi pindah ke tengah halaman);
    // yang tersisa hanya sinkronisasi tombol mode di topbar.
    syncModeSwitcherUI();
  }

  // =========================================================================
  // Navigasi SOP di tengah halaman Beranda: dropdown per bagian
  // =========================================================================
  const SOP_NAV_FILTERS = [
    ["all", "Semua"],
    ["SOP", "SOP"],
    ["FAQ", "FAQ"],
    ["Lampiran", "Lampiran"],
  ];

  const DROP_CHEVRON =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function sopNavHtml() {
    const pills = SOP_NAV_FILTERS.map(([value, label]) => {
      const on = state.categoryFilter === value;
      return `<button type="button" class="sopnav-pill${on ? " active" : ""}" data-sopnav-filter="${value}" role="tab" aria-selected="${on}">${label}</button>`;
    }).join("");
    return `
      <section class="sopnav" aria-labelledby="sopNavTitle">
        <div class="sopnav-head">
          <h2 class="toc-section-title" id="sopNavTitle">Bagian Pedoman</h2>
          <a href="#buku-tamu" class="sopnav-check">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path><path d="M9 7h7M9 11h5"></path></svg>
            <span>Buku Tamu</span>
          </a>
        </div>
        <div class="sopnav-tools">
          <label class="sopnav-search">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <span class="sr-only">Cari pokok bahasan SOP dan FAQ</span>
            <input type="search" id="sopNavSearch" value="${escapeHtml(state.searchQuery)}" placeholder="Cari nomor, judul, isi (mis. Romantik, SKD)…" autocomplete="off" spellcheck="false" />
          </label>
          <div class="sopnav-pills" role="tablist" aria-label="Filter kategori">${pills}</div>
        </div>
        <p class="sopnav-status" id="sopNavStatus" aria-live="polite" hidden></p>
        <div class="sopnav-list" id="sopNavList"></div>
      </section>`;
  }

  function renderSopNavList() {
    const list = document.getElementById("sopNavList");
    if (!list) return;
    const status = document.getElementById("sopNavStatus");
    const query = state.searchQuery.trim();
    const cat = state.categoryFilter;
    let count = 0;
    const html = DATA.bagian
      .map((bag) => {
        const topics = bag.topik
          .map((t) => topicById.get(t.id))
          .filter((t) => t && topicMatchesFilter(t, query, cat));
        if (!topics.length) return "";
        count += topics.length;
        // Saat mencari semua bagian yang cocok terbuka; selain itu hanya bagian terakhir
        const open = query.length > 0 || state.openBagian === bag.id;
        const rows = topics
          .map((t) => {
            const title = query ? applySafeHighlight(escapeHtml(t.judul), query) : escapeHtml(t.judul);
            const snippet = query ? buildSearchSnippet(t.plainText, query) : "";
            const isLast = t.id === state.lastSopRoute;
            return `
              <li>
                <a href="#${t.id}" class="sopnav-link${isLast ? " is-last" : ""}" data-sopnav-topic="${t.id}">
                  <span class="sopnav-tnum">${t.nomor}</span>
                  <span class="sopnav-ttext">
                    <span class="sopnav-ttitle">${title}</span>
                    ${snippet ? `<span class="sopnav-snip">${snippet}</span>` : ""}
                  </span>
                  ${isLast ? `<span class="sopnav-last">Terakhir dibuka</span>` : ""}
                </a>
              </li>`;
          })
          .join("");
        return `
          <details class="sopnav-item" data-bagian-id="${bag.id}"${open ? " open" : ""}>
            <summary class="sopnav-sum">
              ${treeIcon(bag.kategori)}
              <span class="sopnav-btitle">${escapeHtml(bag.judul)}</span>
              <span class="sopnav-count">${topics.length}</span>
              <span class="sopnav-chev">${DROP_CHEVRON}</span>
            </summary>
            <ul class="sopnav-topics">${rows}</ul>
          </details>`;
      })
      .join("");
    list.innerHTML =
      html ||
      `<p class="sopnav-empty">Tidak ditemukan pokok bahasan untuk <strong>"${escapeHtml(query)}"</strong>. Coba kata kunci lain seperti <em>data mikro</em>, <em>Romantik</em>, <em>SKD</em>, atau <em>tarif nol rupiah</em>.</p>`;
    if (status) {
      const filtering = query.length > 0 || cat !== "all";
      status.hidden = !filtering;
      status.innerHTML = filtering
        ? `Menampilkan <strong>${count}</strong> dari ${DATA.meta.totalTopik} pokok bahasan`
        : "";
    }
  }

  function bindSopNav() {
    const root = dom.readerContainer.querySelector(".sopnav");
    if (!root) return;
    const input = root.querySelector("#sopNavSearch");
    const list = root.querySelector("#sopNavList");
    let debounce = 0;
    const flush = () => {
      clearTimeout(debounce);
      state.searchQuery = input.value;
      renderSopNavList();
    };
    input.addEventListener("input", () => {
      clearTimeout(debounce);
      // Doherty: daftar ikut berubah < 100 ms setelah mengetik
      debounce = setTimeout(flush, 60);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && input.value) {
        e.stopPropagation();
        input.value = "";
        flush();
      } else if (e.key === "Enter" && input.value.trim()) {
        flush();
        const first = list.querySelector(".sopnav-link");
        if (first) {
          state.activeHighlightQuery = input.value.trim();
          window.location.hash = first.getAttribute("href");
        }
      }
    });
    root.querySelectorAll("[data-sopnav-filter]").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.categoryFilter = pill.getAttribute("data-sopnav-filter") || "all";
        root.querySelectorAll("[data-sopnav-filter]").forEach((p) => {
          const on = p === pill;
          p.classList.toggle("active", on);
          p.setAttribute("aria-selected", String(on));
        });
        renderSopNavList();
        stageIn(list.querySelectorAll(".sopnav-item"), 0, 22);
      });
    });
    list.addEventListener("click", (e) => {
      if (e.target.closest("[data-sopnav-topic]")) state.activeHighlightQuery = state.searchQuery.trim();
    });
    bindSmoothDetails(list, ".sopnav-item", {
      exclusive: true,
      onToggle: (d, open) => {
        const id = d.getAttribute("data-bagian-id");
        if (open) state.openBagian = id;
        else if (state.openBagian === id) state.openBagian = null;
      },
    });
  }

  // Breadcrumb bagian sebagai dropdown: lompat ke pokok bahasan lain tanpa sidebar/pager
  function crumbDropHtml(label, items, currentId, allHref, allLabel, headText) {
    const links = items
      .map((t) => {
        const cur = t.id === currentId;
        return `<a href="#${t.id}" class="crumb-link${cur ? " is-current" : ""}"${cur ? ' aria-current="page"' : ""}><span class="crumb-num">${escapeHtml(t.nomor)}</span><span>${escapeHtml(t.judul)}</span></a>`;
      })
      .join("");
    return `
      <div class="crumb-drop">
        <button type="button" class="crumb-btn" aria-expanded="false" aria-controls="crumbMenu" aria-haspopup="true">
          <span>${escapeHtml(label)}</span>
          <span class="crumb-chev">${DROP_CHEVRON}</span>
        </button>
        <div class="crumb-menu" id="crumbMenu" hidden>
          <p class="crumb-menu-head">${escapeHtml(headText)}</p>
          <div class="crumb-links">${links}</div>
          <a href="${allHref}" class="crumb-all">${escapeHtml(allLabel)}</a>
        </div>
      </div>`;
  }

  function sopCrumbHtml(topic) {
    const bag = DATA.bagian.find((b) => b.nomor === topic.bagianNomor);
    const label = `Bagian ${topic.bagianNomor} · ${topic.bagianJudul}`;
    if (!bag) return `<span>${escapeHtml(label)}</span>`;
    return crumbDropHtml(
      label,
      bag.topik,
      topic.id,
      "#beranda",
      "Semua bagian pedoman →",
      `${bag.topik.length} pokok bahasan di bagian ini`
    );
  }

  function bindCrumbDrop() {
    const btn = dom.readerContainer.querySelector(".crumb-btn");
    const pop = dom.readerContainer.querySelector("#crumbMenu");
    bindPopover(btn, pop, {
      radius: 14,
      onOpen: (menu) => {
        const box = menu.querySelector(".crumb-links");
        const cur = menu.querySelector(".is-current");
        if (box && cur) box.scrollTop = Math.max(0, cur.offsetTop - box.offsetTop - 40);
        stageIn(menu.querySelectorAll(".crumb-link"), 60, 16);
      },
    });
  }
  // =========================================================================
  // Main Reading Area Rendering (Beranda & 60 Topics)
  // =========================================================================
  function renderBeranda() {
    const p = DATA.pengantar;

    const html = `
      <section class="hero-banner">
        <div class="hero-kicker">Badan Pusat Statistik Kabupaten Bone</div>
        <h1 class="hero-title">SOP &amp; FAQ Pelayanan Statistik Terpadu (PST)</h1>
        <div class="hero-stats">
          <span class="hero-stat-pill">11 Bagian</span>
          <span class="hero-stat-pill">${DATA.meta.totalTopik} Pokok Bahasan</span>
          <span class="hero-stat-pill">Template Siap Salin</span>
        </div>
      </section>

      ${sopNavHtml()}
    `;

    dom.readerContainer.innerHTML = html;
    document.title = "SOP & FAQ · MACCA PST";
    renderSopNavList();
    bindSopNav();
    stageIn(dom.readerContainer.querySelectorAll(".sopnav-head, .sopnav-tools, .sopnav-item"), 60, 28);
  }

  function renderStandardBlocks(topic, highlightQuery) {
    return topic.blocks
      .map((blk) => {
        if (blk.type === "callout") {
          const variantClass =
            blk.variant === "warning"
              ? "callout-warning"
              : blk.variant === "schedule"
              ? "callout-schedule"
              : "";
          return `<div class="callout ${variantClass}">${formatInlineText(blk.text, highlightQuery)}</div>`;
        }
        if (blk.type === "paragraph") {
          return `<p>${formatInlineText(blk.text, highlightQuery)}</p>`;
        }
        if (blk.type === "ol") {
          const items = blk.items
            .map((it) => `<li>${formatInlineText(it, highlightQuery)}</li>`)
            .join("");
          return `<ol class="doc-ol">${items}</ol>`;
        }
        if (blk.type === "ul") {
          const items = blk.items
            .map((it) => `<li>${formatInlineText(it, highlightQuery)}</li>`)
            .join("");
          return `<ul class="doc-ul">${items}</ul>`;
        }
        if (blk.type === "table") {
          const headHtml = blk.headers
            .map((h) => `<th>${escapeHtml(h)}</th>`)
            .join("");
          const bodyHtml = blk.rows
            .map((row) => {
              // data-label: nama kolom untuk tampilan tabel bertumpuk di HP
              const cells = row
                .map((c, ci) => `<td data-label="${escapeHtml(blk.headers[ci] || "")}">${formatInlineText(c, highlightQuery)}</td>`)
                .join("");
              return `<tr>${cells}</tr>`;
            })
            .join("");
          return `
            <div class="table-wrap">
              <table class="doc-table">
                <thead><tr>${headHtml}</tr></thead>
                <tbody>${bodyHtml}</tbody>
              </table>
            </div>
          `;
        }
        return "";
      })
      .join("");
  }

  function renderChatTemplatesTopic(topic, highlightQuery) {
    const cards = topic.blocks
      .filter((b) => b.type === "chat-template")
      .map((tpl, idx) => {
        return `
          <div class="template-card">
            <div class="template-card-header">
              <span class="template-card-title">
                <span class="template-index">${idx + 1}</span>
                ${escapeHtml(tpl.label)}
              </span>
              <button
                type="button"
                class="copy-btn"
                data-copy-template-idx="${idx}"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                <span>Salin Teks</span>
              </button>
            </div>
            <div class="template-card-body">
              ${formatInlineText(tpl.text, highlightQuery)}
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="callout">
        <strong>Petunjuk penggunaan:</strong> klik tombol <strong>Salin Teks</strong> pada template yang dibutuhkan, lalu ganti bagian bertanda <span class="marker-placeholder">[isian]</span> sesuai data konsumen sebelum dikirim.
      </div>
      <div class="template-grid">${cards}</div>
    `;
  }

  function buildFullLetterPlainText(topic) {
    const lines = topic.blocks
      .filter((b) => b.type === "letter-line")
      .map((b) => b.plain);
    if (lines.length < 7) return lines.join("\n");
    return [
      lines[0],
      lines[1],
      lines[2],
      "",
      lines[3],
      "",
      lines[4],
      "",
      lines[5],
      "",
      lines[6],
    ].join("\n");
  }

  function renderLetterTemplateTopic(topic, highlightQuery) {
    const lines = topic.blocks.filter((b) => b.type === "letter-line");
    const metaLines = lines.slice(0, 3);
    const recipientLine = lines[3];
    const bodyLines = lines.slice(4, lines.length - 1);
    const signatureLine = lines[lines.length - 1];

    return `
      <div class="letter-sheet">
        <div class="letter-toolbar">
          <span class="letter-toolbar-label">Format Resmi Surat Balasan Permintaan Data</span>
          <button type="button" class="copy-btn" id="copyLetterBtn">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Salin Teks</span>
          </button>
        </div>
        <div class="letter-content">
          <div class="letter-meta-block">
            ${metaLines
              .map((l) => `<p class="letter-meta-line">${formatInlineText(l.text, highlightQuery)}</p>`)
              .join("")}
          </div>
          ${recipientLine ? `<p class="letter-recipient">${formatInlineText(recipientLine.text, highlightQuery)}</p>` : ""}
          ${bodyLines
            .map((l) => `<p class="letter-paragraph">${formatInlineText(l.text, highlightQuery)}</p>`)
            .join("")}
          ${signatureLine ? `<p class="letter-signature">${formatInlineText(signatureLine.text, highlightQuery)}</p>` : ""}
        </div>
      </div>
    `;
  }

  function renderTopic(topic) {
    const highlightQuery = state.activeHighlightQuery;
    let bodyHtml = "";
    if (topic.special === "chat-templates") {
      bodyHtml = renderChatTemplatesTopic(topic, highlightQuery);
    } else if (topic.special === "letter-template") {
      bodyHtml = renderLetterTemplateTopic(topic, highlightQuery);
    } else {
      bodyHtml = renderStandardBlocks(topic, highlightQuery);
    }

    const highlightBannerHtml = highlightQuery
      ? `
        <div class="search-highlight-bar">
          <span>Menyorot hasil pencarian: <strong>"${escapeHtml(highlightQuery)}"</strong></span>
          <button type="button" id="clearHighlightBtn" class="btn-outline btn-xs">Hapus Sorotan</button>
        </div>
      `
      : "";

    dom.readerContainer.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#beranda">Beranda</a>
        <span class="breadcrumb-sep">/</span>
        ${sopCrumbHtml(topic)}
      </nav>

      <div class="topic-card">
        <header class="topic-header">
          <h1 class="topic-title">
            <span class="topic-title-num">${topic.nomor}</span>
            <span>${highlightQuery ? applySafeHighlight(escapeHtml(topic.judul), highlightQuery) : escapeHtml(topic.judul)}</span>
          </h1>
          ${renderStatusBadgesHtml(getSopStatusBadges(topic))}
        </header>

        ${highlightBannerHtml}

        <div class="topic-body">
          ${bodyHtml}
        </div>
      </div>
    `;

    document.title = `${topic.jenis} ${topic.nomor}: ${topic.judul} · MACCA PST`;
    bindTopicInteractions(topic);
  }

  function bindTopicInteractions(topic) {
    bindCrumbDrop();

    // Clear search highlight banner
    const clearHlBtn = document.getElementById("clearHighlightBtn");
    if (clearHlBtn) {
      clearHlBtn.addEventListener("click", () => {
        state.activeHighlightQuery = "";
        renderTopic(topic);
      });
    }

    // Lampiran 57: Copy individual chat templates
    if (topic.special === "chat-templates") {
      const templates = topic.blocks.filter((b) => b.type === "chat-template");
      dom.readerContainer.querySelectorAll("[data-copy-template-idx]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const idx = Number(btn.getAttribute("data-copy-template-idx"));
          const tpl = templates[idx];
          if (!tpl) return;
          const ok = await copyTextToClipboard(tpl.text);
          if (ok) {
            const labelSpan = btn.querySelector("span");
            btn.classList.add("copied");
            pulseConfirm(btn, "#15803d");
            if (labelSpan) swapText(labelSpan, "Tersalin ✓");
            showToast(`Template "${tpl.label}" disalin`);
            setTimeout(() => {
              btn.classList.remove("copied");
              if (labelSpan) swapText(labelSpan, "Salin Teks");
            }, 1800);
          } else {
            showToast("Gagal menyalin teks ke clipboard");
          }
        });
      });
    }

    // Lampiran 58: Copy full official letter
    if (topic.special === "letter-template") {
      const copyLetterBtn = document.getElementById("copyLetterBtn");
      if (copyLetterBtn) {
        copyLetterBtn.addEventListener("click", async () => {
          const plainLetter = buildFullLetterPlainText(topic);
          const ok = await copyTextToClipboard(plainLetter);
          if (ok) {
            const labelSpan = copyLetterBtn.querySelector("span");
            copyLetterBtn.classList.add("copied");
            pulseConfirm(copyLetterBtn, "#15803d");
            if (labelSpan) swapText(labelSpan, "Tersalin ✓");
            showToast("Template surat balasan disalin");
            setTimeout(() => {
              copyLetterBtn.classList.remove("copied");
              if (labelSpan) swapText(labelSpan, "Salin Teks");
            }, 1800);
          } else {
            showToast("Gagal menyalin surat ke clipboard");
          }
        });
      }
    }
  }

  // =========================================================================
  // Cheat Sheet Indikator Makro Rendering (Ringkasan & 10 Topik + Chart.js)
  // =========================================================================
  // Sloped folder-tab edge; the end edge is the same shape mirrored in CSS
  const FOLDER_TAB_SIDE_SVG =
    '<svg class="tab-side" viewBox="0 0 24 30" preserveAspectRatio="none" aria-hidden="true"><path d="M24 0C19.5 0 16.6 2.2 15.1 6.2L9.3 23.6C8 27.6 5 30 0 30H24Z" fill="currentColor"/></svg>';

  // Matches the reference: power4.out rise from 200% / scale 1.75, 15 ms stagger
  const EASE_POWER4_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  // =========================================================================
  // Motion kit: pulse konfirmasi, kotak yang tumbuh dari asalnya, ikon/teks
  // crossfade + blur, reveal bermasker, stage-in bertahap, umpan balik tekan.
  // Umpan balik mulai di frame yang sama dan selesai sekitar 400 ms (ambang
  // Doherty); semuanya mati bila pengguna memilih "kurangi gerak".
  // =========================================================================
  const EASE_SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";
  const EASE_IN_QUICK = "cubic-bezier(0.4, 0, 1, 1)";

  function canAnimate(el) {
    return Boolean(el && el.animate) && !prefersReducedMotion();
  }

  // Pulse konfirmasi: tekan-pantul + cincin warna yang memudar
  function pulseConfirm(el, tone) {
    if (!canAnimate(el)) return;
    if (el._release) el._release.cancel();
    if (el._press) el._press.cancel();
    const color =
      tone ||
      getComputedStyle(document.documentElement).getPropertyValue("--viz-accent").trim() ||
      "#1a66db";
    const big = el.offsetWidth > 180;
    el.animate(
      [
        { scale: 1, boxShadow: `0 0 0 0 ${hexAlpha(color, 0.45)}` },
        { scale: big ? 0.99 : 0.9, offset: 0.22 },
        { scale: big ? 1.012 : 1.08, offset: 0.58 },
        { scale: 1, boxShadow: `0 0 0 ${big ? 8 : 10}px ${hexAlpha(color, 0)}` },
      ],
      { duration: 520, easing: "ease-out" }
    );
  }

  // Teks berganti lewat crossfade + blur
  function swapText(el, text) {
    if (!el) return;
    if (!canAnimate(el)) {
      el.textContent = text;
      return;
    }
    if (el._swap) el._swap.cancel();
    const out = el.animate(
      [
        { opacity: 1, filter: "blur(0px)" },
        { opacity: 0, filter: "blur(4px)" },
      ],
      { duration: 110, easing: "ease-in", fill: "forwards" }
    );
    el._swap = out;
    out.onfinish = () => {
      el.textContent = text;
      el._swap = el.animate(
        [
          { opacity: 0, filter: "blur(4px)" },
          { opacity: 1, filter: "blur(0px)" },
        ],
        { duration: 190, easing: "ease-out" }
      );
      out.cancel();
    };
  }

  // Ikon bertumpuk (.ico-stack): ikon A → B lewat crossfade + blur, lalu kembali
  function flashIconDone(btn, ms) {
    const stack = btn && btn.querySelector(".ico-stack");
    if (!stack) return;
    stack.classList.add("is-b");
    btn.classList.add("is-done");
    clearTimeout(btn._doneT);
    btn._doneT = setTimeout(() => {
      stack.classList.remove("is-b");
      btn.classList.remove("is-done");
    }, ms || 1600);
  }

  // Kotak yang tumbuh dari elemen asalnya (tombol) ke ukuran penuh tanpa
  // menskalakan isi: clip-path mulai seukuran tombol + translate ke posisinya.
  function morphBox(el, origin, opts) {
    if (!canAnimate(el)) return null;
    const o = opts || {};
    const radius = o.radius == null ? 14 : o.radius;
    const reverse = Boolean(o.reverse);
    if (el._morph) el._morph.cancel();
    const r = el.getBoundingClientRect();
    const b = origin && origin.isConnected ? origin.getBoundingClientRect() : null;
    const full = {
      clipPath: `inset(0px 0px 0px 0px round ${radius}px)`,
      transform: "translate(0px, 0px)",
      opacity: 1,
    };
    let from;
    if (b && b.width && r.width) {
      const iv = Math.max(0, (r.height - b.height) / 2).toFixed(1);
      const ih = Math.max(0, (r.width - b.width) / 2).toFixed(1);
      const dx = (b.left + b.width / 2 - (r.left + r.width / 2)).toFixed(1);
      const dy = (b.top + b.height / 2 - (r.top + r.height / 2)).toFixed(1);
      const br = Math.min(b.height / 2, parseFloat(getComputedStyle(origin).borderTopLeftRadius) || 8);
      from = {
        clipPath: `inset(${iv}px ${ih}px ${iv}px ${ih}px round ${br}px)`,
        transform: `translate(${dx}px, ${dy}px)`,
        opacity: reverse ? 0 : 0.25,
      };
    } else {
      from = {
        clipPath: `inset(4% 4% 4% 4% round ${radius}px)`,
        transform: "translate(0px, 8px)",
        opacity: 0,
      };
    }
    const anim = el.animate(reverse ? [full, from] : [from, full], {
      duration: o.duration || (reverse ? 220 : 360),
      easing: reverse ? EASE_IN_QUICK : EASE_POWER4_OUT,
      fill: reverse ? "forwards" : "none",
    });
    el._morph = anim;
    return anim;
  }

  // Reveal bermasker: isi tersingkap dari atas ke bawah
  function maskReveal(el, opts) {
    if (!canAnimate(el)) return null;
    const o = opts || {};
    return el.animate(
      [
        { clipPath: "inset(0px 0px 100% 0px)", opacity: 0.3 },
        { clipPath: "inset(0px 0px 0% 0px)", opacity: 1 },
      ],
      { duration: o.duration || 320, delay: o.delay || 0, easing: EASE_POWER4_OUT, fill: "backwards" }
    );
  }

  // Judul naik dari balik garis tepi bawahnya (masker diam di posisi akhir)
  function maskRevealText(el, delay) {
    if (!canAnimate(el)) return null;
    return el.animate(
      [
        { translate: "0 100%", clipPath: "inset(0px 0px 100% 0px)" },
        { translate: "0 0", clipPath: "inset(0px 0px 0% 0px)" },
      ],
      { duration: 380, delay: delay || 0, easing: EASE_POWER4_OUT, fill: "backwards" }
    );
  }

  // Stage the focus: elemen utama dulu, pendukung menyusul berurutan
  function stageIn(nodes, base, step) {
    if (prefersReducedMotion()) return;
    Array.from(nodes || []).forEach((el, i) => {
      if (!el || !el.animate) return;
      el.animate(
        [
          { opacity: 0, translate: "0 10px", filter: "blur(4px)" },
          { opacity: 1, translate: "0 0", filter: "blur(0px)" },
        ],
        {
          duration: 320,
          delay: (base || 0) + Math.min(i, 6) * (step == null ? 40 : step),
          easing: EASE_POWER4_OUT,
          fill: "backwards",
        }
      );
    });
  }

  // <details> yang membuka/menutup dengan tinggi beranimasi + isi bermasker.
  // Delegasi di container, jadi tetap jalan walau isinya dirender ulang.
  function bindSmoothDetails(container, itemSel, opts) {
    if (!container || container._smoothDetails) return;
    container._smoothDetails = true;
    const o = opts || {};
    const stop = (d) => {
      const a = d._anim;
      d._anim = null;
      if (a) {
        a.onfinish = null;
        a.cancel();
      }
      d.style.overflow = "";
      d.classList.remove("is-closing");
    };
    const collapse = (d) => {
      const start = d.getBoundingClientRect().height;
      stop(d);
      if (o.onToggle) o.onToggle(d, false);
      const sum = d.querySelector(":scope > summary");
      if (!canAnimate(d) || !sum) {
        d.open = false;
        return;
      }
      const end = sum.getBoundingClientRect().height + (d.offsetHeight - d.clientHeight);
      d.classList.add("is-closing");
      d.style.overflow = "hidden";
      const anim = d.animate(
        { height: [`${start}px`, `${end}px`] },
        { duration: 240, easing: EASE_POWER4_OUT, fill: "forwards" }
      );
      d._anim = anim;
      anim.onfinish = () => {
        if (d._anim !== anim) return;
        d._anim = null;
        d.open = false;
        d.style.overflow = "";
        d.classList.remove("is-closing");
        anim.cancel();
      };
    };
    const expand = (d) => {
      const start = d.getBoundingClientRect().height;
      stop(d);
      d.open = true;
      if (o.onToggle) o.onToggle(d, true);
      if (!canAnimate(d)) return;
      const end = d.getBoundingClientRect().height;
      d.style.overflow = "hidden";
      const anim = d.animate(
        { height: [`${start}px`, `${end}px`] },
        { duration: 320, easing: EASE_POWER4_OUT }
      );
      d._anim = anim;
      anim.onfinish = () => {
        if (d._anim !== anim) return;
        d._anim = null;
        d.style.overflow = "";
      };
      const body = d.querySelector(":scope > summary + *");
      if (body) maskReveal(body, { duration: 360 });
    };
    container.addEventListener("click", (e) => {
      const sum = e.target.closest("summary");
      if (!sum || !container.contains(sum)) return;
      const d = sum.parentElement;
      if (!d || !d.matches(itemSel)) return;
      e.preventDefault();
      if (d.open && !d.classList.contains("is-closing")) {
        collapse(d);
        return;
      }
      expand(d);
      // Hick: satu bagian terbuka pada satu waktu, pilihan yang terlihat tetap sedikit
      if (o.exclusive) {
        container.querySelectorAll(itemSel).forEach((other) => {
          if (other !== d && other.open && !other.classList.contains("is-closing")) collapse(other);
        });
      }
    });
  }

  // Popover yang tumbuh dari tombolnya dan menyusut kembali ke sana saat ditutup
  function bindPopover(btn, pop, opts) {
    if (!btn || !pop) return;
    const o = opts || {};
    const isOpen = () => btn.getAttribute("aria-expanded") === "true";
    const onDoc = (ev) => {
      if (!pop.contains(ev.target) && !btn.contains(ev.target)) close();
    };
    const onKey = (ev) => {
      if (ev.key === "Escape") {
        close();
        btn.focus();
      }
    };
    function close() {
      if (!isOpen()) return;
      btn.setAttribute("aria-expanded", "false");
      document.removeEventListener("click", onDoc, true);
      document.removeEventListener("keydown", onKey);
      const anim = morphBox(pop, btn, { radius: o.radius, reverse: true, duration: 200 });
      if (!anim) {
        pop.hidden = true;
        return;
      }
      anim.finished.then(
        () => {
          if (!isOpen()) pop.hidden = true;
          anim.cancel();
        },
        () => {}
      );
    }
    btn.addEventListener("click", () => {
      if (isOpen()) {
        close();
        return;
      }
      pop.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      if (o.place) o.place(pop);
      morphBox(pop, btn, { radius: o.radius });
      if (o.onOpen) o.onOpen(pop);
      window.addEventListener("hashchange", close, { once: true });
      setTimeout(() => {
        document.addEventListener("click", onDoc, true);
        document.addEventListener("keydown", onKey);
      }, 0);
    });
  }

  // Doherty: setiap tombol membalas sentuhan di frame yang sama (mengecil sedikit),
  // lalu memantul balik saat dilepas.
  const PRESS_SEL =
    ".btn-primary, .btn-outline, .btn-danger-outline, .copy-btn, .icon-btn, .viz-dl, .qr-help, .mode-tab, .filter-pill, .landing-go, .medit-x, .dash-kpi, .sopnav-sum, .sopnav-link, .sopnav-pill, .sopnav-check, .crumb-btn, .qr-sum, .landing-row, .landing-more";

  function bindPressFeedback() {
    let pressed = null;
    const release = () => {
      const el = pressed;
      pressed = null;
      if (!el || !el._press) return;
      const s = el._pressScale;
      el._press.cancel();
      el._press = null;
      el._release = el.animate([{ scale: s }, { scale: 1 }], { duration: 280, easing: EASE_SPRING });
    };
    document.addEventListener(
      "pointerdown",
      (e) => {
        if ((e.pointerType === "mouse" && e.button !== 0) || prefersReducedMotion()) return;
        const el = e.target.closest(PRESS_SEL);
        if (!el || !el.animate || el.disabled) return;
        release();
        pressed = el;
        el._pressScale = el.offsetWidth > 220 ? 0.985 : 0.94;
        if (el._release) el._release.cancel();
        el._press = el.animate([{ scale: 1 }, { scale: el._pressScale }], {
          duration: 90,
          easing: "ease-out",
          fill: "forwards",
        });
      },
      { passive: true }
    );
    ["pointerup", "pointercancel", "dragstart"].forEach((type) =>
      document.addEventListener(type, release, true)
    );
    window.addEventListener("blur", release);
  }

  // Ringkasan makro sebagai dashboard: KPI, kipas kartu bagian, dan isi lengkap bagian terpilih

  // Seri utama grafik pertama sebuah bagian: "Total", lalu garis, lalu dataset pertama
  function makroPrimaryChartData(topic) {
    const chart = topic && topic.charts && (topic.charts.find((c) => c.spark) || topic.charts[0]);
    if (!chart) return { labels: [], data: [] };
    let data = chart.data || [];
    if (chart.datasets && chart.datasets.length) {
      const ds =
        chart.datasets.find((d) => /total/i.test(d.label)) ||
        chart.datasets.find((d) => d.type === "line") ||
        chart.datasets[0];
      data = ds.data || [];
    }
    return { labels: chart.labels || [], data };
  }

  function makroSeries(topic) {
    return makroPrimaryChartData(topic).data.filter((v) => typeof v === "number");
  }

  // Kurva halus Catmull-Rom → Bezier
  function smoothPath(pts) {
    if (!pts.length) return "";
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6;
      const c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6;
      const c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  }

  function sparklineSvg(values) {
    if (values.length < 2) return "";
    const w = 120;
    const h = 44;
    const min = Math.min(...values);
    const span = Math.max(...values) - min || 1;
    const pts = values.map((v, i) => [
      4 + (i / (values.length - 1)) * (w - 8),
      h - 5 - ((v - min) / span) * (h - 12),
    ]);
    const line = smoothPath(pts);
    const [lx, ly] = pts[pts.length - 1];
    return `<svg class="dash-spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path class="dash-spark-area" d="${line} L${(w - 4).toFixed(1)} ${h} L4 ${h}Z"/><path class="dash-spark-line" d="${line}"/><circle class="dash-spark-dot" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.2"/></svg>`;
  }

  function dashFanHtml() {
    const tones = ["ink", "paper", "silver"];
    return allMakroTopics
      .map(
        (mt, i) => `
          <a href="#${mt.id}" class="dash-card tone-${tones[i % tones.length]}" draggable="false" aria-label="Bagian ${mt.nomor}: ${escapeHtml(mt.judul)}">
            <span class="dash-card-title">${escapeHtml(mt.judul)}</span>
            <span class="dash-card-chip" aria-hidden="true"></span>
          </a>`
      )
      .join("");
  }

  const DASH_KPI_IDS = ["kpi-01", "kpi-02", "kpi-04", "kpi-07"];

  function dashKpiHtml() {
    return DASH_KPI_IDS.map((id) => MAKRO.kpis.find((k) => k.id === id))
      .filter(Boolean)
      .map((kpi) => {
        const [delta, vs] = (kpi.trendText || "").split(/\s+vs\s+/);
        const unit =
          kpi.satuan && !kpi.nilai.includes("%")
            ? `<span class="dash-kpi-unit">${escapeHtml(kpi.satuan)}</span>`
            : "";
        return `
          <a href="#${kpi.targetId}" class="dash-kpi" title="${escapeHtml(kpi.indikator)}">
            <span class="dash-kpi-label">${escapeHtml(kpi.topik)}<span class="dash-kpi-period">${escapeHtml(kpi.periode)}</span></span>
            <span class="dash-kpi-value">${escapeHtml(kpi.nilai)}${unit}</span>
            <span class="dash-kpi-foot">
              ${delta ? `<span class="dash-delta tone-${kpi.trendTone || "neutral"}">${escapeHtml(delta)}</span>` : ""}
              ${vs ? `<span class="dash-kpi-vs">vs ${escapeHtml(vs)}</span>` : ""}
            </span>
            ${sparklineSvg(makroSeries(makroById.get(kpi.targetId)))}
          </a>`;
      })
      .join("");
  }

  let dashFanResizeHandler = null;

  // Kipas kartu bagian yang bisa diputar kanan-kiri (swipe, drag mouse, trackpad, keyboard).
  // `pos` = indeks (pecahan) kartu di depan. Semua gerak digambar lewat requestAnimationFrame
  // langsung ke style.transform, tanpa transisi CSS, supaya tidak tersendat.
  function bindDashFanScroll(fan, onSelect) {
    if (!fan) return;
    const cards = Array.from(fan.querySelectorAll(".dash-card"));
    if (!cards.length) return;
    const last = cards.length - 1;
    const VISIBLE = 4.5;
    let pos = dashPickIndex != null && dashPickIndex <= last ? dashPickIndex : Math.floor(last / 2);
    let step = 80;
    let front = -1;
    let frame = 0;
    let anim = 0;

    const clampPos = (p) => Math.max(0, Math.min(last, p));

    // Rubber band: lewat ujung, kipas tetap ikut ditarik tapi makin berat
    // (mendekati batas ±0,9 kartu), lalu memantul balik saat dilepas
    const rubberBand = (p) => {
      const over = p < 0 ? -p : p > last ? p - last : 0;
      if (!over) return p;
      const limit = 0.9;
      const eased = (1 - 1 / ((over * 0.55) / limit + 1)) * limit;
      return p < 0 ? -eased : last + eased;
    };

    const layout = () => {
      frame = 0;
      cards.forEach((card, i) => {
        const off = i - pos;
        const dist = Math.abs(off);
        const lift = off * off * 2.4 - Math.max(0, 1 - dist) * 12;
        card.style.transform = `translate3d(${(off * step).toFixed(2)}px, ${lift.toFixed(2)}px, 0) rotate(${(off * 1.8).toFixed(3)}deg)`;
        card.style.zIndex = String(100 - Math.round(dist * 10));
        const opacity = Math.max(0, Math.min(1, VISIBLE + 0.5 - dist));
        card.style.opacity = opacity === 1 ? "" : opacity.toFixed(3);
        card.style.pointerEvents = opacity < 0.5 ? "none" : "";
      });
      const nextFront = Math.round(clampPos(pos));
      if (nextFront !== front) {
        if (front >= 0) {
          cards[front].classList.remove("is-front");
          cards[front].tabIndex = -1;
        }
        front = nextFront;
        cards[front].classList.add("is-front");
        cards[front].tabIndex = 0;
        if (onSelect) onSelect(front);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(layout);
    };

    const stopAnim = () => {
      cancelAnimationFrame(anim);
      anim = 0;
    };

    // Snap halus ke kartu target (easing power4-out)
    const animateTo = (target) => {
      stopAnim();
      const from = pos;
      const to = clampPos(Math.round(target));
      if (prefersReducedMotion() || from === to) {
        pos = to;
        layout();
        return;
      }
      const duration = Math.min(700, 320 + Math.abs(to - from) * 70);
      let t0 = 0;
      const tick = (now) => {
        if (!t0) t0 = now;
        const t = Math.max(0, Math.min(1, (now - t0) / duration));
        pos = from + (to - from) * (1 - Math.pow(1 - t, 4));
        layout();
        anim = t < 1 ? requestAnimationFrame(tick) : 0;
      };
      anim = requestAnimationFrame(tick);
    };

    // Rubber band untuk keyboard di ujung: kipas memantul sedikit lalu kembali
    const bumpEdge = (dir) => {
      if (prefersReducedMotion()) return;
      stopAnim();
      const base = clampPos(Math.round(pos));
      let t0 = 0;
      const tick = (now) => {
        if (!t0) t0 = now;
        const t = Math.min(1, (now - t0) / 420);
        const k = t < 0.25 ? 1 - Math.pow(1 - t / 0.25, 3) : Math.pow(1 - (t - 0.25) / 0.75, 3);
        pos = base + dir * 0.24 * k;
        layout();
        anim = t < 1 ? requestAnimationFrame(tick) : 0;
      };
      anim = requestAnimationFrame(tick);
    };

    const measure = () => {
      const cardW = cards[0].offsetWidth || 210;
      step = Math.max(26, Math.min(86, (fan.clientWidth - cardW - 40) / 8));
      layout();
    };

    // Drag / swipe
    let pressed = false;
    let dragged = false;
    let startX = 0;
    let startY = 0;
    let startPos = 0;
    let lastX = 0;
    let lastT = 0;
    let velocity = 0;

    fan.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      stopAnim();
      pressed = true;
      dragged = false;
      startX = lastX = e.clientX;
      startY = e.clientY;
      startPos = pos;
      lastT = performance.now();
      velocity = 0;
    });

    fan.addEventListener("pointermove", (e) => {
      if (!pressed) return;
      const dx = e.clientX - startX;
      if (!dragged) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - startY)) return;
        dragged = true;
        fan.classList.add("is-dragging");
        try {
          fan.setPointerCapture(e.pointerId);
        } catch (_) {
          /* pointer sudah dilepas */
        }
      }
      const now = performance.now();
      if (now > lastT) velocity = velocity * 0.6 + ((e.clientX - lastX) / (now - lastT)) * 0.4;
      lastX = e.clientX;
      lastT = now;
      pos = rubberBand(startPos - dx / step);
      schedule();
    });

    const release = () => {
      if (!pressed) return;
      pressed = false;
      fan.classList.remove("is-dragging");
      const flick = Math.max(-3, Math.min(3, velocity));
      if (dragged) animateTo(pos - (flick * 160) / step);
    };
    fan.addEventListener("pointerup", release);
    fan.addEventListener("pointercancel", release);

    // Tap kartu samping = bawa ke depan; tap kartu depan = buka bagian
    fan.addEventListener(
      "click",
      (e) => {
        if (dragged) {
          e.preventDefault();
          e.stopPropagation();
          dragged = false;
          return;
        }
        const card = e.target.closest(".dash-card");
        if (!card) return;
        const i = cards.indexOf(card);
        if (i !== front) {
          e.preventDefault();
          animateTo(i);
        }
      },
      true
    );

    // Trackpad / shift+scroll horizontal
    let wheelTimer = 0;
    let wheelRaw = 0;
    fan.addEventListener(
      "wheel",
      (e) => {
        const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
        if (!dx) return;
        e.preventDefault();
        stopAnim();
        if (!wheelTimer) wheelRaw = pos;
        wheelRaw = Math.max(-3, Math.min(last + 3, wheelRaw + dx / (step * 1.6)));
        pos = rubberBand(wheelRaw);
        schedule();
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => {
          wheelTimer = 0;
          animateTo(pos);
        }, 110);
      },
      { passive: false }
    );

    fan.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const here = clampPos(Math.round(pos));
        const target = clampPos(here + dir);
        if (target === here) {
          bumpEdge(dir);
          return;
        }
        animateTo(target);
        cards[target].focus({ preventScroll: true });
      }
    });

    if (dashFanResizeHandler) window.removeEventListener("resize", dashFanResizeHandler);
    dashFanResizeHandler = measure;
    window.addEventListener("resize", measure);
    measure();
  }

  // Kepala info kartu terpilih (judul + status); isi lengkap bagian dirender di bawahnya
  function dashPickHtml(mt) {
    if (!mt) return "";
    return `
      <button type="button" class="btn-outline btn-sm dash-pick-edit" data-edit-makro="${mt.id}" title="Perbarui atau edit angka grafik bagian ini">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path></svg><span>Edit Data</span>
      </button>
      <h2 class="sr-only">Bagian ${mt.nomor}: ${escapeHtml(mt.judul)}</h2>
      ${renderStatusBadgesHtml(mt.statusBadges)}`;
  }

  let dashDetailTimer = 0;

  function renderDashDetail(mt, box) {
    // Halaman sudah berganti sebelum timer jalan: jangan sentuh grafik halaman baru
    if (!box || !box.isConnected || !mt) return;
    box.classList.remove("is-pending");
    destroyActiveCharts();
    box.style.setProperty("--topic-color", mt.color || "#005A9C");
    box.innerHTML = makroTopicBodyHtml(mt, "");
    bindInfoHelps(box);
    renderMakroCharts(mt);
    if (!prefersReducedMotion() && box.animate) {
      box.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 260, easing: EASE_POWER4_OUT }
      );
    }
  }

  // Header langsung berganti; isi lengkap + grafik menunggu kartu berhenti agar swipe tetap lancar
  let dashPickIndex = null;
  function showDashPick(index) {
    dashPickIndex = index;
    const mt = allMakroTopics[index];
    const head = dom.readerContainer.querySelector("[data-dash-pick]");
    const box = dom.readerContainer.querySelector("[data-dash-detail]");
    if (head) head.innerHTML = dashPickHtml(mt);
    const srcPop = dom.readerContainer.querySelector("#dashSrcPop");
    if (srcPop) srcPop.innerHTML = sumberPopBodyHtml(mt);
    clearTimeout(dashDetailTimer);
    const firstRender = box && !box.childElementCount;
    if (firstRender) {
      renderDashDetail(mt, box);
      return;
    }
    // Doherty: tanda "sedang berganti" muncul seketika; isi baru menyusul setelah kartu berhenti
    if (box) box.classList.add("is-pending");
    const fan = dom.readerContainer.querySelector(".dash-fan");
    const settle = () => {
      // Masih digeser: tunda render grafik sampai jari/mouse dilepas
      if (fan && fan.classList.contains("is-dragging")) {
        dashDetailTimer = setTimeout(settle, 120);
        return;
      }
      renderDashDetail(mt, box);
    };
    dashDetailTimer = setTimeout(settle, 220);
  }

  // Pop-up info: "?" di judul grup grafik (tabel rujukan + catatan) dan "Sumber Informasi"
  function infoListHtml(title, items, q) {
    if (!items || !items.length) return "";
    return `<h3>${title}</h3><ul>${items.map((s) => `<li>${formatInlineText(s, q)}</li>`).join("")}</ul>`;
  }

  function vizGroupInfoHtml(topic, groupKey, id, q) {
    const info = (topic.infoGrafik || []).find((x) => x.grup === groupKey);
    const body = info ? infoListHtml("Tabel rujukan", info.tabel, q) + infoListHtml("Catatan", info.catatan, q) : "";
    if (!body) return "";
    const label = "Tabel rujukan & catatan";
    return `
      <div class="qr-help-wrap viz-group-help js-info-help">
        <button type="button" class="qr-help" aria-haspopup="dialog" aria-expanded="false" aria-controls="${id}" aria-label="${label}: ${escapeHtml(groupKey)}" title="${label}"><span class="ico-stack" aria-hidden="true"><span class="ico ico-a">?</span><span class="ico ico-b">×</span></span></button>
        <div class="qr-help-pop" id="${id}" role="dialog" aria-label="${label}" hidden>${body}</div>
      </div>`;
  }

  function sumberPopBodyHtml(topic, q) {
    if (!topic) return "";
    return `<p>Bagian ${escapeHtml(topic.nomor)} · ${escapeHtml(topic.judul)}</p>${infoListHtml("Sumber sensus / survei", topic.sumberSurvei, q)}${infoListHtml("Catatan", topic.catatanUmum, q)}`;
  }

  function sumberInfoHtml(id, topic, q, extraClass) {
    const label = (MAKRO && MAKRO.meta && MAKRO.meta.subjudul) || "Sumber Informasi";
    return `
      <div class="qr-help-wrap src-info js-info-help ${extraClass || ""}">
        <button type="button" class="src-info-btn" aria-haspopup="dialog" aria-expanded="false" aria-controls="${id}">${escapeHtml(label)}<span class="src-info-q" aria-hidden="true">?</span></button>
        <div class="qr-help-pop" id="${id}" role="dialog" aria-label="${escapeHtml(label)}" hidden>${sumberPopBodyHtml(topic, q)}</div>
      </div>`;
  }

  function bindInfoHelps(root) {
    if (!root) return;
    root.querySelectorAll(".js-info-help").forEach((wrap) => {
      if (wrap.dataset.bound) return;
      wrap.dataset.bound = "1";
      bindPopover(wrap.querySelector("button[aria-controls]"), wrap.querySelector(".qr-help-pop"), { radius: 12 });
    });
  }

  // Interpretasi per grafik: muncul saat kursor di atas judul grafik (desktop) atau judul diketuk (HP)
  const TAFSIR = window.PST_MAKRO_TAFSIR || null;

  // Daftar rujukan; yang punya halaman resmi BPS ditautkan (tab baru)
  function sumberListHtml(t) {
    const items = (t.src || []).map((k) => {
      const name = escapeHtml((TAFSIR.sumber && TAFSIR.sumber[k]) || k);
      const url = TAFSIR.tautan && TAFSIR.tautan[k];
      return url ? `<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener">${name}</a></li>` : `<li>${name}</li>`;
    });
    return `<h3>Sumber</h3><ul>${items.join("")}</ul>`;
  }

  // Sensus/survei yang menghasilkan data indikator, periode rilis, dan catatan teknisnya
  function sumberDataHtml(id) {
    const d = TAFSIR && TAFSIR.sumberData && TAFSIR.sumberData(id);
    if (!d) return "";
    const notes = d.catatan.length ? `<ul class="viz-sdata-note">${d.catatan.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>` : "";
    return `<h3>Sensus/survei sumber</h3><p class="viz-sdata">${escapeHtml(d.nama)}<span class="viz-sdata-rilis">Rilis: ${escapeHtml(d.rilis)}</span></p>${notes}`;
  }

  function vizTitleHtml(ch) {
    const t = TAFSIR && TAFSIR.charts && TAFSIR.charts[ch.id];
    const title = escapeHtml(ch.title);
    if (!t) return `<h3 class="viz-title" title="${title}">${title}</h3>`;
    const id = `tafsir-${ch.id}`;
    return `
      <div class="qr-help-wrap viz-tafsir js-tafsir">
        <h3 class="viz-title"><button type="button" class="viz-tafsir-btn" aria-haspopup="dialog" aria-expanded="false" aria-controls="${id}">${title}</button></h3>
        <div class="qr-help-pop viz-tafsir-pop" id="${id}" role="dialog" aria-label="Interpretasi: ${title}" hidden>
          <p class="viz-tafsir-head">${title}</p>
          <p>${escapeHtml(t.tafsir)}</p>
          ${sumberDataHtml(ch.id)}
          ${sumberListHtml(t)}
        </div>
      </div>`;
  }

  // Interpretasi di tampilan besar: selalu terlihat, di bawah grafik
  function vizxTafsirHtml(spec) {
    const t = TAFSIR && TAFSIR.charts && TAFSIR.charts[spec.id];
    if (!t) return "";
    return `
      <section class="vizx-tafsir" aria-label="Interpretasi grafik">
        <p>${escapeHtml(t.tafsir)}</p>
        ${sumberDataHtml(spec.id)}
        ${sumberListHtml(t)}
      </section>`;
  }

  // Geser pop-up ke dalam layar sebelum animasinya diukur
  function placeInViewport(pop) {
    pop.style.left = "";
    pop.style.right = "";
    const vw = document.documentElement.clientWidth;
    const r = pop.getBoundingClientRect();
    let shift = 0;
    if (r.right > vw - 8) shift = vw - 8 - r.right;
    if (r.left + shift < 8) shift = 8 - r.left;
    if (shift) {
      pop.style.left = `${pop.offsetLeft + shift}px`;
      pop.style.right = "auto";
    }
  }

  function bindTafsirs(root) {
    if (!root) return;
    root.querySelectorAll(".js-tafsir").forEach((wrap) => {
      if (wrap.dataset.bound) return;
      wrap.dataset.bound = "1";
      const btn = wrap.querySelector(".viz-tafsir-btn");
      const pop = wrap.querySelector(".qr-help-pop");
      bindPopover(btn, pop, { radius: 12, place: placeInViewport });
      const isOpen = () => btn.getAttribute("aria-expanded") === "true";
      let viaHover = false;
      let synthetic = false;
      let tIn = 0;
      let tOut = 0;
      const toggle = () => {
        synthetic = true;
        btn.click();
        synthetic = false;
      };
      // Klik saat pop-up terbuka karena hover: biarkan tetap terbuka (disematkan)
      wrap.addEventListener(
        "click",
        (e) => {
          if (synthetic || !btn.contains(e.target)) return;
          if (viaHover && isOpen()) {
            viaHover = false;
            e.stopPropagation();
            return;
          }
          viaHover = false;
        },
        true
      );
      wrap.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(tOut);
        if (isOpen()) return;
        tIn = setTimeout(() => {
          if (isOpen()) return;
          viaHover = true;
          toggle();
        }, 180);
      });
      wrap.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(tIn);
        if (!viaHover || !isOpen()) return;
        tOut = setTimeout(() => {
          if (!viaHover || !isOpen()) return;
          viaHover = false;
          toggle();
        }, 220);
      });
    });
  }
  function bindMakroDashboard() {
    const root = dom.readerContainer.querySelector(".dash");
    if (!root) return;
    bindDashFanScroll(root.querySelector(".dash-fan"), showDashPick);
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-edit-makro]");
      if (btn) openMakroEditor(makroById.get(btn.getAttribute("data-edit-makro")), btn);
    });
  }

  function playMakroDashboardIntro() {
    const root = dom.readerContainer.querySelector(".dash");
    if (!root || prefersReducedMotion() || !root.animate) return;
    root.querySelectorAll(".dash-card").forEach((card, i) => {
      card.animate(
        [
          { translate: "0 120px", opacity: 0 },
          { translate: "0 0", opacity: 1 },
        ],
        { duration: 520, delay: 40 + i * 22, easing: EASE_POWER4_OUT, fill: "backwards" }
      );
    });
    const panel = root.querySelector(".dash-panel");
    if (panel) {
      panel.animate(
        [
          { transform: "translateY(40px)", opacity: 0 },
          { transform: "translateY(0)", opacity: 1 },
        ],
        { duration: 480, easing: EASE_POWER4_OUT, fill: "backwards" }
      );
    }
    root.querySelectorAll(".dash-kpi").forEach((el, i) => {
      el.animate(
        [
          { transform: "translateY(18px)", opacity: 0 },
          { transform: "translateY(0)", opacity: 1 },
        ],
        { duration: 420, delay: 60 + i * 35, easing: EASE_POWER4_OUT, fill: "backwards" }
      );
    });
  }

  function playMakroSheetIntro() {
    const sheet = dom.readerContainer.querySelector(".makro-folder-sheet");
    if (!sheet || prefersReducedMotion() || !sheet.animate) return;
    sheet.animate(
      [
        { transform: "translateY(48px)", opacity: 0 },
        { transform: "translateY(0)", opacity: 1 },
      ],
      { duration: 460, easing: EASE_POWER4_OUT }
    );
  }

  function renderMakroSummary() {
    destroyActiveCharts();
    if (!MAKRO) {
      renderBeranda();
      return;
    }

    dom.readerContainer.innerHTML = `
      <section class="dash">
        <header class="dash-head">
          <h1 class="dash-h1">${escapeHtml(MAKRO.meta.judul)} 2026</h1>
          ${sumberInfoHtml("dashSrcPop", null, "", "dash-lede")}
        </header>

        <div class="dash-kpis">${dashKpiHtml()}</div>

        <nav class="dash-fan" aria-label="10 bagian indikator makro">${dashFanHtml()}</nav>

        <div class="dash-panel">
          <div class="dash-pick" data-dash-pick aria-live="polite"></div>
          <div class="dash-detail makro-themed" data-dash-detail></div>
        </div>
      </section>

    `;

    document.title = "Indikator Makro 2026 · MACCA PST";
    bindMakroDashboard();
    bindInfoHelps(dom.readerContainer.querySelector(".dash-head"));
    playMakroDashboardIntro();
  }

  // =========================================================================
  // Kartu grafik: angka utama, daftar peringkat, dan tile (HTML, tanpa kanvas)
  // =========================================================================
  const vizUnitSuffix = (spec) => (spec.unit === "%" ? "%" : "");

  function vizHeadlineHtml(spec, big) {
    const h = window.PSTViz ? window.PSTViz.headline(spec) : null;
    if (!h) return "";
    const delta = window.PSTViz.deltaText(h, spec);
    const toneWord = h.tone === "good" ? " (membaik)" : h.tone === "bad" ? " (memburuk)" : "";
    return `
      <div class="viz-hl${big ? " is-big" : ""}">
        <span class="viz-hl-val">${formatNumberId(h.value, spec.decimals)}${vizUnitSuffix(spec)}</span>
        <span class="viz-hl-period">${escapeHtml(h.label)}</span>
        ${
          delta
            ? `<span class="viz-hl-delta is-${h.tone}" title="Perubahan dari ${escapeHtml(h.prevLabel)}${toneWord}">${delta}</span><span class="viz-hl-vs">vs ${escapeHtml(h.prevLabel)}</span>`
            : ""
        }
      </div>`;
  }

  // Garis tren kecil satu baris (skala sendiri), titik di periode terakhir
  function vizSparkSvg(values) {
    const W = 72;
    const H = 22;
    const pts = window.PSTViz.sparkPoints(values, W, H, 3);
    if (!pts.length) return "";
    let d = "";
    let pen = false;
    pts.forEach((p) => {
      if (!p) {
        pen = false;
        return;
      }
      d += `${pen ? "L" : "M"}${p[0]} ${p[1]}`;
      pen = true;
    });
    const end = pts.filter(Boolean).pop();
    return `<svg class="viz-spark" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false"><path d="${d}"></path><circle cx="${end[0]}" cy="${end[1]}" r="2.4"></circle></svg>`;
  }

  // Daftar peringkat dengan tren: batang periode terakhir + sparkline semua periode + perubahan
  function vizRankedTrendHtml(spec) {
    const ds = spec.datasets;
    const last = ds.length - 1;
    const isNum = (v) => typeof v === "number";
    const max = Math.max(0, ...ds[last].data.filter(isNum)) || 1;
    const rowDec = typeof spec.labelDecimals === "number" ? spec.labelDecimals : spec.decimals;
    const sfx = vizUnitSuffix(spec);
    const fmt = (v, dec) => (isNum(v) ? `${formatNumberId(v, dec)}${sfx}` : "–");
    const pct = (v) => (isNum(v) && v > 0 ? Math.max(0.6, (v / max) * 100) : 0);
    const legend = `<p class="viz-rank-legend is-trend"><span class="is-cur">${escapeHtml(ds[last].label)}</span><span class="is-spark">Tren ${escapeHtml(ds[0].label)}–${escapeHtml(ds[last].label)}</span><span class="is-delta">Perubahan vs ${escapeHtml(ds[last - 1].label)}</span></p>`;
    const rows = window.PSTViz.order(spec, last)
      .map((j) => {
        const row = window.PSTViz.rowSeries(spec, j);
        const h = window.PSTViz.headline(row);
        const delta = h ? window.PSTViz.deltaText(h, row) : "";
        const all = ds.map((d) => `${d.label}: ${fmt(d.data[j], spec.decimals)}`).join(" · ");
        return `
          <li class="viz-rank-row" title="${escapeHtml(all)}">
            <span class="viz-rank-name">${escapeHtml(spec.labels[j])}</span>
            <span class="viz-rank-val">${fmt(ds[last].data[j], rowDec)}</span>
            <div class="viz-rank-bar"><span style="width:${pct(ds[last].data[j]).toFixed(2)}%"></span></div>
            ${vizSparkSvg(row.datasets[0].data)}
            <span class="viz-rank-delta is-${h ? h.tone : "neutral"}">${delta || "–"}</span>
          </li>`;
      })
      .join("");
    return `<div class="viz-trend">${legend}<ol class="viz-rank is-trend" aria-label="${escapeHtml(spec.title)}">${rows}</ol></div>`;
  }

  // Daftar peringkat: nama + angka di atas batang tipis; periode sebelumnya batang abu-abu
  function vizRankedHtml(spec) {
    const ds = spec.datasets || [];
    if (!ds.length) return "";
    if (spec.trend && ds.length >= 3) return vizRankedTrendHtml(spec);
    const last = ds.length - 1;
    const prev = ds.length > 1 ? last - 1 : -1;
    const isNum = (v) => typeof v === "number";
    const values = ds[last].data.concat(prev >= 0 ? ds[prev].data : []).filter(isNum);
    const max = Math.max(0, ...values) || 1;
    const sfx = vizUnitSuffix(spec);
    const fmt = (v) => (isNum(v) ? `${formatNumberId(v, spec.decimals)}${sfx}` : "–");
    const pct = (v) => (isNum(v) && v > 0 ? Math.max(0.6, (v / max) * 100) : 0);
    const legend =
      prev >= 0
        ? `<p class="viz-rank-legend"><span class="is-cur">${escapeHtml(ds[last].label)}</span><span class="is-prev">${escapeHtml(ds[prev].label)}</span></p>`
        : "";
    const rows = window.PSTViz.order(spec, last)
      .map((j) => {
        const all = ds.map((d) => `${d.label}: ${fmt(d.data[j])}`).join(" · ");
        return `
          <li class="viz-rank-row" title="${escapeHtml(all)}">
            <div class="viz-rank-top">
              <span class="viz-rank-name">${escapeHtml(spec.labels[j])}</span>
              <span class="viz-rank-val">${fmt(ds[last].data[j])}</span>
            </div>
            <div class="viz-rank-bar"><span style="width:${pct(ds[last].data[j]).toFixed(2)}%"></span></div>
            ${prev >= 0 ? `<div class="viz-rank-bar is-prev"><span style="width:${pct(ds[prev].data[j]).toFixed(2)}%"></span></div>` : ""}
          </li>`;
      })
      .join("");
    return `${legend}<ol class="viz-rank" aria-label="${escapeHtml(spec.title)}">${rows}</ol>`;
  }

  // Tile: dua angka saja (mis. lahan sawah 2019 vs 2024): angka utama + angka pembanding
  function vizTileHtml(spec) {
    const h = window.PSTViz.headline(spec);
    if (!h) return "";
    return `
      <div class="viz-tile">
        ${vizHeadlineHtml(spec, true)}
        ${h.prevLabel ? `<p class="viz-tile-prev">${escapeHtml(h.prevLabel)}: ${formatNumberId(h.prevValue, spec.decimals)}${vizUnitSuffix(spec)}${spec.unit && spec.unit !== "%" ? ` ${escapeHtml(spec.unit)}` : ""}</p>` : ""}
      </div>`;
  }

  // =========================================================================
  // Tampilan perbesar satu grafik: grafik besar (zoom aktif), angka utama, tabel data
  // =========================================================================
  function vizDataTableHtml(spec) {
    const sfx = spec.unit === "%" ? "%" : "";
    const head = spec.datasets.map((d) => `<th scope="col">${escapeHtml(d.label)}</th>`).join("");
    const rows = spec.labels
      .map(
        (l, j) =>
          `<tr><th scope="row">${escapeHtml(l)}</th>${spec.datasets
            .map((d) => `<td>${d.data[j] == null ? "–" : `${formatNumberId(d.data[j], spec.decimals)}${sfx}`}</td>`)
            .join("")}</tr>`
      )
      .join("");
    return `<div class="vizx-table-wrap"><table class="vizx-table"><thead><tr><th scope="col">${spec.unit ? escapeHtml(spec.unit) : ""}</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  function openVizExpand(spec, topic, origin) {
    if (vizExpandState) vizExpandState.close(true);
    const F = window.PSTViz.form(spec);
    const onCanvas = F !== "ranked" && F !== "tile";
    const lastFocus = origin || document.activeElement;
    const wrap = document.createElement("div");
    wrap.className = "vizx-backdrop";
    wrap.innerHTML = `
      <div class="vizx" role="dialog" aria-modal="true" aria-labelledby="vizxTitle">
        <header class="vizx-head">
          <div class="vizx-heading">
            ${spec.group ? `<p class="vizx-kicker">${escapeHtml(spec.group)}</p>` : ""}
            <h2 class="vizx-title" id="vizxTitle">${escapeHtml(spec.title)}${spec.unit ? ` <span class="viz-unit">${escapeHtml(spec.unit)}</span>` : ""}</h2>
          </div>
          <div class="vizx-actions">
            ${onCanvas ? `<button type="button" class="viz-zoom-reset" data-vizx-reset hidden>Reset zoom</button>` : ""}
            <button type="button" class="vizx-close" data-vizx-close aria-label="Tutup tampilan besar">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </header>
        <div class="vizx-body">
          ${
            F === "tile"
              ? vizTileHtml(spec)
              : `${vizHeadlineHtml(spec, true)}${
                  onCanvas
                    ? `<div class="vizx-canvas"><canvas role="img" aria-label="${escapeHtml(spec.title)}"></canvas></div>
                       <p class="viz-note">Perbesar bagian grafik: seret kotak di area grafik atau Ctrl + scroll; di HP cubit dua jari. Klik dua kali untuk kembali.</p>`
                    : vizRankedHtml(spec)
                }`
          }
          ${spec.note ? `<p class="viz-note">${escapeHtml(spec.note)}</p>` : ""}
          ${vizxTafsirHtml(spec)}
          <details class="vizx-data"${F === "tile" ? " open" : ""}>
            <summary>Tabel data</summary>
            ${vizDataTableHtml(spec)}
          </details>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    document.body.classList.add("medit-open");
    const dialog = wrap.querySelector(".vizx");
    morphBox(dialog, origin, { radius: 16 });

    const canvas = wrap.querySelector(".vizx-canvas canvas");
    const resetBtn = wrap.querySelector("[data-vizx-reset]");
    let chart = null;
    const build = () => {
      if (chart) chart.destroy();
      chart = canvas ? createMakroChart(spec, canvas, topic, { expanded: true, resetBtn }) : null;
    };
    build();

    let closing = false;
    const close = (instant) => {
      if (closing) return;
      closing = true;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onRoute);
      vizExpandState = null;
      const finish = () => {
        if (chart) chart.destroy();
        chart = null;
        wrap.remove();
        if (!document.querySelector(".medit-backdrop")) document.body.classList.remove("medit-open");
        if (lastFocus && lastFocus.isConnected && lastFocus.focus) lastFocus.focus();
      };
      const anim = instant ? null : morphBox(dialog, origin, { radius: 16, reverse: true, duration: 220 });
      if (anim) anim.finished.then(finish, finish);
      else finish();
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "Tab") {
        // Fokus tetap di dalam dialog
        const items = [...dialog.querySelectorAll("button:not([hidden]), summary, [tabindex]:not([tabindex='-1'])")].filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    // Pindah halaman (mis. tombol Kembali di HP) menutup dialog
    const onRoute = () => close(true);
    window.addEventListener("hashchange", onRoute);
    wrap.addEventListener("click", (e) => {
      if (e.target === wrap) close();
    });
    wrap.querySelector("[data-vizx-close]").addEventListener("click", () => close());
    wrap.querySelector("[data-vizx-close]").focus({ preventScroll: true });
    vizExpandState = { close, rerender: build };
  }

  // Isi lengkap satu bagian makro (dipakai halaman topik dan dashboard ringkasan)
  function makroTopicBodyHtml(topic, highlightQuery) {
    const topicColor = topic.color || "#005A9C";
    const kpiStripHtml = topic.kpiUtama
      ? `
        <div class="makro-kpi-strip">
          <div class="makro-kpi-strip-main">
            <span class="makro-kpi-strip-label">${escapeHtml(topic.kpiUtama.label)}</span>
            <span class="makro-kpi-strip-val">${formatInlineText(topic.kpiUtama.nilai, highlightQuery)}</span>
          </div>
          <div class="makro-kpi-strip-sub">
            <div><strong>Pembanding:</strong> ${formatInlineText(topic.kpiUtama.pembanding, highlightQuery)}</div>
            <div><strong>Periode Rilis:</strong> ${formatInlineText(topic.periodeRilis, highlightQuery)}</div>
          </div>
        </div>
      `
      : "";

    const vizDefaultHeight = (ch) => {
      if (ch.height) return ch.height;
      if (ch.kind === "hbar" || ch.kind === "pyramid") {
        return Math.max(110, ch.labels.length * Math.max(1, ch.datasets.length) * 10 + 56);
      }
      return (ch.span || 1) >= 3 ? 200 : (ch.span || 1) === 2 ? 170 : 150;
    };
    const vizGroups = [];
    (topic.charts || []).forEach((ch) => {
      const key = ch.group || "Grafik";
      let g = vizGroups.find((x) => x.key === key);
      if (!g) {
        g = { key, items: [] };
        vizGroups.push(g);
      }
      g.items.push(ch);
    });
    const chartsHtml = vizGroups.length
      ? `
          <section class="viz" aria-label="Grafik ${escapeHtml(topic.judul)}">
            ${vizGroups
              .map(
                (g, gi) => `
              <div class="viz-group">
                <div class="viz-group-head">
                  <h2 class="viz-group-title">${escapeHtml(g.key)}</h2>
                  <em>${g.items.length} grafik</em>
                  ${vizGroupInfoHtml(topic, g.key, `vizInfo-${topic.id}-${gi}`, highlightQuery)}
                </div>
                <div class="viz-grid">
                  ${g.items
                    .map(
                      (ch) => `
                    <figure class="viz-card span-${ch.span || 1} viz-form-${window.PSTViz.form(ch)}" style="--h:${vizDefaultHeight(ch)}px;">
                      <figcaption class="viz-head">
                        ${vizTitleHtml(ch)}
                        ${ch.unit ? `<span class="viz-unit">${escapeHtml(ch.unit)}</span>` : ""}
                        ${ch.zoom ? `<button type="button" class="viz-zoom-reset" data-zoom-reset="${ch.id}" hidden>Reset zoom</button>` : ""}
                        <button type="button" class="viz-x" data-expand-chart="${ch.id}" title="Perbesar" aria-label="Perbesar grafik ${escapeHtml(ch.title)}">
                          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
                        </button>
                        <button type="button" class="viz-dl" data-download-chart="${ch.id}" title="Unduh data angka (Excel)" aria-label="Unduh data angka grafik ${escapeHtml(ch.title)} sebagai Excel">
                          <span class="ico-stack" aria-hidden="true"><span class="ico ico-a"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg></span><span class="ico ico-b"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></span></span>
                        </button>
                      </figcaption>
                      ${
                        window.PSTViz.form(ch) === "tile"
                          ? vizTileHtml(ch)
                          : window.PSTViz.form(ch) === "ranked"
                            ? vizRankedHtml(ch)
                            : `${vizHeadlineHtml(ch)}<div class="viz-canvas"><canvas id="${ch.id}" role="img" aria-label="${escapeHtml(ch.title)}"></canvas></div>`
                      }
                      ${ch.zoom ? `<p class="viz-note viz-zoom-hint">Perbesar: seret kotak di area grafik atau Ctrl + scroll; di HP cubit dua jari. Klik dua kali untuk kembali.</p>` : ""}
                      ${ch.note ? `<p class="viz-note">${escapeHtml(ch.note)}</p>` : ""}
                    </figure>`
                    )
                    .join("")}
                </div>
              </div>`
              )
              .join("")}
          </section>
        `
      : "";

    const ipmCompHtml =
      Array.isArray(topic.komponenIpm) && topic.komponenIpm.length
        ? `
          <section class="makro-section-block">
            <h2 class="makro-section-heading">4 Komponen Penyusun IPM Kabupaten Bone (2026)</h2>
            <div class="ipm-comp-grid">
              ${topic.komponenIpm
                .map(
                  (c) => `
                    <div class="ipm-comp-card" style="--comp-color:${c.color};">
                      <span class="ipm-comp-code">${escapeHtml(c.kode)}</span>
                      <span class="ipm-comp-name">${escapeHtml(c.nama)}</span>
                      <div class="ipm-comp-val">${escapeHtml(c.nilai)} <small>${escapeHtml(c.satuan)}</small></div>
                      <div class="ipm-comp-meta">
                        <span>${escapeHtml(c.sumber)}</span>
                        <span class="ipm-comp-delta">${escapeHtml(c.delta)}</span>
                      </div>
                    </div>
                  `
                )
                .join("")}
            </div>
          </section>
        `
        : "";

    return `
          ${kpiStripHtml}
          ${chartsHtml}
          ${ipmCompHtml}
    `;
  }

  function renderMakroTopic(topic) {
    destroyActiveCharts();
    const highlightQuery = state.activeHighlightQuery;
    const topicColor = topic.color || "#005A9C";
    const highlightBannerHtml = highlightQuery
      ? `
        <div class="search-highlight-bar">
          <span>Menyorot hasil pencarian: <strong>"${escapeHtml(highlightQuery)}"</strong></span>
          <button type="button" id="clearHighlightBtn" class="btn-outline btn-xs">Hapus Sorotan</button>
        </div>
      `
      : "";


    dom.readerContainer.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#makro-ringkasan">Indikator Makro</a>
        <span class="breadcrumb-sep">/</span>
        ${crumbDropHtml(`Bagian ${topic.nomor} · ${topic.judul}`, allMakroTopics, topic.id, "#makro-ringkasan", "Kembali ke dashboard →", `${allMakroTopics.length} bagian indikator makro`)}
      </nav>

      <div class="makro-folder-sheet" style="--topic-color:${topicColor}; --tab-slot:${topic.index % 3};">
        <span class="makro-sheet-tab" aria-hidden="true">
          ${FOLDER_TAB_SIDE_SVG}
          <span class="makro-folder-tab-mid">
            <span class="makro-folder-num">${topic.nomor}</span>
            <span class="makro-folder-title">${escapeHtml(topic.judul)}</span>
          </span>
          ${FOLDER_TAB_SIDE_SVG.replace("tab-side", "tab-side tab-side-end")}
        </span>
      <div class="topic-card makro-themed" style="--topic-color:${topicColor};">
        <header class="topic-header">
          <div class="topic-meta-row">
            <div class="topic-badges">
              <span class="badge thematic-pill" style="--pill-color:${topicColor};">MAKRO ${topic.nomor}</span>
              <span class="bagian-pill">Indikator Makro BPS Kabupaten Bone 2026</span>
            </div>
            <div class="topic-actions">
              <button type="button" id="copyMakroExplainBtn" class="copy-btn" title="Salin teks penjelasan siap tempel ke WhatsApp/email konsumen">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                <span>Salin Penjelasan</span>
              </button>
              <button type="button" id="copyLinkBtn" class="btn-outline" title="Salin tautan langsung ke bagian ini">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                </svg>
                <span>Salin Tautan</span>
              </button>
              <button type="button" id="editMakroDataBtn" class="btn-outline edit-data-btn" title="Perbarui atau edit angka grafik bagian ini">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path></svg>
                <span>Edit Data</span>
              </button>
            </div>
            ${sumberInfoHtml("topicSrcPop", topic, highlightQuery, "topic-src")}
          </div>

          <h1 class="topic-title">
            <span class="topic-title-num" style="background:${topicColor};">${topic.nomor}</span>
            <span>${highlightQuery ? applySafeHighlight(escapeHtml(topic.judul), highlightQuery) : escapeHtml(topic.judul)}</span>
          </h1>
          ${renderStatusBadgesHtml(topic.statusBadges)}
        </header>

        ${highlightBannerHtml}

        <div class="topic-body">
          ${makroTopicBodyHtml(topic, highlightQuery)}
        </div>
      </div>
      </div>

    `;

    document.title = `Makro ${topic.nomor}: ${topic.judul} · MACCA PST`;

    bindInfoHelps(dom.readerContainer);
    bindTafsirs(dom.readerContainer);
    playMakroSheetIntro();

    // Render Chart.js visualizations
    renderMakroCharts(topic);
    bindCrumbDrop();

    // Bind interactive buttons for Makro topic
    const copyExplainBtn = document.getElementById("copyMakroExplainBtn");
    if (copyExplainBtn) {
      copyExplainBtn.addEventListener("click", async () => {
        const ok = await copyTextToClipboard(topic.templatePenjelasan || topic.plainText);
        if (ok) {
          const span = copyExplainBtn.querySelector("span");
          copyExplainBtn.classList.add("copied");
          pulseConfirm(copyExplainBtn, "#15803d");
          if (span) swapText(span, "Tersalin ✓");
          showToast(`Penjelasan "${topic.judul}" disalin untuk WhatsApp/Email`);
          setTimeout(() => {
            copyExplainBtn.classList.remove("copied");
            if (span) swapText(span, "Salin Penjelasan");
          }, 1800);
        } else {
          showToast("Gagal menyalin teks ke clipboard");
        }
      });
    }

    const copyLinkBtn = document.getElementById("copyLinkBtn");
    if (copyLinkBtn) {
      copyLinkBtn.addEventListener("click", async () => {
        const shareUrl = `${window.location.href.split("#")[0]}#${topic.id}`;
        const ok = await copyTextToClipboard(shareUrl);
        if (ok) pulseConfirm(copyLinkBtn);
        showToast(ok ? `Tautan #${topic.id} disalin` : `Tautan: #${topic.id}`);
      });
    }

    const editBtn = document.getElementById("editMakroDataBtn");
    if (editBtn) {
      editBtn.addEventListener("click", () => openMakroEditor(topic, editBtn));
    }

    const clearHlBtn = document.getElementById("clearHighlightBtn");
    if (clearHlBtn) {
      clearHlBtn.addEventListener("click", () => {
        state.activeHighlightQuery = "";
        renderMakroTopic(topic);
      });
    }
  }

  // =========================================================================
  // Panel Edit Data (per bagian makro)
  // =========================================================================
  function parseNumberId(raw) {
    let s = String(raw == null ? "" : raw).trim().replace(/\s+/g, "");
    if (!s || s === "-" || s === "–" || s === "…" || s === "...") return null;
    if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function formatEditNumber(v) {
    if (v === null || v === undefined || Number.isNaN(v)) return "";
    return Number(v).toLocaleString("id-ID", { maximumFractionDigits: 6 });
  }

  // Edit Data dikunci kata sandi (disimpan sebagai hash SHA-256); terbuka sampai tab ditutup
  const EDIT_PASS_HASH = "df3e59b66c429e0d09d2029c923425c39d57c2e05b7a1a1329ceaa3630b294aa";
  const EDIT_UNLOCK_KEY = "pst_makro_edit_ok";

  function isEditUnlocked() {
    try {
      return sessionStorage.getItem(EDIT_UNLOCK_KEY) === EDIT_PASS_HASH;
    } catch (_) {
      return false;
    }
  }

  async function sha256Hex(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function askEditPassword(origin, onOk) {
    const existing = document.querySelector(".medit-backdrop");
    if (existing) existing.remove();
    const lastFocus = document.activeElement;
    const wrap = document.createElement("div");
    wrap.className = "medit-backdrop";
    wrap.innerHTML = `
      <form class="medit medit-pass" role="dialog" aria-modal="true" aria-labelledby="meditPassTitle" novalidate>
        <header class="medit-head">
          <div>
            <p class="medit-kicker">Edit Data</p>
            <h2 class="medit-title" id="meditPassTitle">Masukkan kata sandi</h2>
          </div>
          <button type="button" class="medit-x" data-act="cancel" aria-label="Tutup">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </header>
        <div class="medit-body">
          <label class="medit-pick"><span>Kata sandi</span><input type="password" data-pass autocomplete="current-password" required /></label>
          <p class="medit-pass-err" data-err role="alert" hidden>Kata sandi salah.</p>
        </div>
        <footer class="medit-foot">
          <div class="medit-foot-l"></div>
          <div class="medit-foot-r">
            <button type="button" class="btn-outline btn-sm" data-act="cancel">Batal</button>
            <button type="submit" class="btn-primary btn-sm">Buka</button>
          </div>
        </footer>
      </form>`;
    document.body.appendChild(wrap);
    document.body.classList.add("medit-open");
    const form = wrap.querySelector("form");
    const input = wrap.querySelector("[data-pass]");
    const err = wrap.querySelector("[data-err]");
    morphBox(form, origin, { radius: 16 });
    input.focus({ preventScroll: true });

    const close = () => {
      document.removeEventListener("keydown", onKey);
      wrap.remove();
      if (!document.querySelector(".medit-backdrop")) document.body.classList.remove("medit-open");
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    wrap.addEventListener("click", (e) => {
      if (e.target === wrap || e.target.closest("[data-act='cancel']")) {
        close();
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      }
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let ok = false;
      try {
        ok = (await sha256Hex(input.value)) === EDIT_PASS_HASH;
      } catch (_) {
        ok = false;
      }
      if (!ok) {
        err.hidden = false;
        input.value = "";
        input.focus();
        return;
      }
      try {
        sessionStorage.setItem(EDIT_UNLOCK_KEY, EDIT_PASS_HASH);
      } catch (_) {}
      close();
      onOk();
    });
  }

  function openMakroEditor(topic, origin) {
    if (!topic || !Array.isArray(topic.charts)) return;
    if (!isEditUnlocked()) {
      askEditPassword(origin, () => openMakroEditor(topic, origin));
      return;
    }
    const existing = document.querySelector(".medit-backdrop");
    if (existing) existing.remove();

    const draft = JSON.parse(JSON.stringify(loadMakroEdits()));
    const origTopic = MAKRO_ORIGINAL.topik.find((o) => o.id === topic.id);
    const charts = topic.charts;
    let current = charts[0];
    const lastFocus = document.activeElement;

    // Nilai grafik dalam draft (editan tersimpan, atau angka asli)
    const chartValues = (spec) => {
      const e = draft.charts[spec.id];
      if (e) return { labels: e.labels.slice(), data: e.data.map((r) => r.slice()) };
      const oc = origTopic.charts.find((c) => c.id === spec.id);
      return { labels: oc.labels.slice(), data: oc.datasets.map((d) => d.data.slice()) };
    };

    const groupsHtml = () => {
      const groups = [];
      charts.forEach((c) => {
        const key = c.group || "Grafik";
        let g = groups.find((x) => x.key === key);
        if (!g) groups.push((g = { key, items: [] }));
        g.items.push(c);
      });
      return groups
        .map(
          (g) => `<optgroup label="${escapeHtml(g.key)}">${g.items
            .map((c) => `<option value="${c.id}">${draft.charts[c.id] ? "● " : ""}${escapeHtml(c.title)}${c.unit ? ` (${escapeHtml(c.unit)})` : ""}</option>`)
            .join("")}</optgroup>`
        )
        .join("");
    };

    const kpiDraft = draft.kpi[topic.id] || {};
    const kpiOrig = origTopic.kpiUtama || {};

    const wrap = document.createElement("div");
    wrap.className = "medit-backdrop";
    wrap.innerHTML = `
      <div class="medit" role="dialog" aria-modal="true" aria-labelledby="meditTitle">
        <header class="medit-head">
          <div>
            <p class="medit-kicker">Bagian ${topic.nomor} · ${charts.length} grafik</p>
            <h2 class="medit-title" id="meditTitle">Edit data · ${escapeHtml(topic.judul)}</h2>
          </div>
          <button type="button" class="medit-x" data-act="cancel" aria-label="Tutup panel edit">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </header>
        <div class="medit-body">
          ${
            topic.kpiUtama
              ? `<fieldset class="medit-kpi">
                  <legend>Angka utama · ${escapeHtml(topic.kpiUtama.label)}</legend>
                  <label><span>Nilai</span><input type="text" data-kpi="nilai" value="${escapeHtml(kpiDraft.nilai || kpiOrig.nilai || "")}" /></label>
                  <label><span>Pembanding</span><input type="text" data-kpi="pembanding" value="${escapeHtml(kpiDraft.pembanding || kpiOrig.pembanding || "")}" /></label>
                </fieldset>`
              : ""
          }
          <label class="medit-pick"><span>Grafik</span><select data-pick>${groupsHtml()}</select></label>
          <div class="medit-table-wrap"><table class="medit-table" data-table></table></div>
          <div class="medit-tools">
            <button type="button" class="btn-outline btn-xs" data-act="add-col">+ Periode</button>
            <button type="button" class="btn-outline btn-xs" data-act="del-col">− Periode terakhir</button>
            <button type="button" class="btn-outline btn-xs" data-act="reset-chart">Kembalikan angka asli</button>
          </div>
          <p class="medit-hint">Format Indonesia: koma untuk desimal, titik untuk ribuan (mis. 16.827,86). Kosongkan sel bila data belum tersedia. Perubahan tersimpan di browser ini; pakai <strong>Lainnya → Ekspor JSON</strong> untuk dibagikan atau dipasang permanen.</p>
        </div>
        <footer class="medit-foot">
          <div class="medit-foot-l">
            <details class="medit-more">
              <summary class="btn-outline btn-sm" aria-haspopup="menu">Lainnya<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
              <div class="medit-menu" role="menu">
                <button type="button" role="menuitem" data-act="export">Ekspor JSON</button>
                <button type="button" role="menuitem" data-act="import">Impor JSON</button>
                <button type="button" role="menuitem" class="is-danger" data-act="reset-all">Reset semua editan</button>
              </div>
            </details>
            <input type="file" accept="application/json,.json" data-import hidden />
          </div>
          <div class="medit-foot-r">
            <button type="button" class="btn-outline btn-sm" data-act="cancel">Batal</button>
            <button type="button" class="btn-primary btn-sm" data-act="save">Simpan</button>
          </div>
        </footer>
      </div>`;
    document.body.appendChild(wrap);
    document.body.classList.add("medit-open");

    // Panel tumbuh dari tombol "Edit Data", lalu isinya masuk berurutan (stage the focus)
    const dialog = wrap.querySelector(".medit");
    const more = wrap.querySelector(".medit-more");
    morphBox(dialog, origin, { radius: 16 });
    stageIn(dialog.querySelectorAll(".medit-head, .medit-body > *, .medit-foot"), 70, 24);
    if (more) {
      more.addEventListener("toggle", () => {
        if (more.open) morphBox(more.querySelector(".medit-menu"), more.querySelector("summary"), { radius: 12 });
      });
    }

    const table = wrap.querySelector("[data-table]");
    const pick = wrap.querySelector("[data-pick]");

    const renderTable = () => {
      const v = chartValues(current);
      const head = v.labels
        .map((l, j) => `<th><input type="text" class="medit-lbl" data-lbl="${j}" value="${escapeHtml(l)}" aria-label="Label periode ${j + 1}" /></th>`)
        .join("");
      const rows = current.datasets
        .map(
          (d, i) => `<tr><th scope="row">${escapeHtml(d.label)}</th>${v.labels
            .map((_, j) => `<td><input type="text" inputmode="decimal" class="medit-cell" data-r="${i}" data-c="${j}" value="${escapeHtml(formatEditNumber(v.data[i] ? v.data[i][j] : null))}" aria-label="${escapeHtml(d.label)} ${escapeHtml(v.labels[j])}" /></td>`)
            .join("")}</tr>`
        )
        .join("");
      table.innerHTML = `<thead><tr><th class="medit-corner">Seri / Periode</th>${head}</tr></thead><tbody>${rows}</tbody>`;
    };

    // Baca tabel ke draft; kembalikan false bila ada sel tak valid
    const commitTable = () => {
      const labels = [...table.querySelectorAll("[data-lbl]")].map((el) => el.value.trim());
      let ok = true;
      const data = current.datasets.map((_, i) =>
        labels.map((_, j) => {
          const el = table.querySelector(`[data-r="${i}"][data-c="${j}"]`);
          const n = parseNumberId(el ? el.value : "");
          const bad = Number.isNaN(n);
          if (el) el.classList.toggle("is-invalid", bad);
          if (bad) ok = false;
          return bad ? null : n;
        })
      );
      if (!ok) return false;
      const oc = origTopic.charts.find((c) => c.id === current.id);
      const same =
        JSON.stringify(labels) === JSON.stringify(oc.labels) &&
        JSON.stringify(data) === JSON.stringify(oc.datasets.map((d) => d.data.map((x) => (x == null ? null : x))));
      if (same) delete draft.charts[current.id];
      else draft.charts[current.id] = { labels, data };
      return true;
    };

    const commitKpi = () => {
      const n = wrap.querySelector('[data-kpi="nilai"]');
      const p = wrap.querySelector('[data-kpi="pembanding"]');
      if (!n || !p) return;
      const nilai = n.value.trim();
      const pembanding = p.value.trim();
      if (nilai === (kpiOrig.nilai || "") && pembanding === (kpiOrig.pembanding || "")) delete draft.kpi[topic.id];
      else draft.kpi[topic.id] = { nilai, pembanding, kpiNilai: nilai };
    };

    // Tutup: panel menyusut kembali ke tombol asalnya
    let closing = false;
    const close = () => {
      if (closing) return;
      closing = true;
      document.removeEventListener("keydown", onKey);
      const finish = () => {
        wrap.remove();
        document.body.classList.remove("medit-open");
        if (lastFocus && lastFocus.isConnected && lastFocus.focus) lastFocus.focus();
      };
      wrap.classList.add("is-closing");
      const anim = morphBox(dialog, origin, { radius: 16, reverse: true, duration: 240 });
      if (anim) anim.finished.then(finish, finish);
      else finish();
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (more && more.open) {
          more.open = false;
          return;
        }
        close();
      } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        // Pintasan simpan: Ctrl/Cmd + Enter
        e.preventDefault();
        const save = wrap.querySelector('[data-act="save"]');
        if (save) save.click();
      }
    };
    document.addEventListener("keydown", onKey);

    const refreshPick = () => {
      const val = current.id;
      pick.innerHTML = groupsHtml();
      pick.value = val;
    };

    pick.addEventListener("change", () => {
      if (!commitTable()) {
        pick.value = current.id;
        showToast("Perbaiki sel yang ditandai merah dulu");
        return;
      }
      current = charts.find((c) => c.id === pick.value) || charts[0];
      refreshPick();
      renderTable();
    });

    table.addEventListener("input", (e) => {
      if (e.target.classList.contains("medit-cell")) {
        e.target.classList.toggle("is-invalid", Number.isNaN(parseNumberId(e.target.value)));
      }
    });

    wrap.addEventListener("click", (e) => {
      if (e.target === wrap) return close();
      if (more && more.open && !e.target.closest(".medit-more")) more.open = false;
      const btn = e.target.closest("[data-act]");
      if (!btn) return;
      if (more && btn.closest(".medit-menu")) more.open = false;
      const act = btn.getAttribute("data-act");
      if (act === "cancel") return close();
      if (act === "add-col" || act === "del-col") {
        if (!commitTable()) return showToast("Perbaiki sel yang ditandai merah dulu");
        const v = chartValues(current);
        if (act === "add-col") {
          v.labels.push(`Baru ${v.labels.length + 1}`);
          v.data = current.datasets.map((_, i) => [...(v.data[i] || []), null]);
        } else if (v.labels.length > 1) {
          v.labels.pop();
          v.data = v.data.map((r) => r.slice(0, v.labels.length));
        }
        draft.charts[current.id] = { labels: v.labels, data: v.data };
        renderTable();
        if (act === "add-col") {
          const last = table.querySelectorAll("[data-lbl]");
          if (last.length) last[last.length - 1].select();
        }
        return;
      }
      if (act === "reset-chart") {
        delete draft.charts[current.id];
        refreshPick();
        renderTable();
        return showToast("Angka asli grafik ini dikembalikan (belum disimpan)");
      }
      if (act === "reset-all") {
        if (!window.confirm("Hapus semua editan data makro di browser ini dan kembali ke angka dokumen asli?")) return;
        saveMakroEdits({ charts: {}, kpi: {} });
        applyMakroEdits(loadMakroEdits());
        close();
        handleRouteChange();
        return showToast("Semua editan dihapus, angka asli dipulihkan");
      }
      if (act === "export") {
        if (!commitTable()) return showToast("Perbaiki sel yang ditandai merah dulu");
        commitKpi();
        const blob = new Blob([JSON.stringify({ ...draft, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `editan-indikator-makro-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        return showToast("File JSON editan diunduh");
      }
      if (act === "import") return wrap.querySelector("[data-import]").click();
      if (act === "save") {
        if (!commitTable()) return showToast("Perbaiki sel yang ditandai merah dulu");
        commitKpi();
        if (!saveMakroEdits(draft)) return showToast("Gagal menyimpan di browser");
        applyMakroEdits(loadMakroEdits());
        close();
        handleRouteChange();
        showToast("Data tersimpan dan grafik diperbarui");
      }
    });

    wrap.querySelector("[data-import]").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const o = JSON.parse(await file.text());
        if (!o || typeof o !== "object" || (typeof o.charts !== "object" && typeof o.kpi !== "object")) throw new Error("format");
        const known = new Set(MAKRO_ORIGINAL.topik.flatMap((t) => t.charts.map((c) => c.id)));
        const charts2 = {};
        Object.entries(o.charts || {}).forEach(([id, v]) => {
          if (known.has(id) && v && Array.isArray(v.labels) && Array.isArray(v.data)) charts2[id] = { labels: v.labels.map(String), data: v.data.map((r) => (Array.isArray(r) ? r.map((x) => (typeof x === "number" ? x : null)) : [])) };
        });
        const kpi2 = {};
        Object.entries(o.kpi || {}).forEach(([id, v]) => {
          if (v && typeof v === "object") kpi2[id] = { nilai: String(v.nilai || ""), pembanding: String(v.pembanding || ""), kpiNilai: String(v.kpiNilai || v.nilai || "") };
        });
        saveMakroEdits({ charts: charts2, kpi: kpi2 });
        applyMakroEdits(loadMakroEdits());
        close();
        handleRouteChange();
        showToast(`Editan diimpor: ${Object.keys(charts2).length} grafik`);
      } catch (_) {
        showToast("File JSON tidak dikenali");
      }
    });

    pick.value = current.id;
    renderTable();
    const first = wrap.querySelector("input:not([hidden]), select");
    if (first) first.focus();
  }

  // =========================================================================
  // Landing Page (#cari): one search box over every SOP/FAQ topic and every
  // Indikator Makro bagian.
  // =========================================================================
  function landingResultLabel(topic) {
    if (topic.sourceType === "makro") return `Makro ${topic.nomor} · Indikator Makro`;
    return `${topic.jenis} ${topic.nomor} · ${topic.bagianJudul}`;
  }

  // Di halaman Cari, bilah tab mode (tombol yang sama) pindah ke dalam kartu cari,
  // di bawah kotak ketik; di halaman lain kembali ke kepala situs.
  // Harus dipanggil dengan false SEBELUM isi reader diganti, agar tombolnya tidak ikut terhapus.
  function placeModeTabs(onLanding) {
    const nav = document.querySelector(".topbar-tabs");
    const header = document.querySelector(".topbar");
    if (!nav || !header) return;
    const slot = onLanding ? document.getElementById("landingModes") : null;
    if (slot) slot.appendChild(nav);
    else if (nav.parentElement !== header) header.appendChild(nav);
  }

  // Logo MACCA PST halaman Cari (dibangun oleh tools/build-logo.py): GIF diputar sekali tanpa ulang,
  // versi gelap/terang mengikuti tema, berhenti di logo utuh. Kepala situs memakai logo M diam (index.html).
  // Browser memutar GIF dengan URL yang sama hanya sekali, jadi untuk memutar ulang (tiap kali
  // halaman Cari dibuka, atau tema diganti) dipakai object URL baru dari blob yang sama.
  const LOGO_FILES = {
    landing: { dark: "assets/macca-pst-once.gif", light: "assets/macca-pst-once-light.gif" },
    still: { dark: "assets/macca-pst.png", light: "assets/macca-pst-light.png" },
  };
  const logoBlobs = new Map();
  const logoObjectUrls = new WeakMap();

  function logoTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function showLogo(img, kind, replay) {
    if (!img) return;
    const theme = logoTheme();
    const src = LOGO_FILES[kind][theme];
    const source = img.parentElement && img.parentElement.querySelector("source");
    if (source) source.srcset = LOGO_FILES.still[theme];
    const oldUrl = logoObjectUrls.get(img);
    if (oldUrl) {
      URL.revokeObjectURL(oldUrl);
      logoObjectUrls.delete(img);
    }
    const blob = replay && logoBlobs.get(src);
    if (blob) {
      const url = URL.createObjectURL(blob);
      logoObjectUrls.set(img, url);
      img.src = url;
      return;
    }
    img.src = src;
    if (!logoBlobs.has(src)) {
      // Simpan salinan untuk pemutaran ulang berikutnya (tanpa unduh ulang)
      logoBlobs.set(src, null);
      fetch(src)
        .then((r) => (r.ok ? r.blob() : null))
        .then((b) => (b ? logoBlobs.set(src, b) : logoBlobs.delete(src)))
        .catch(() => logoBlobs.delete(src));
    }
  }

  // Tema diganti: tukar ke logo versi tema baru (animasinya diputar sekali lagi)
  function refreshLogosForTheme() {
    showLogo(document.querySelector(".landing-brand img"), "landing", true);
  }

  function renderLanding() {
    destroyActiveCharts();
    placeModeTabs(false);
    dom.readerContainer.innerHTML = `
      <section class="landing">
        <div class="landing-inner">
          <h1 class="landing-title"><picture class="landing-brand"><source media="(prefers-reduced-motion: reduce)" /><img alt="MACCA PST" width="1200" height="375" /></picture></h1>
          <div class="landing-box-wrap">
          <div class="landing-aura" aria-hidden="true"><span class="aura-b"></span><span class="aura-g"></span><span class="aura-o"></span></div>
          <form class="landing-box" id="landingForm" role="search" autocomplete="off">
            <div class="landing-field search-pill">
            <svg class="landing-field-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"></circle><line x1="20.5" y1="20.5" x2="16.4" y2="16.4"></line></svg>
            <label class="sr-only" for="landingInput">Cari di SOP, FAQ, dan Indikator Makro</label>
            <input
              id="landingInput"
              class="landing-input"
              type="text"
              placeholder="Ketik kata kunci, mis. inflasi, data mikro, IPM…"
              spellcheck="false"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded="false"
              aria-controls="landingResults"
            />
            <button type="submit" class="landing-go" aria-label="Buka hasil teratas">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
            </button>
            </div>
            <div class="landing-results hidden" id="landingResults" role="listbox" aria-label="Hasil pencarian"></div>
            <div class="landing-modes" id="landingModes"></div>
          </form>
          </div>
        </div>
      </section>
    `;

    document.title = "Cari · MACCA PST";
    showLogo(dom.readerContainer.querySelector(".landing-brand img"), "landing", true);
    placeModeTabs(true);
    bindLanding();
    // Stage the focus: judul → kotak cari
    stageIn(
      dom.readerContainer.querySelectorAll(".landing-title, .landing-box"),
      40,
      45
    );
  }

  function bindLanding() {
    bindSearchBox({
      form: document.getElementById("landingForm"),
      input: document.getElementById("landingInput"),
      results: document.getElementById("landingResults"),
      rowPrefix: "landing-row",
      autofocus: !isMobileViewport(),
    });
  }

  // Kotak cari di kepala situs (halaman SOP & FAQ dan Indikator Makro): mesin cari yang sama
  // dengan halaman Cari; hasilnya pop-up di bawah kotak, tertutup setelah dipilih atau klik di luar.
  function bindHeaderSearch() {
    const form = document.getElementById("headerSearchForm");
    if (!form) return;
    const box = bindSearchBox({
      form,
      input: document.getElementById("headerSearchInput"),
      results: document.getElementById("headerResults"),
      rowPrefix: "header-row",
      autofocus: false,
      resetOnOpen: true,
    });
    document.addEventListener("pointerdown", (e) => {
      if (!form.contains(e.target)) box.close();
    });
  }

  // Saat meninggalkan halaman Cari, kotak cari "terbang" dari kartu Cari ke kepala situs
  function flyHeaderSearch(fromRect) {
    const field = document.querySelector(".topbar-search-field");
    if (!fromRect || !field || !canAnimate(field)) return;
    const to = field.getBoundingClientRect();
    if (!to.width) return;
    const parent = field.parentElement.getBoundingClientRect();
    // Kotak dipusatkan vertikal di wadahnya, jadi puncaknya ikut bergeser saat tingginya dianimasikan
    const startTop = parent.top + (parent.height - fromRect.height) / 2;
    field.animate(
      [
        {
          width: `${fromRect.width}px`,
          height: `${fromRect.height}px`,
          transform: `translate(${fromRect.left - to.left}px, ${fromRect.top - startTop}px)`,
        },
        { width: `${to.width}px`, height: `${to.height}px`, transform: "none" },
      ],
      { duration: 460, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
    );
  }

  function bindSearchBox({ form, input, results, rowPrefix, autofocus, resetOnOpen }) {
    if (!form || !input || !results) return { close() {} };

    let selected = 0;
    let selPos = 0;
    let items = [];
    // Hick: 4 hasil teratas dulu; sisanya di balik satu tombol
    const LANDING_VISIBLE = 4;

    const visibleRows = () =>
      Array.from(results.querySelectorAll("[data-landing-row]")).filter((row) => !row.hidden);

    const select = (pos) => {
      const rows = visibleRows();
      if (!rows.length) return;
      selPos = (pos + rows.length) % rows.length;
      results
        .querySelectorAll("[data-landing-row]")
        .forEach((row) => row.setAttribute("aria-selected", "false"));
      rows[selPos].setAttribute("aria-selected", "true");
      selected = Number(rows[selPos].getAttribute("data-landing-row"));
      input.setAttribute("aria-activedescendant", rows[selPos].id);
      rows[selPos].scrollIntoView({ block: "nearest" });
    };

    const run = () => {
      const query = input.value.trim();
      if (query.length < 2) {
        results.classList.add("hidden");
        results.innerHTML = "";
        input.setAttribute("aria-expanded", "false");
        items = [];
        return;
      }
      const matches = searchHandbook(query, 7);
      items = matches.map((m) => ({ kind: "topic", topic: m.topic, excerpt: m.excerpt }));
      const extra = matches.length - LANDING_VISIBLE;

      results.innerHTML =
        items
          .map((item, i) => {
            const excerpt = (item.excerpt || "").replace(/\*\*/g, "");
            return `
            <a class="landing-row" id="${rowPrefix}-${i}" role="option" data-landing-row="${i}" href="#${item.topic.id}"${i >= LANDING_VISIBLE ? " hidden" : ""}>
              <span class="landing-row-label">${escapeHtml(landingResultLabel(item.topic))}</span>
              <span class="landing-row-title">${applySafeHighlight(escapeHtml(item.topic.judul), query)}</span>
              ${excerpt ? `<span class="landing-row-excerpt">${applySafeHighlight(escapeHtml(excerpt), query)}</span>` : ""}
            </a>`;
          })
          .join("") +
        (extra > 0 ? `<button type="button" class="landing-more" data-landing-more>+ ${extra} hasil lain</button>` : "");
      if (matches.length === 0) {
        results.insertAdjacentHTML(
          "afterbegin",
          `<p class="landing-empty">Belum ada yang cocok dengan “${escapeHtml(query)}”. Coba kata lain yang lebih singkat.</p>`
        );
      }
      const wasHidden = results.classList.contains("hidden");
      results.classList.remove("hidden");
      input.setAttribute("aria-expanded", "true");
      select(0);
      // Panel hasil tersingkap dari tepi kotak cari (reveal bermasker)
      if (wasHidden) maskReveal(results, { duration: 280 });
    };

    const open = (idx) => {
      const item = items[idx];
      if (!item) return;
      state.activeHighlightQuery = input.value.trim();
      if (resetOnOpen) {
        input.value = "";
        run();
        input.blur();
      }
      window.location.hash = `#${item.topic.id}`;
    };

    let debounce = null;
    input.addEventListener("focus", () => {
      if (input.value.trim().length >= 2 && results.classList.contains("hidden")) run();
    });
    input.addEventListener("input", () => {
      clearTimeout(debounce);
      debounce = setTimeout(run, 70);
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        select(selPos + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        select(selPos - 1);
      } else if (e.key === "Escape") {
        if (!input.value && resetOnOpen) input.blur();
        input.value = "";
        run();
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearTimeout(debounce);
      if (!items.length) run();
      open(selected);
    });

    results.addEventListener("click", (e) => {
      const more = e.target.closest("[data-landing-more]");
      if (more) {
        e.preventDefault();
        const extras = Array.from(results.querySelectorAll("[data-landing-row][hidden]"));
        extras.forEach((row) => {
          row.hidden = false;
        });
        more.remove();
        stageIn(extras, 0, 35);
        input.focus();
        return;
      }
      const row = e.target.closest("[data-landing-row]");
      if (!row) return;
      e.preventDefault();
      open(Number(row.getAttribute("data-landing-row")));
    });

    results.addEventListener("mousemove", (e) => {
      const row = e.target.closest("[data-landing-row]");
      if (row) select(visibleRows().indexOf(row));
    });

    if (autofocus) input.focus();

    return {
      close() {
        clearTimeout(debounce);
        results.classList.add("hidden");
        input.setAttribute("aria-expanded", "false");
      },
    };
  }

  // =========================================================================
  // URL Hash Routing (#cari, #beranda, #bab-03-07, #makro-ringkasan, #makro-01..10)
  // =========================================================================
  function resolveHash(rawHash) {
    const clean = (rawHash || "").replace(/^#/, "").trim().toLowerCase();


    // No hash -> search landing page
    if (!clean || clean === "cari" || clean === "search") {
      return { type: "cari" };
    }

    // Makro routes
    if (clean === "makro" || clean === "makro-ringkasan" || clean === "ringkasan-makro") {
      return MAKRO ? { type: "makro-ringkasan" } : { type: "beranda" };
    }
    if (makroById.has(clean)) {
      return { type: "makro-topic", topic: makroById.get(clean) };
    }
    const makroShort = clean.match(/^makro-?0?(\d{1,2})$/);
    if (makroShort) {
      const padded = makroShort[1].padStart(2, "0");
      if (makroByNumber.has(padded)) {
        return { type: "makro-topic", topic: makroByNumber.get(padded) };
      }
    }

    if (clean === "buku-tamu" || clean === "bukutamu") {
      return { type: "buku-tamu" };
    }

    // SOP & FAQ routes
    if (clean === "beranda" || clean === "home") {
      return { type: "beranda" };
    }
    if (topicById.has(clean)) {
      return { type: "topic", topic: topicById.get(clean) };
    }
    const numMatch = clean.match(/(\d{1,2})$/);
    if (numMatch) {
      const padded = numMatch[1].padStart(2, "0");
      if (topicByNumber.has(padded)) {
        return { type: "topic", topic: topicByNumber.get(padded) };
      }
    }
    return { type: "beranda" };
  }

  function handleRouteChange() {
    const resolved = resolveHash(window.location.hash);
    const landingField = document.body.classList.contains("is-landing")
      ? document.querySelector(".landing-field")
      : null;
    const landingFieldRect = landingField ? landingField.getBoundingClientRect() : null;

    placeModeTabs(false);
    document.body.classList.toggle("is-landing", resolved.type === "cari");
    document.body.classList.toggle("is-dashboard", resolved.type === "makro-ringkasan");
    // Mode Makro tanpa sidebar: navigasi bagian lewat kartu dashboard & dropdown breadcrumb
    document.body.classList.toggle("is-makro", String(resolved.type).startsWith("makro"));

    if (resolved.type === "cari") {
      state.activeRoute = "cari";
      renderLanding();
    } else if (resolved.type === "makro-ringkasan") {
      state.activeMode = "makro";
      state.activeRoute = "makro-ringkasan";
      state.lastMakroRoute = "makro-ringkasan";
      saveActiveMode("makro");
      renderMakroSummary();
    } else if (resolved.type === "makro-topic") {
      const mt = resolved.topic;
      state.activeMode = "makro";
      state.activeRoute = mt.id;
      state.lastMakroRoute = mt.id;
      saveActiveMode("makro");
      renderMakroTopic(mt);
    } else if (resolved.type === "topic") {
      destroyActiveCharts();
      const topic = resolved.topic;
      state.activeMode = "sop";
      state.activeRoute = topic.id;
      state.lastSopRoute = topic.id;
      state.expandedBagian.add(`bagian-${topic.bagianNomor}`);
      state.openBagian = `bagian-${topic.bagianNomor}`;
      saveActiveMode("sop");
      renderTopic(topic);
    } else if (resolved.type === "buku-tamu") {
      destroyActiveCharts();
      state.activeMode = "sop";
      state.activeRoute = "buku-tamu";
      saveActiveMode("sop");
      renderBukuTamu();
    } else {
      destroyActiveCharts();
      state.activeMode = "sop";
      state.activeRoute = "beranda";
      state.lastSopRoute = "beranda";
      saveActiveMode("sop");
      renderBeranda();
    }

    renderSidebar();
    triggerFadeIn();
    window.scrollTo(0, 0);
    updateReadingProgress();
    if (resolved.type !== "cari") flyHeaderSearch(landingFieldRect);

    // Scroll active sidebar link into view gently
    if (resolved.type === "topic") {
      const activeEl = dom.sidebarNav.querySelector(
        `.topic-link[data-topic-id="${resolved.topic.id}"]`
      );
      if (activeEl && activeEl.scrollIntoView) {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    } else if (resolved.type === "makro-topic") {
      const activeEl = dom.sidebarNav.querySelector(
        `.makro-nav-link[data-makro-id="${resolved.topic.id}"]`
      );
      if (activeEl && activeEl.scrollIntoView) {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    }

    if (isMobileViewport() && state.mobileSidebarOpen) {
      setMobileSidebar(false);
    }
  }

  // =========================================================================
  // Smart Offline Scoring Engine & RAG Retrieval
  // =========================================================================
  function tokenizeQuery(query) {
    const norm = normalizeText(query);
    const rawTokens = norm.split(/\s+/).filter((t) => t.length >= 2);
    const filtered = rawTokens.filter((t) => !STOPWORDS_ID.has(t));
    return filtered.length > 0 ? filtered : rawTokens;
  }

  function expandQueryTokens(tokens) {
    const expanded = new Map(); // term -> weight
    tokens.forEach((tok) => {
      expanded.set(tok, 1.0);
      if (DOMAIN_SYNONYMS[tok]) {
        DOMAIN_SYNONYMS[tok].forEach((syn) => {
          if (!expanded.has(syn)) expanded.set(syn, 0.55);
        });
      }
    });
    return expanded;
  }

  function countOccurrences(haystack, needle) {
    if (!needle || needle.length < 2) return 0;
    let count = 0;
    let idx = 0;
    while ((idx = haystack.indexOf(needle, idx)) !== -1) {
      count++;
      idx += needle.length;
    }
    return count;
  }

  function extractBestExcerpt(topic, rawQuery, tokens) {
    const lines = (topic.plainText || "")
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) return "";

    const normQ = normalizeText(rawQuery);
    let bestScore = -1;
    let bestIdx = 0;

    lines.forEach((line, idx) => {
      const nl = normalizeText(line);
      let s = 0;
      if (normQ.length >= 3 && nl.includes(normQ)) s += 15;
      tokens.forEach((tok) => {
        if (nl.includes(tok)) s += 4;
      });
      if (s > bestScore) {
        bestScore = s;
        bestIdx = idx;
      }
    });

    // Take best line + neighbor if short
    let excerpt = lines[bestIdx];
    if (excerpt.length < 130 && lines[bestIdx + 1]) {
      excerpt += " " + lines[bestIdx + 1];
    }
    if (excerpt.length > 270) {
      excerpt = excerpt.slice(0, 267).trim() + "…";
    }
    return excerpt;
  }

  const MAKRO_INTENT_REGEX =
    /\b(ipm|uhh|hls|rls|ppp|ipg|ikg|idg|pdrb|adhb|adhk|q-to-q|y-on-y|c-to-c|m-to-m|y-to-d|inflasi|ihk|shk|susenas|sakernas|tpt|tpak|sp2020|proyeksi|kepadatan|luas wilayah|vhts|tpk|rlmt|hotel|wisatawan|pariwisata|ksa|ubinan|lbs|padi|beras|gkg|gini|p0|p1|p2|tabel 6\.5|tahun dasar|115,77|104,35|844,02|8,99|2,40|72,60|6,03|16\.827|3,63|117\.824|745\.475|4\.559|4\.571|4\.567|bintang|indikator makro)\b/i;

  function searchHandbook(query, maxResults) {
    const limit = maxResults || 5;
    const normQuery = normalizeText(query);
    if (!normQuery) return [];

    const coreTokens = tokenizeQuery(query);
    const expandedMap = expandQueryTokens(coreTokens);
    const isMakroIntent = MAKRO_INTENT_REGEX.test(query);

    // Check explicit number references, e.g., "SOP 12", "FAQ 47", "Lampiran 57", "Makro 08"
    const explicitSopNums = [];
    const sopNumRegex = /\b(?:sop|faq|lampiran|nomor|no\.?)\s*0?(\d{1,2})\b/gi;
    let m;
    while ((m = sopNumRegex.exec(query)) !== null) {
      explicitSopNums.push(m[1].padStart(2, "0"));
    }

    const explicitMakroNums = [];
    const makroNumRegex = /\b(?:makro|bagian)\s*0?(\d{1,2})\b/gi;
    while ((m = makroNumRegex.exec(query)) !== null) {
      explicitMakroNums.push(m[1].padStart(2, "0"));
    }

    const candidates = allTopics.concat(allMakroTopics);
    const scored = [];

    candidates.forEach((topic) => {
      let score = 0;
      let coreMatchedCount = 0;
      const isMakroItem = topic.sourceType === "makro";

      // Explicit topic number match gets highest priority
      if (!isMakroItem && explicitSopNums.includes(topic.nomor)) {
        score += 40;
      }
      if (isMakroItem && explicitMakroNums.includes(topic.nomor)) {
        score += 40;
      }

      // Exact phrase match in title or body
      if (normQuery.length >= 3) {
        if (topic.searchTitle.includes(normQuery)) score += 26;
        if (topic.searchBody.includes(normQuery)) score += 16;
      }

      // Check core tokens and synonym tokens
      expandedMap.forEach((weight, term) => {
        const titleHits = countOccurrences(topic.searchTitle, term);
        const bodyHits = countOccurrences(topic.searchBody, term);

        if (titleHits > 0 || bodyHits > 0) {
          if (weight === 1.0) coreMatchedCount++;
          score += Math.min(titleHits, 3) * 8 * weight;
          score += Math.min(bodyHits, 5) * 3.2 * weight;
        }
      });

      // Coverage bonus when multiple user query tokens appear in the same topic
      if (coreTokens.length > 1 && coreMatchedCount > 0) {
        const coverage = coreMatchedCount / coreTokens.length;
        score += coverage * 12;
      }

      // Contextual boost when in Makro mode or asking specifically about macro figures/surveys
      if (score >= 4) {
        if (isMakroItem && (state.activeMode === "makro" || isMakroIntent)) {
          score += state.activeMode === "makro" ? 6 : 4;
        } else if (!isMakroItem && state.activeMode === "sop" && !isMakroIntent) {
          score += 2;
        }

        scored.push({
          topic,
          score,
          excerpt: extractBestExcerpt(topic, query, coreTokens),
        });
      }
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit);
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================
  function bindEvents() {
    // Topbar Mode Switcher (SOP & FAQ  <->  Cheat Sheet Indikator Makro)
    if (dom.modeBtnSop) {
      dom.modeBtnSop.addEventListener("click", () => switchAppMode("sop"));
    }
    if (dom.modeBtnMakro) {
      dom.modeBtnMakro.addEventListener("click", () => switchAppMode("makro"));
    }
    bindHeaderSearch();

    // Sidebar toggle & mobile backdrop
    dom.sidebarToggleBtn.addEventListener("click", toggleSidebar);
    dom.sidebarBackdrop.addEventListener("click", () => setMobileSidebar(false));

    // Theme toggle
    dom.themeToggleBtn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      switchThemeWithReveal(cur === "dark" ? "light" : "dark", dom.themeToggleBtn);
    });

    // Real-time Sidebar Search
    dom.sidebarSearch.addEventListener("input", () => {
      state.searchQuery = dom.sidebarSearch.value;
      renderSidebar();
    });

    dom.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      state.activeHighlightQuery = "";
      dom.sidebarSearch.value = "";
      renderSidebar();
      if (state.activeMode === "makro" && makroById.has(state.activeRoute)) {
        renderMakroTopic(makroById.get(state.activeRoute));
      } else if (state.activeRoute !== "beranda" && topicById.has(state.activeRoute)) {
        renderTopic(topicById.get(state.activeRoute));
      }
      dom.sidebarSearch.focus();
    });

    // Category filter pills
    dom.filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.categoryFilter = pill.getAttribute("data-filter") || "all";
        dom.filterPills.forEach((p) => {
          const isActive = p === pill;
          p.classList.toggle("active", isActive);
          p.setAttribute("aria-selected", String(isActive));
        });
        renderSidebar();
      });
    });

    // Delegate sidebar accordion & topic clicks (SOP & Makro)
    dom.sidebarNav.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-bagian-toggle]");
      if (toggleBtn) {
        const bagId = toggleBtn.getAttribute("data-bagian-toggle");
        if (state.expandedBagian.has(bagId)) {
          state.expandedBagian.delete(bagId);
        } else {
          state.expandedBagian.add(bagId);
        }
        renderSidebar();
        return;
      }

      const topicLink = e.target.closest("[data-topic-id]");
      if (topicLink) {
        state.activeHighlightQuery = state.searchQuery.trim();
        const targetId = topicLink.getAttribute("data-topic-id");
        if (targetId === state.activeRoute && topicById.has(targetId)) {
          renderTopic(topicById.get(targetId));
          if (isMobileViewport()) setMobileSidebar(false);
        }
        return;
      }

      const makroLink = e.target.closest("[data-makro-id]");
      if (makroLink) {
        state.activeHighlightQuery = state.searchQuery.trim();
        const targetId = makroLink.getAttribute("data-makro-id");
        if (targetId === state.activeRoute && makroById.has(targetId)) {
          renderMakroTopic(makroById.get(targetId));
          if (isMobileViewport()) setMobileSidebar(false);
        }
      }
    });

    // Expand / Collapse all Bagian
    dom.expandAllBtn.addEventListener("click", () => {
      DATA.bagian.forEach((b) => state.expandedBagian.add(b.id));
      renderSidebar();
    });

    dom.collapseAllBtn.addEventListener("click", () => {
      state.expandedBagian.clear();
      renderSidebar();
    });

    // Hash routing
    window.addEventListener("hashchange", handleRouteChange);

    // Cetak: bangun dulu grafik yang belum sempat masuk layar
    window.addEventListener("beforeprint", flushPendingCharts);
    window.addEventListener("afterprint", () => {
      chartsPrinting = false;
    });

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.mobileSidebarOpen) setMobileSidebar(false);
      if (
        e.key === "/" &&
        document.activeElement.tagName !== "INPUT" &&
        document.activeElement.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        // Sidebar sudah tidak ada: "/" fokus ke kotak cari di tengah halaman
        const target = document.getElementById("sopNavSearch") || document.getElementById("landingInput");
        if (target) target.focus();
        else window.location.hash = "#cari";
      }
    });

    // Handle viewport resize & reading progress scroll cleanly
    window.addEventListener("scroll", updateReadingProgress, { passive: true });
    window.addEventListener("resize", () => {
      if (!isMobileViewport() && state.mobileSidebarOpen) {
        setMobileSidebar(false);
      }
      updateReadingProgress();
    });
  }

  // =========================================================================
  // Buku Tamu PST (#buku-tamu): konsumen mengisi data diri, petugas (PIN) melengkapi
  // layanan. Data disimpan di Google Sheet lewat Apps Script (lihat README).
  // =========================================================================
  const BT = window.PSTBukuTamu;
  const BT_KEYS = {
    QUEUE: "pst_bone_bukutamu_queue",
    PETUGAS: "pst_bone_petugas",
  };
  const BT_TIMEOUT_MS = 20000;
  const BT_RETRY_MS = 30000;
  let btFlushing = false;
  let btNoticeTimer = null;
  let btRetryTimer = null;
  // PIN petugas hanya di memori: hilang saat panel Petugas ditutup atau halaman ditinggalkan,
  // supaya tamu berikutnya di tablet bersama tidak bisa melihat daftar tamu.
  let btPin = "";

  function bukuTamuUrl() {
    return window.BUKU_TAMU_URL_OVERRIDE || BUKU_TAMU_URL;
  }

  function btRead(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  function btWrite(storage, key, value) {
    try {
      if (value == null) storage.removeItem(key);
      else storage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  // Galat dilempar dengan err.kind: "network" (fetch gagal, timeout) atau "reply" (HTTP bukan 2xx,
  // balasan bukan JSON, mis. halaman izin Google karena deployment salah atur). Balasan {ok:false} dikembalikan.
  async function sendBukuTamu(action, payload) {
    const url = bukuTamuUrl();
    if (!url) throw Object.assign(new Error("Buku tamu belum terhubung"), { kind: "config" });
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), BT_TIMEOUT_MS);
    let res;
    try {
      res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...payload, action }),
        signal: ctrl.signal,
      });
    } catch (err) {
      throw Object.assign(new Error("Tidak bisa terhubung"), { kind: "network" });
    } finally {
      clearTimeout(timer);
    }
    if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { kind: "reply" });
    try {
      return await res.json();
    } catch (_) {
      throw Object.assign(new Error("Balasan bukan JSON"), { kind: "reply" });
    }
  }

  function btQueue() {
    return btRead(localStorage, BT_KEYS.QUEUE, []);
  }

  function btQueueWrite(queue) {
    btWrite(localStorage, BT_KEYS.QUEUE, queue.length ? queue : null);
    updateBtPending();
  }

  async function flushBukuTamuQueue() {
    if (btFlushing || !bukuTamuUrl() || !btQueue().length) return;
    btFlushing = true;
    try {
      await BT.flushQueue({ read: btQueue, write: btQueueWrite, send: (e) => sendBukuTamu(e.action, e.data) });
    } finally {
      btFlushing = false;
      scheduleBtRetry();
    }
  }

  // Selama masih ada isian tertunda, coba kirim tiap 30 detik (timeout tidak memicu event "online").
  function scheduleBtRetry() {
    clearTimeout(btRetryTimer);
    if (btQueue().length && bukuTamuUrl()) btRetryTimer = setTimeout(flushBukuTamuQueue, BT_RETRY_MS);
  }

  function updateBtPending() {
    const box = document.getElementById("btPending");
    if (!box) return;
    const n = btQueue().length;
    box.hidden = n === 0;
    const label = box.querySelector("[data-bt-pending-n]");
    if (label) label.textContent = String(n);
  }

  function btOptions(list, selected, placeholder) {
    const head = `<option value="">${escapeHtml(placeholder)}</option>`;
    return head + list.map((v) => `<option value="${escapeHtml(v)}"${v === selected ? " selected" : ""}>${escapeHtml(v)}</option>`).join("");
  }

  function btField(prefix, name, label, control, required) {
    const id = `${prefix}-${name}`;
    return `
      <div class="bt-field" data-bt-field="${name}">
        <label class="bt-label" for="${id}">${escapeHtml(label)}${required ? ' <span class="bt-req" aria-hidden="true">*</span>' : ""}</label>
        ${control(id)}
        <p class="bt-err" id="${id}-err" hidden></p>
      </div>`;
  }

  function btGuestFieldsHtml(prefix) {
    const text = (name, extra = "") => (id) =>
      `<input class="bt-input" id="${id}" name="${name}" type="text" autocomplete="off" aria-describedby="${id}-err" ${extra} />`;
    const select = (name, list, ph) => (id) =>
      `<select class="bt-input" id="${id}" name="${name}" aria-describedby="${id}-err">${btOptions(list, "", ph)}</select>`;
    const radios = (id) => `
      <div class="bt-radios" id="${id}" role="radiogroup" aria-describedby="${id}-err">
        ${BT.JENIS_KELAMIN.map((v) => `<label class="bt-radio"><input type="radio" name="jk" value="${escapeHtml(v)}" /><span>${escapeHtml(v)}</span></label>`).join("")}
      </div>`;
    return `
      ${btField(prefix, "nama", "Nama", text("nama", 'maxlength="120"'), true)}
      ${btField(prefix, "hp", "No. HP/WhatsApp", text("hp", 'inputmode="tel" maxlength="20" placeholder="0812-3456-7890"'), true)}
      ${btField(prefix, "instansi", "Instansi/asal", text("instansi", 'maxlength="160" placeholder="Mis. Dinas Pertanian, Universitas Hasanuddin, umum"'), true)}
      ${btField(prefix, "jk", "Jenis kelamin", radios, false)}
      ${btField(prefix, "pekerjaan", "Pekerjaan", select("pekerjaan", BT.PEKERJAAN, "Pilih pekerjaan"), false)}
      ${btField(prefix, "tujuan", "Tujuan penggunaan data", select("tujuan", BT.TUJUAN, "Pilih tujuan"), false)}
      <div class="bt-wide">${btField(prefix, "dicari", "Data yang dicari", (id) =>
        `<textarea class="bt-input" id="${id}" name="dicari" rows="3" maxlength="500" aria-describedby="${id}-err" placeholder="Mis. jumlah penduduk per kecamatan 2025"></textarea>`, true)}</div>`;
  }

  function btServiceFieldsHtml(prefix, defaults = {}) {
    const petugas = btRead(localStorage, BT_KEYS.PETUGAS, "") || "";
    const select = (name, list, ph) => (id) =>
      `<select class="bt-input" id="${id}" name="${name}" aria-describedby="${id}-err">${btOptions(list, defaults[name] || "", ph)}</select>`;
    return `
      ${btField(prefix, "layanan", "Jenis layanan", select("layanan", BT.LAYANAN, "Pilih layanan"), true)}
      ${btField(prefix, "kanal", "Kanal", select("kanal", BT.KANAL, "Pilih kanal"), true)}
      ${btField(prefix, "statusData", "Status data", select("statusData", BT.STATUS_DATA, "Pilih status"), true)}
      ${btField(prefix, "petugas", "Nama petugas", (id) =>
        `<input class="bt-input" id="${id}" name="petugas" type="text" maxlength="80" value="${escapeHtml(petugas)}" aria-describedby="${id}-err" />`, true)}
      <div class="bt-wide">${btField(prefix, "catatan", "Catatan", (id) =>
        `<textarea class="bt-input" id="${id}" name="catatan" rows="2" maxlength="500" aria-describedby="${id}-err"></textarea>`, false)}</div>`;
  }

  function btFormValues(form) {
    const fd = new FormData(form);
    const out = {};
    for (const [k, v] of fd.entries()) out[k] = typeof v === "string" ? v : "";
    return out;
  }

  function btShowErrors(form, errors) {
    form.querySelectorAll("[data-bt-field]").forEach((wrap) => {
      const name = wrap.getAttribute("data-bt-field");
      const msg = errors[name] || "";
      const err = wrap.querySelector(".bt-err");
      const ctl = wrap.querySelector(".bt-input, .bt-radios");
      if (err) {
        err.textContent = msg;
        err.hidden = !msg;
      }
      if (ctl) ctl.setAttribute("aria-invalid", msg ? "true" : "false");
    });
    const first = form.querySelector('[aria-invalid="true"]');
    if (first) (first.matches(".bt-radios") ? first.querySelector("input") : first).focus();
  }

  function btNotice(el, kind, html, ms) {
    if (!el) return;
    clearTimeout(btNoticeTimer);
    el.className = `bt-notice bt-notice-${kind}`;
    el.innerHTML = html;
    el.hidden = false;
    if (ms) btNoticeTimer = setTimeout(() => { el.hidden = true; }, ms);
  }

  function renderBukuTamu() {
    btPin = "";
    const connected = Boolean(bukuTamuUrl());
    dom.readerContainer.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#beranda">Beranda</a>
        <span class="breadcrumb-sep">/</span>
        <span>Buku Tamu</span>
      </nav>

      <div class="topic-card bt-card">
        <header class="topic-header bt-head">
          <div>
            <h1 class="topic-title"><span>Buku Tamu PST</span></h1>
            <p class="bt-lede">Selamat datang di PST BPS Kabupaten Bone. Silakan isi data berikut, petugas akan segera melayani.</p>
          </div>
          <button type="button" class="btn-outline btn-sm bt-staff-btn" id="btStaffToggle" aria-expanded="false" aria-controls="btStaff">Petugas</button>
        </header>
        <div class="bt-body">
          ${connected ? "" : `<p class="bt-notice bt-notice-warn" role="note">Buku tamu belum terhubung ke Google Sheet (lihat README), jadi isian belum bisa dikirim.</p>`}
          <p class="bt-notice" id="btNotice" role="status" aria-live="polite" hidden></p>
          <form id="btGuestForm" class="bt-form" novalidate autocomplete="off">
            ${btGuestFieldsHtml("btg")}
            <input class="sr-only" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <div class="bt-actions bt-wide">
              <span class="bt-hint"><span class="bt-req" aria-hidden="true">*</span> wajib diisi</span>
              <button type="submit" class="btn-primary" id="btGuestSubmit"${connected ? "" : " disabled"}>Kirim</button>
            </div>
          </form>
        </div>
      </div>

      <section class="topic-card bt-card bt-staff" id="btStaff" aria-label="Bagian petugas" hidden></section>
    `;
    document.title = "Buku Tamu · MACCA PST";
    bindBukuTamu();
    flushBukuTamuQueue();
  }

  function btStaffPin() {
    return btPin;
  }

  function btErrorText(err) {
    if (err && err.kind === "config") return "Buku tamu belum terhubung ke Google Sheet (lihat README).";
    if (err && err.kind === "reply") return "Balasan Google Sheet tidak dikenali. Periksa pengaturan deployment Apps Script (lihat README).";
    return "Tidak bisa terhubung. Periksa koneksi internet.";
  }

  function renderBtStaff() {
    const box = document.getElementById("btStaff");
    if (!box) return;
    if (!btStaffPin()) {
      box.innerHTML = `
        <form class="bt-pin" id="btPinForm" novalidate>
          <h2 class="bt-staff-title">Masuk petugas</h2>
          <div class="bt-pin-row">
            <label class="sr-only" for="btPin">PIN petugas</label>
            <input class="bt-input" id="btPin" type="password" inputmode="numeric" autocomplete="off" placeholder="PIN petugas" />
            <button type="submit" class="btn-primary">Masuk</button>
          </div>
          <p class="bt-err" id="btPinErr" hidden></p>
        </form>`;
      return;
    }
    box.innerHTML = `
      <div class="bt-staff-head">
        <h2 class="bt-staff-title">Tamu menunggu hari ini</h2>
        <div class="bt-staff-tools">
          <button type="button" class="btn-outline btn-sm" id="btReload">Muat ulang</button>
          <button type="button" class="btn-outline btn-sm" id="btAddOnline" aria-expanded="false" aria-controls="btOnlineForm">Tambah tamu WhatsApp/email</button>
          <button type="button" class="btn-outline btn-sm" id="btLogout">Keluar</button>
        </div>
      </div>
      <form id="btOnlineForm" class="bt-form bt-online" novalidate autocomplete="off" hidden>
        ${btGuestFieldsHtml("bto")}
        ${btServiceFieldsHtml("bto", { kanal: "WhatsApp" })}
        <div class="bt-actions bt-wide"><button type="submit" class="btn-primary">Simpan tamu</button></div>
      </form>
      <p class="bt-notice bt-notice-warn bt-pending" id="btPending" hidden>
        <span><strong data-bt-pending-n>0</strong> isian tamu belum terkirim dari perangkat ini.</span>
        <button type="button" class="btn-outline btn-sm" id="btSendNow">Kirim sekarang</button>
      </p>
      <p class="bt-notice" id="btStaffNotice" role="status" aria-live="polite" hidden></p>
      <div class="bt-list" id="btList"><p class="bt-empty">Memuat…</p></div>`;
    updateBtPending();
    loadBtList();
  }

  async function loadBtList() {
    const list = document.getElementById("btList");
    const notice = document.getElementById("btStaffNotice");
    if (!list) return;
    let res;
    try {
      res = await sendBukuTamu("daftar", { pin: btStaffPin() });
    } catch (err) {
      list.innerHTML = `<p class="bt-empty">Daftar tamu tidak bisa dimuat. ${escapeHtml(btErrorText(err))}</p>`;
      return;
    }
    if (!res || !res.ok) {
      btPin = "";
      renderBtStaff();
      const err = document.getElementById("btPinErr");
      if (err) {
        err.textContent = (res && res.error) || "PIN salah";
        err.hidden = false;
      }
      return;
    }
    if (!res.tamu.length) {
      list.innerHTML = `<p class="bt-empty">Tidak ada tamu yang menunggu.</p>`;
      return;
    }
    list.innerHTML = res.tamu
      .map((t, i) => {
        const jam = String(t.waktu || "").slice(11, 16);
        const info = [t.jk, t.pekerjaan, t.tujuan].filter(Boolean).map(escapeHtml).join(" · ");
        return `
          <details class="bt-guest" data-bt-id="${escapeHtml(t.id)}">
            <summary class="bt-guest-sum">
              <span class="bt-guest-time">${escapeHtml(jam)}</span>
              <span class="bt-guest-name">${escapeHtml(t.nama)}</span>
              <span class="bt-guest-org">${escapeHtml(t.instansi)}</span>
              <span class="sopnav-chev">${DROP_CHEVRON}</span>
            </summary>
            <div class="bt-guest-body">
              <p class="bt-guest-need"><strong>Data dicari:</strong> ${escapeHtml(t.dicari)}</p>
              <p class="bt-guest-meta">${[escapeHtml(t.hp || ""), info].filter(Boolean).join(" · ") || "Tanpa No. HP"}</p>
              <form class="bt-form bt-service" novalidate autocomplete="off">
                ${btServiceFieldsHtml(`bts${i}`, { kanal: "Datang langsung" })}
                <div class="bt-actions bt-wide"><button type="submit" class="btn-primary">Selesai dilayani</button></div>
              </form>
            </div>
          </details>`;
      })
      .join("");
    if (notice && notice.dataset.keep !== "1") notice.hidden = true;
  }

  function bindBukuTamu() {
    const form = document.getElementById("btGuestForm");
    const notice = document.getElementById("btNotice");
    const submit = document.getElementById("btGuestSubmit");
    const staffBtn = document.getElementById("btStaffToggle");
    const staff = document.getElementById("btStaff");
    let sending = false;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (sending || !bukuTamuUrl()) return;
      const raw = btFormValues(form);
      const check = BT.validateGuest(raw);
      btShowErrors(form, check.errors);
      if (!check.ok) return;
      sending = true;
      submit.disabled = true;
      submit.textContent = "Mengirim…";
      const entry = { id: BT.newId(), action: "tambah", data: null };
      entry.data = { id: entry.id, data: check.value, website: raw.website || "" };
      const thanks = `Terima kasih, <strong>${escapeHtml(check.value.nama)}</strong>. Silakan menunggu, petugas akan segera melayani.`;
      const queueIt = () => {
        btQueueWrite(BT.queueAdd(btQueue(), entry));
        scheduleBtRetry();
        btNotice(notice, "warn", `${thanks}<br />Isian tersimpan di perangkat ini, akan dikirim otomatis saat internet kembali.`, 8000);
        form.reset();
        btShowErrors(form, {});
      };
      try {
        const res = await sendBukuTamu("tambah", entry.data);
        if (res && res.ok) {
          btNotice(notice, "ok", thanks, 6000);
          form.reset();
          btShowErrors(form, {});
          flushBukuTamuQueue();
        } else if (res && res.retry) {
          queueIt();
        } else {
          btNotice(notice, "err", escapeHtml((res && res.error) || "Isian belum tersimpan. Coba lagi."));
        }
      } catch (_) {
        queueIt();
      } finally {
        sending = false;
        submit.disabled = false;
        submit.textContent = "Kirim";
        form.querySelector('[name="nama"]').focus({ preventScroll: true });
      }
    });

    staffBtn.addEventListener("click", () => {
      const open = staff.hidden;
      staff.hidden = !open;
      staffBtn.setAttribute("aria-expanded", String(open));
      if (!open) {
        btPin = "";
        staff.innerHTML = "";
      }
      if (open) {
        renderBtStaff();
        const pin = document.getElementById("btPin");
        if (pin) pin.focus();
        staff.scrollIntoView({ behavior: canAnimate(staff) ? "smooth" : "auto", block: "start" });
      }
    });

    staff.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target;
      if (f.id === "btPinForm") {
        const input = document.getElementById("btPin");
        const err = document.getElementById("btPinErr");
        const pin = input.value.trim();
        if (!pin) return;
        let res;
        try {
          res = await sendBukuTamu("daftar", { pin });
        } catch (e2) {
          err.textContent = btErrorText(e2);
          err.hidden = false;
          return;
        }
        if (!res || !res.ok) {
          err.textContent = (res && res.error) || "PIN salah";
          err.hidden = false;
          input.select();
          return;
        }
        btPin = pin;
        renderBtStaff();
        return;
      }

      const isOnline = f.id === "btOnlineForm";
      const btn = f.querySelector('button[type="submit"]');
      if (btn.disabled) return;
      const raw = btFormValues(f);
      const svc = BT.validateService(raw);
      // Tamu lewat email/online boleh tanpa No. HP.
      const hpOptional = raw.kanal === "Email" || raw.kanal === "Online";
      const guest = isOnline ? BT.validateGuest(raw, { hpOptional }) : { ok: true, errors: {}, value: {} };
      btShowErrors(f, { ...guest.errors, ...svc.errors });
      if (!svc.ok || !guest.ok) return;
      btWrite(localStorage, BT_KEYS.PETUGAS, svc.value.petugas);
      const staffNotice = document.getElementById("btStaffNotice");
      btn.disabled = true;
      let res;
      // Id dibuat sekali per isian dan dipakai ulang saat dicoba lagi, supaya tidak dobel di Sheet.
      if (isOnline && !f.dataset.btId) f.dataset.btId = BT.newId();
      try {
        res = isOnline
          ? await sendBukuTamu("tambah", { id: f.dataset.btId, pin: btStaffPin(), data: { ...guest.value, ...svc.value } })
          : await sendBukuTamu("lengkapi", { id: f.closest("[data-bt-id]").getAttribute("data-bt-id"), pin: btStaffPin(), data: svc.value });
      } catch (err) {
        btn.disabled = false;
        btNotice(staffNotice, "err", `Gagal terkirim. ${escapeHtml(btErrorText(err))} Coba lagi.`);
        return;
      }
      btn.disabled = false;
      if (!res || !res.ok) {
        btNotice(staffNotice, "err", escapeHtml((res && res.error) || "Gagal menyimpan."));
        return;
      }
      if (isOnline) {
        f.reset();
        delete f.dataset.btId;
        btShowErrors(f, {});
        f.hidden = true;
        document.getElementById("btAddOnline").setAttribute("aria-expanded", "false");
        btNotice(staffNotice, "ok", "Tamu WhatsApp/email tersimpan.", 4000);
      } else {
        btNotice(staffNotice, "ok", "Tersimpan. Tamu ditandai selesai dilayani.", 4000);
        loadBtList();
      }
    });

    staff.addEventListener("click", (e) => {
      const t = e.target.closest("button");
      if (!t) return;
      if (t.id === "btReload") loadBtList();
      if (t.id === "btSendNow") flushBukuTamuQueue().then(updateBtPending);
      if (t.id === "btLogout") {
        btPin = "";
        renderBtStaff();
      }
      if (t.id === "btAddOnline") {
        const f = document.getElementById("btOnlineForm");
        f.hidden = !f.hidden;
        t.setAttribute("aria-expanded", String(!f.hidden));
        if (!f.hidden) f.querySelector('[name="nama"]').focus();
      }
    });
  }

  // =========================================================================
  // Initialization
  // =========================================================================
  function init() {
    initTheme();
    try {
      localStorage.removeItem(OLD_GEMINI_KEY);
    } catch (_) {}
    bindEvents();
    bindPressFeedback();
    handleRouteChange();
    // Buku Tamu: kirim isian yang tertunda saat internet kembali atau saat situs dibuka
    window.addEventListener("online", flushBukuTamuQueue);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") flushBukuTamuQueue();
    });
    flushBukuTamuQueue();
    // Transisi ikon baru aktif setelah frame pertama (tidak berkedip saat muat)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => document.documentElement.classList.add("motion-ready"))
    );
  }

  init();
})();
