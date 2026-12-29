/* ============================================
   RUMAH DIGITAL BKHIT SULTRA
   Script Utama
   ============================================ */

// ============ DATA APLIKASI ============
const apps = [
  {
    name: "SPIP Eviden",
    url: "https://bkhit-sultra.github.io/SPIP-Eviden/",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg>',
    desc: "Sistem Pengendalian Intern",
    color: "navy"
  },
  {
    name: "Laika",
    url: "https://bkhit-sultra.github.io/laika/",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    desc: "Layanan Informasi Karantina",
    color: "steel"
  },
  {
    name: "SLA BBKHIT",
    url: "https://bkhit-sultra.github.io/Verifikasi.SLA/",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    desc: "Standar Layanan & Kinerja",
    color: "bronze"
  },
  {
    name: "Laporan Bulanan",
    url: "https://script.google.com/macros/s/AKfycbzT2RsVMDZIR4mAQNSOB1al_jRhhNTTCizg0L-HEDLOoqbarNVcs--UnQ8gS-Px-Sl_/exec",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h6"/></svg>',
    desc: "Karantina Tumbuhan",
    color: "orange"
  },
  {
    name: "Dokumen ISO",
    url: "https://script.google.com/macros/s/AKfycbwll5XbIcYqgt9j89RT2vSQfGRZveWGECgiL-yO0REkbXh88-OerNsIVbZgXGbSu-x3AA/exec",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 9h18"/></svg>',
    desc: "Manajemen Dokumen ISO",
    color: "navy"
  },
  {
    name: "Pemantauan OPTK",
    url: "https://script.google.com/macros/s/AKfycbww4mBFCnnOHIePhA9MbHbvsKAYfqX0-qBJfqrL0f_R6s5UPhspFJAv35hORcVZgC2h/exec",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A8 8 0 0 1 8 4c5 0 8 3 8 8a8 8 0 0 1-5 7Z"/><path d="M7 21h14M12 14l6-6"/></svg>',
    desc: "Organisme Pengganggu Tumbuhan",
    color: "sage"
  },
  {
    name: "Edu Learn",
    url: "https://nurul-itbm.github.io/E-Learning/index.html",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c4 3 8 3 12 0v-5M22 10v6"/></svg>',
    desc: "Pembelajaran Daring",
    color: "bronze"
  },
  {
    name: "Iuran Air",
    url: "https://btn-bris.github.io/iuran-air/",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z"/></svg>',
    desc: "Pembayaran Iuran Air",
    color: "steel"
  },
  {
    name: "Riset Penelitian PDP",
    url: "https://script.google.com/macros/s/AKfycbwudiwV1JpEwTlO75QWon_Uor9IdpGtsmpvu3AC_QnXTpWjThWR3yDLhAb55dvWt7_8/exec",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 4M6 5l4 4M14 3l-3 3M9 8l7 7M5 12l7 7M3 21h18M14 15l4-4 3 3-4 4"/></svg>',
    desc: "Riset & Penelitian PDP",
    color: "orange"
  },
  {
    name: "Verifikasi Data",
    url: "https://script.google.com/macros/s/AKfycbxf0ENFTNamQ-KCADMW_mBF5FxQI54Vvd_AHY_BiPq-jy702TtbzHeXp_8yUALPj-twew/exec",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>',
    desc: "Verifikasi & Perbaikan Data",
    color: "sage"
  }
];

// ============ ELEMEN DOM ============
const grid = document.getElementById('appGrid');
const searchInput = document.getElementById('searchInput');
const clockEl = document.getElementById('clock');
const yearEl = document.getElementById('year');
const onlineCountEl = document.getElementById('onlineCount');

// ============ RENDER KARTU ============
function renderCards(list) {
  grid.innerHTML = '';

  if (list.length === 0) {
    grid.innerHTML = '<p class="empty">Modul tidak ditemukan. Coba kata kunci lain.</p>';
    return;
  }

  list.forEach((app, i) => {
    const card = document.createElement('a');
    card.className = 'clay-card';
    card.href = app.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.setAttribute('aria-label', `Buka ${app.name}`);

    card.innerHTML = `
      <span class="card-art" aria-hidden="true">
        <span></span><span></span><span></span>
      </span>
      <span class="clay-icon ${app.color}" aria-hidden="true">${app.icon}</span>
      <span class="card-text">
        <h3>${app.name}</h3>
        <p>${app.desc}</p>
      </span>
    `;

    grid.appendChild(card);
  });
}

// ============ SEARCH ============
searchInput.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();

  const filtered = apps.filter(a =>
    a.name.toLowerCase().includes(q) ||
    a.desc.toLowerCase().includes(q)
  );

  renderCards(filtered);
});

// ============ JAM DIGITAL ============
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${h}:${m}:${s}`;
}

setInterval(updateClock, 1000);
updateClock();

// ============ INIT ============
function init() {
  yearEl.textContent = new Date().getFullYear();
  onlineCountEl.textContent = `${apps.length} modul`;
  renderCards(apps);
}

// Jalankan saat DOM siap
document.addEventListener('DOMContentLoaded', init);
