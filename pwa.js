// Registrasi Service Worker, tombol pasang, dan penanda offline
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .catch(err => console.warn('Service worker gagal didaftarkan:', err));
  });
}

const tombolPasang = document.getElementById('installBtn');
let promptPasang = null;

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  promptPasang = e;
  tombolPasang.hidden = false;
});

tombolPasang.addEventListener('click', async () => {
  if (!promptPasang) return;
  promptPasang.prompt();
  await promptPasang.userChoice;
  promptPasang = null;
  tombolPasang.hidden = true;
});

window.addEventListener('appinstalled', () => { tombolPasang.hidden = true; });

const infoOffline = document.getElementById('offlineInfo');
const cekKoneksi = () => { infoOffline.hidden = navigator.onLine; };
window.addEventListener('online', cekKoneksi);
window.addEventListener('offline', cekKoneksi);
cekKoneksi();
