// 沒網路也能開：先用網路最新版，連不上就用存好的
const C = 'vr-log-1', F = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) return; const font = /fonts\.g/.test(e.request.url); e.respondWith(caches.open(C).then(async c => { const hit = await c.match(e.request); if (font && hit) return hit; const get = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }); if (!hit) return get; return Promise.race([get, new Promise(k => setTimeout(() => k(hit), 2500))]).catch(() => hit); })); });
