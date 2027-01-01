const CACHE='fubolx-v1';
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'];
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png',...CDN];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fubolx-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,own=r.url.startsWith(self.registration.scope);
  if(r.method!=='GET'||(!own&&!CDN.includes(r.url)))return;
  const net=()=>fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;});
  const hit=()=>caches.match(r,{ignoreSearch:own});
  // oyun dosyaları: önce internet (güncellemeler gelsin), kütüphaneler: önce önbellek
  e.respondWith(own?net().catch(hit):hit().then(c=>c||net()));
});
