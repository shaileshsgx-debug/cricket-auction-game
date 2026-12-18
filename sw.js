const CACHE='ipl-auction-arena-v3';
const FILES=['./','./index.html','./manifest.json','./players-2025.json','./assets/icons/icon-192.png','./assets/icons/icon-512.png','./assets/auction-player-logo-source.png','./assets/ipl-league-logo.png',...['csk','mi','rcb','kkr','srh','rr','pbks','dc','gt','lsg'].map(x=>'./assets/team-logos/'+x+'.png')];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,copy));}return r;}).catch(()=>caches.match('./index.html'))));});
