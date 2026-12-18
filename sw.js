const CACHE='ipl-auction-arena-v6';
const FILES=['./','./index.html','./manifest.json','./players-2025.json','./icon-192.png','./icon-512.png','./ipl-league-logo.png',...['csk','mi','rcb','kkr','srh','rr','pbks','dc','gt','lsg'].map(x=>'./logo-'+x+'.png')];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>null)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const isPage=e.request.mode==='navigate'||e.request.url.endsWith('/index.html');
  if(isPage){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(c=>c||caches.match('./index.html'))));return}
  e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{if(r.ok){const c2=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c2))}return r})));
});
