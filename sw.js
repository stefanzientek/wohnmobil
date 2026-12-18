self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('wm-v4').then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
