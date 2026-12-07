/* ==========================================================================
   Undangan Pernikahan Digital — Sahrul & Deti
   Interaksi: nama tamu, musik, countdown, animasi scroll,
   RSVP, amplop digital, kelopak bunga jatuh.
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   KONFIGURASI — silakan edit bagian ini
   -------------------------------------------------------------------------- */
const CONFIG = {
  // Nomor rekening & e-wallet (SAAT INI MASIH CONTOH — ganti dengan yang asli!)
  bankAccounts: [
    { brand: "Bank BRI", type: "Transfer Bank", number: "444601017716505", holder: "Sahrul Gunawan" },
    { brand: "SeaBank", type: "Transfer Bank", number: "901274754095", holder: "Deti Srifatimah" },
  ],
  ewallets: [
    { brand: "GoPay", type: "E-Wallet", number: "082117092499", holder: "Sahrul Gunawan" },
    { brand: "GoPay", type: "E-Wallet", number: "082116897358", holder: "Deti Srifatimah" },
  ],
  // QRIS — poster QR statis untuk memudahkan tamu memberi tanda kasih
  qris: [
    {
      holder: "Sahrul Gunawan",
      image: "img/Qris Sahrul.png",
      note: "Pindai QR ini dengan aplikasi e-wallet atau m-banking Anda, lalu tentukan nominal tanda kasih.",
    },
    {
      holder: "Deti Srifatimah",
      image: "img/Qris Deti.png",
      note: "Pindai QR ini dengan aplikasi e-wallet atau m-banking Anda, lalu tentukan nominal tanda kasih.",
    },
  ],
  // Alamat pengiriman kado fisik
  giftAddress: {
    receiver: "Deti Srifatimah",
    phone: "082117092499",
    address: "Kp. Cijambu, Desa Cikawung, Kec. Pancatengah, Kab. Tasikmalaya, Jawa Barat, RT 20/RW 05, 46194",
  },
  // OPSIONAL: URL Web App Google Apps Script untuk mencatat RSVP ke Google Sheets.
  // Biarkan kosong ("") untuk menyimpan ucapan hanya di perangkat tamu (localStorage).
  // Panduan lengkap ada di README.md.
  rsvpWebAppUrl: "",

  // Lagu latar lokal (folder music/)
  musicSrc: "music/Musik.mp3",

  // Tanggal & waktu akad (WIB) — dipakai countdown & kalender
  weddingDateISO: "2026-12-24T08:00:00+07:00",
};

/* --------------------------------------------------------------------------
   Utilitas
   -------------------------------------------------------------------------- */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const pad = (n) => String(n).padStart(2, "0");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback untuk browser lama / konteks non-HTTPS
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove();
    return ok;
  }
}

/* --------------------------------------------------------------------------
   1. Nama tamu undangan (dinamis dari URL)
   Mendukung: https://site.com/?to=Joko  atau  https://site.com/Joko
   -------------------------------------------------------------------------- */
function getGuestName() {
  const params = new URLSearchParams(window.location.search);
  let name = params.get("to") || params.get("nama") || params.get("tamu") || "";

  if (!name) {
    // Ambil segmen pertama path, mis. /Joko -> "Joko" (diaktifkan lewat vercel.json)
    const seg = decodeURIComponent(window.location.pathname.replace(/\/+$/, "").split("/").pop() || "");
    const looksLikeName = /^[A-Za-z0-9 ._%-]{1,60}$/.test(seg) && !/\.(html?|css|js|svg|png|jpe?g|webp|ico|json|txt|xml)$/i.test(seg);
    if (seg && looksLikeName) name = seg;
  }

  if (!name) return "";
  return name
    .replace(/[+_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);
}

function initGuestName() {
  const name = getGuestName();
  const el = $("#guest-name");
  if (el) el.textContent = name || "Tamu Undangan";
  const input = $("#f-nama");
  if (input && name) input.value = name;
}

/* --------------------------------------------------------------------------
   2. Sampul: buka undangan
   -------------------------------------------------------------------------- */
function initCover() {
  const cover = $("#cover");
  const btn = $("#btn-open");
  if (!cover || !btn) return;

  btn.addEventListener("click", () => {
    document.body.classList.add("opened");
    cover.classList.add("leaving");
    window.setTimeout(() => cover.classList.add("gone"), 1100);
    playMusic();      // mulai lagu setelah gestur pengguna (dibolehkan browser)
    $("#beranda")?.scrollIntoView({ behavior: "auto" });
  });
}

/* --------------------------------------------------------------------------
   3. Musik latar (HTML5 Audio lokal + autoplay saat dibuka)
   -------------------------------------------------------------------------- */
let audio = null;
let userPaused = false;

function updateMusicUI(isPlaying) {
  const btn = $("#btn-music");
  btn?.classList.toggle("playing", isPlaying);
  btn?.setAttribute("aria-label", isPlaying ? "Jeda musik latar" : "Putar musik latar");
}

async function playMusic() {
  if (!audio || userPaused) return false;
  if (!audio.paused) return true;
  try {
    await audio.play();
    return true;
  } catch {
    return false;
  }
}

function initMusic() {
  audio = $("#bg-music");
  if (!audio) return;

  if (CONFIG.musicSrc && audio.getAttribute("src") !== CONFIG.musicSrc) {
    audio.src = CONFIG.musicSrc;
  }
  audio.volume = 0.8;
  audio.loop = true;

  audio.addEventListener("play", () => updateMusicUI(true));
  audio.addEventListener("pause", () => updateMusicUI(false));
  audio.addEventListener("ended", () => {
    audio.currentTime = 0;
    playMusic();
  });

  const unlockEvents = ["pointerdown", "touchstart", "click", "keydown"];
  const cleanupUnlock = () => {
    unlockEvents.forEach((evt) => document.removeEventListener(evt, onFirstInteract));
  };
  const onFirstInteract = async (e) => {
    if (e.target?.closest?.("#btn-music")) return;
    const ok = await playMusic();
    if (ok || userPaused) cleanupUnlock();
  };

  const btn = $("#btn-music");
  btn?.addEventListener("click", async () => {
    cleanupUnlock();
    if (!audio.paused) {
      userPaused = true;
      audio.pause();
    } else {
      userPaused = false;
      const ok = await playMusic();
      if (!ok) toast("Ketuk layar untuk memutar musik.");
    }
  });

  // Musik sengaja tidak dimuat di awal (file MP3 besar). Ia baru diunduh dan diputar
  // setelah interaksi pertama pengguna — hemat kuota, dan tombol "Buka Undangan"
  // sudah memicu playMusic() secara langsung.
  unlockEvents.forEach((evt) =>
    document.addEventListener(evt, onFirstInteract, { passive: true })
  );
}

/* --------------------------------------------------------------------------
   4. Countdown menuju hari H
   -------------------------------------------------------------------------- */
function initCountdown() {
  const target = new Date(CONFIG.weddingDateISO).getTime();
  const els = {
    d: $("#cd-days"), h: $("#cd-hours"), m: $("#cd-mins"), s: $("#cd-secs"),
  };
  const doneMsg = $("#countdown-done");

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      Object.values(els).forEach((el) => el && (el.textContent = "00"));
      if (doneMsg) doneMsg.hidden = false;
      return;
    }
    const sec = Math.floor(diff / 1000);
    els.d && (els.d.textContent = pad(Math.floor(sec / 86400)));
    els.h && (els.h.textContent = pad(Math.floor((sec % 86400) / 3600)));
    els.m && (els.m.textContent = pad(Math.floor((sec % 3600) / 60)));
    els.s && (els.s.textContent = pad(sec % 60));
    setTimeout(tick, 1000);
  }
  tick();
}

/* --------------------------------------------------------------------------
   5. Animasi muncul saat scroll (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initReveal() {
  const items = $$("[data-reveal]");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("revealed"));
    return;
  }
  items.forEach((el) => {
    const d = parseInt(el.dataset.delay || "0", 10);
    if (d) el.style.setProperty("--d", d + "ms");
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* --------------------------------------------------------------------------
   6. Dock navigasi: tandai menu aktif sesuai section terlihat
   -------------------------------------------------------------------------- */
function initDock() {
  const links = $$(".dock-link");
  const sections = links
    .map((a) => $(a.getAttribute("href")))
    .filter(Boolean);
  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id)
        );
      });
    },
    { rootMargin: "-42% 0px -52% 0px" }
  );
  sections.forEach((s) => io.observe(s));
}

/* --------------------------------------------------------------------------
   7. Amplop digital: render kartu dari CONFIG + tombol salin
   -------------------------------------------------------------------------- */
function giftCardHTML({ brand, type, number, holder }, icon) {
  return `
    <article class="gift-card card">
      <div class="gift-head">
        <span class="gift-brand"><span class="g-dot"></span>${escapeHTML(brand)}</span>
        <span class="gift-type">${escapeHTML(type)}</span>
      </div>
      <p class="gift-number">${escapeHTML(number)}</p>
      <p class="gift-holder">a.n. ${escapeHTML(holder)}</p>
      <button class="gift-copy" type="button" data-copy="${escapeHTML(number)}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>
        <span>Salin Nomor</span>
      </button>
    </article>`;
}

function qrisFilename(holder) {
  const slug = String(holder || "QRIS").trim().replace(/\s+/g, "-").replace(/[^A-Za-z0-9_-]/g, "");
  return `QRIS-${slug || "Undangan"}.png`;
}

function triggerBlobDownload(blob, filename) {
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = filename;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
}

async function downloadQris(imageSrc, filename, imgEl) {
  if (!imageSrc) return;
  try {
    const res = await fetch(encodeURI(imageSrc));
    if (!res.ok) throw new Error("HTTP " + res.status);
    const blob = await res.blob();
    triggerBlobDownload(blob, filename);
    toast("QRIS berhasil diunduh ✓");
    return;
  } catch { /* lanjut ke fallback canvas */ }

  if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = imgEl.naturalWidth;
      canvas.height = imgEl.naturalHeight;
      canvas.getContext("2d")?.drawImage(imgEl, 0, 0);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (blob) {
        triggerBlobDownload(blob, filename);
        toast("QRIS berhasil diunduh ✓");
        return;
      }
    } catch { /* diblokir taint canvas pada file:// */ }
  }

  toast("Buka lewat server (http/https) agar unduhan otomatis berfungsi.");
}

function qrisCardHTML({ holder, image, note }, idx = 0) {
  const panelId = `qris-panel-${idx}`;
  return `
    <article class="gift-card card gift-card--qris">
      <div class="gift-head">
        <span class="gift-brand"><span class="g-dot"></span>QRIS</span>
        <span class="gift-type">Standar Nasional</span>
      </div>
      <div class="qris-body">
        <div class="qris-info">
          <p class="gift-holder qris-holder">a.n. ${escapeHTML(holder)}</p>
          <span class="qris-rule" aria-hidden="true"></span>
          <p class="qris-note">${escapeHTML(note)}</p>
          <button class="gift-copy qris-toggle" type="button" data-qris-toggle
            aria-expanded="false" aria-controls="${panelId}">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
              <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
              <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
              <path d="M13.5 13.5h3v3h-3zM18.5 13.5h2v4h-2zM13.5 18.5h4v2h-4zM19.5 19.5h1v1h-1z" />
            </svg>
            <span>Tampilkan QRIS</span>
          </button>
        </div>
        <div class="qris-panel" id="${panelId}" hidden>
          <button class="qris-frame" type="button" data-qris-open="${idx}"
            aria-label="Perbesar QRIS atas nama ${escapeHTML(holder)}">
            <img class="qris-img" src="${escapeHTML(image)}"
              alt="QRIS atas nama ${escapeHTML(holder)} untuk memberi tanda kasih"
              width="983" height="1600" loading="lazy" decoding="async">
            <span class="qris-frame-cta">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"/></svg>
              Perbesar QR
            </span>
          </button>
          <button class="gift-copy qris-download" type="button" data-qris-download="${idx}">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v11m0 0-4-4m4 4 4-4" />
              <path d="M4 17v1.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V17" />
            </svg>
            <span>Download QRIS</span>
          </button>
        </div>
      </div>
    </article>`;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

function initGift() {
  const wrap = $("#gift-cards");
  const addrWrap = $("#gift-address");
  const qrisWrap = $("#gift-qris");
  if (wrap) {
    wrap.innerHTML = [...CONFIG.bankAccounts, ...CONFIG.ewallets]
      .map((acc) => giftCardHTML(acc))
      .join("");
  }
  const qrisList = (Array.isArray(CONFIG.qris) ? CONFIG.qris : (CONFIG.qris ? [CONFIG.qris] : []))
    .filter((q) => q && q.image);
  if (qrisWrap) {
    qrisWrap.innerHTML = qrisList.map((q, idx) => qrisCardHTML(q, idx)).join("");
    $$(".gift-card--qris", qrisWrap).forEach((card) => {
      const toggleBtn = $("[data-qris-toggle]", card);
      const panel = $(".qris-panel", card);
      if (toggleBtn && panel) {
        toggleBtn.addEventListener("click", () => {
          const willShow = panel.hidden;
          panel.hidden = !willShow;
          card.classList.toggle("is-revealed", willShow);
          toggleBtn.setAttribute("aria-expanded", String(willShow));
          const label = $("span", toggleBtn);
          if (label) label.textContent = willShow ? "Sembunyikan QRIS" : "Tampilkan QRIS";
        });
      }
    });
  }
  if (addrWrap) {
    const a = CONFIG.giftAddress;
    addrWrap.innerHTML = `
      <article class="gift-card card gift-card--address">
        <div class="gift-head">
          <span class="gift-brand"><span class="g-dot"></span>Kirim Kado</span>
          <span class="gift-type">Alamat Fisik</span>
        </div>
        <p class="gift-number">${escapeHTML(a.address)}</p>
        <p class="gift-holder">Penerima: ${escapeHTML(a.receiver)} &middot; ${escapeHTML(a.phone)}</p>
        <button class="gift-copy" type="button" data-copy="${escapeHTML(a.address)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>
          <span>Salin Alamat</span>
        </button>
      </article>`;
  }

  document.addEventListener("click", async (e) => {
    const dl = e.target.closest("[data-qris-download]");
    if (dl) {
      const idx = parseInt(dl.dataset.qrisDownload || "0", 10);
      const qris = qrisList[idx] || qrisList[0];
      const imgEl = dl.closest(".qris-panel")?.querySelector(".qris-img");
      if (qris) await downloadQris(qris.image, qrisFilename(qris.holder), imgEl);
      return;
    }
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const ok = await copyText(btn.dataset.copy);
    toast(ok ? "Berhasil disalin ✓" : "Gagal menyalin, silakan salin manual.");
  });

  initQrisZoom(qrisList);
}

/* --------------------------------------------------------------------------
   8. Zoom QRIS: overlay QRIS diperbesar
   -------------------------------------------------------------------------- */
function initQrisZoom(qrisInput) {
  const box = $("#qris-zoom");
  const list = (Array.isArray(qrisInput) ? qrisInput : (qrisInput ? [qrisInput] : []))
    .filter((q) => q && q.image);
  if (!box || list.length === 0) return;

  const img = $("#qris-zoom-img");
  const cap = $("#qris-zoom-cap");
  const dlBtn = $("#qris-zoom-dl");
  const closeBtn = $("#qris-zoom-close");

  let trigger = null;
  let activeQris = list[0];

  function open(from) {
    const idx = parseInt(from?.dataset?.qrisOpen || "0", 10);
    activeQris = list[idx] || list[0];
    if (img) {
      img.src = activeQris.image;
      img.alt = "QRIS atas nama " + activeQris.holder + " — pindai dengan kamera atau aplikasi pembayaran";
    }
    if (cap) cap.textContent = "QRIS \u00b7 a.n. " + activeQris.holder;

    trigger = from || null;
    box.classList.add("is-open");
    box.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  if (dlBtn) {
    dlBtn.addEventListener("click", () => {
      if (activeQris) downloadQris(activeQris.image, qrisFilename(activeQris.holder), img);
    });
  }

  function close() {
    if (!box.classList.contains("is-open")) return;
    box.classList.remove("is-open");
    box.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (trigger && document.contains(trigger)) trigger.focus({ preventScroll: true });
    trigger = null;
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qris-open]");
    if (btn) open(btn);
  });
  if (closeBtn) closeBtn.addEventListener("click", close);
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("is-open")) return;
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "Tab" && closeBtn) {
      if (dlBtn && document.activeElement === closeBtn && !e.shiftKey) {
        e.preventDefault(); dlBtn.focus({ preventScroll: true });
      } else if (dlBtn && document.activeElement === dlBtn && e.shiftKey) {
        e.preventDefault(); closeBtn.focus({ preventScroll: true });
      } else if (document.activeElement !== closeBtn && document.activeElement !== dlBtn) {
        e.preventDefault(); closeBtn.focus({ preventScroll: true });
      }
    }
  });
}

/* --------------------------------------------------------------------------
   9. RSVP & Ucapan (localStorage + opsional Google Apps Script)
   -------------------------------------------------------------------------- */
const STORE_KEY = "sd-ucapan-v1";
const SEED_MESSAGES = [
  { name: "Keluarga Besar Mempelai Wanita", attend: "Hadir", guests: "2", message: "Selamat menempuh hidup baru, Sahrul & Deti! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.", ts: Date.now() - 3 * 86400000 },
  { name: "Sahabat Kecil Sahrul", attend: "Hadir", guests: "1", message: "Akhirnya ya, Bro! Barakallahu lakuma wa baraka alaikuma. Sampai jumpa di hari bahagia!", ts: Date.now() - 2 * 86400000 },
  { name: "Alumni SMA Negeri", attend: "Masih Ragu", guests: "1", message: "Semoga lancar acaranya! Kami usahakan datang, doa terbaik untuk kalian berdua.", ts: Date.now() - 86400000 },
];

function loadMessages() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveMessages(list) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch { /* abaikan */ }
}

function badgeClass(attend) {
  if (attend === "Hadir") return "b-hadir";
  if (attend === "Berhalangan") return "b-berhalangan";
  return "b-ragu";
}

function formatDate(ts) {
  try {
    return new Date(ts).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  } catch { return ""; }
}

function renderMessages() {
  const list = $("#ucapan-list");
  const count = $("#ucapan-count");
  if (!list) return;

  const all = [...loadMessages(), ...SEED_MESSAGES].sort((a, b) => b.ts - a.ts);
  list.innerHTML = "";
  all.forEach((m) => {
    const item = document.createElement("div");
    item.className = "u-item";

    const avatar = document.createElement("span");
    avatar.className = "u-avatar";
    avatar.textContent = (m.name || "?").trim().charAt(0).toUpperCase();

    const body = document.createElement("div");
    body.className = "u-body";

    const head = document.createElement("div");
    head.className = "u-head";
    const name = document.createElement("span");
    name.className = "u-name";
    name.textContent = m.name || "Anonim";
    const badge = document.createElement("span");
    badge.className = "u-badge " + badgeClass(m.attend);
    badge.textContent = m.attend;
    head.append(name, badge);

    const time = document.createElement("div");
    time.className = "u-time";
    time.textContent = formatDate(m.ts) + (m.guests && m.guests !== "0" ? ` · ${m.guests} tamu` : "");

    const msg = document.createElement("p");
    msg.className = "u-msg";
    msg.textContent = m.message || "";

    body.append(head, time, msg);
    item.append(avatar, body);
    list.append(item);
  });

  if (count) count.textContent = `(${all.length})`;
}

function initRSVP() {
  renderMessages();
  const form = $("#rsvp-form");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nama = form.nama.value.trim();
    const pesan = form.pesan.value.trim();
    if (!nama) { toast("Mohon isi nama Anda terlebih dahulu."); form.nama.focus(); return; }
    if (!pesan) { toast("Tuliskan ucapan & doa terbaik Anda ya."); form.pesan.focus(); return; }

    const data = {
      name: nama.slice(0, 60),
      attend: form.hadir.value,
      guests: form.jumlah.value,
      message: pesan.slice(0, 500),
      ts: Date.now(),
    };

    const list = loadMessages();
    list.push(data);
    saveMessages(list);
    renderMessages();

    form.reset();
    const guest = getGuestName();
    if (guest) form.nama.value = guest;
    toast("Terima kasih atas doa & konfirmasinya 🤍");

    // Opsional: kirim ke Google Sheets via Apps Script
    if (CONFIG.rsvpWebAppUrl) {
      try {
        await fetch(CONFIG.rsvpWebAppUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(data),
        });
      } catch { /* offline: tetap tersimpan lokal */ }
    }
  });
}

/* --------------------------------------------------------------------------
   10. Kelopak bunga jatuh (canvas, halus & hemat baterai)
   -------------------------------------------------------------------------- */
function initPetals() {
  if (prefersReducedMotion) return;
  const canvas = $("#petals");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const COLORS = [
    "rgba(192, 131, 135, 0.50)",
    "rgba(226, 189, 188, 0.55)",
    "rgba(233, 211, 163, 0.55)",
    "rgba(255, 250, 246, 0.40)",
  ];

  let W, H, petals = [], raf = null, running = true;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    const n = Math.min(26, Math.max(12, Math.floor(W / 55)));
    petals = Array.from({ length: n }, () => spawn(true));
  }

  function spawn(anywhere) {
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : -20,
      size: 5 + Math.random() * 7,
      speedY: 0.35 + Math.random() * 0.75,
      sway: 0.6 + Math.random() * 1.4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      phase: Math.random() * Math.PI * 2,
    };
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.55, p.size * 0.75, p.size * 0.6, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.6, -p.size * 0.9, -p.size * 0.55, 0, -p.size);
    ctx.fill();
    ctx.restore();
  }

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    petals.forEach((p, i) => {
      p.phase += 0.012;
      p.y += p.speedY;
      p.x += Math.sin(p.phase) * p.sway * 0.4;
      p.angle += p.spin;
      if (p.y > H + 24) petals[i] = spawn(false);
      drawPetal(p);
    });
    raf = requestAnimationFrame(frame);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      running = false;
      if (raf) cancelAnimationFrame(raf);
    } else if (!prefersReducedMotion) {
      running = true;
      raf = requestAnimationFrame(frame);
    }
  });

  window.addEventListener("resize", resize);
  resize();
  raf = requestAnimationFrame(frame);
}

/* --------------------------------------------------------------------------
   Inisialisasi
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initGuestName();
  initCover();
  initMusic();
  initCountdown();
  initReveal();
  initDock();
  initGift();
  initRSVP();
  initPetals();
});
