/* Service worker — OSS ΩLDJAVA-astro
 *
 * Strategi: "cache saja bila sudah ada".
 *  - Setelah dibuka sekali, aplikasi berjalan offline.
 *  - Berkas yang sudah tersimpan tidak diperiksa ulang ke server saat aplikasi dibuka.
 *
 * SAAT HTML DIPERBARUI (termasuk oleh update_eop.py): naikkan APP_VERSION.
 * Jika nama berkas HTML berubah, ubah juga APP_FILE di sini dan di index.html.
 */
const APP_FILE = 'OSS_OLDJAVA_R2026_11.html';
const APP_VERSION = '3';   // naikkan setiap kali HTML diperbarui
const PREFIX = 'oss-oldjava-';       // hanya cache berawalan ini yang dikelola/dihapus oleh SW ini
const CACHE = PREFIX + 'v2';
const CORE = [
  APP_FILE,
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'maskable-512.png',
  'apple-touch-icon.png',
  'favicon.svg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        var p = c.add(new Request(u, { cache: 'reload' }));
        return u === APP_FILE ? p : p.catch(function () {});   // HTML gagal diunduh: batalkan, dicoba lagi nanti
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf(PREFIX) === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function refresh(cache, req) {
  return fetch(req, { cache: 'no-cache' }).then(function (res) {
    if (res && res.status === 200) { return cache.put(req, res.clone()).then(function () { return res; }); }
    return res;
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  var key = req;
  if (req.mode === 'navigate' && /(\/|\/index\.html)$/.test(url.pathname)) {
    key = new Request(APP_FILE);            // "./" dan index.html langsung menyajikan aplikasi
  }

  e.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(key).then(function (hit) {
        return hit || refresh(cache, key);
      });
    }).catch(function () { return fetch(req); })
  );
});
