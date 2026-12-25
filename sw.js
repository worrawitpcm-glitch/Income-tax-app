self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // ส่งผ่านคำขอไปยังเครือข่ายตามปกติ
  event.respondWith(fetch(event.request));
});