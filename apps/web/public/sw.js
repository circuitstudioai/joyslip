const CACHE='joyslip-shell-v3';
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  const response=await fetch('/');
  await cache.put('/',response.clone());
  const html=await response.text();
  const paths=[...html.matchAll(/(?:src|href)="([^"\s]+)"/g)].map(m=>m[1]).filter(path=>path.startsWith('/_next/static/'));
  await cache.addAll([...new Set(['/icon.svg','/manifest.webmanifest','/brand/hero-sunday-card-table.png',...paths])]);
 })());self.skipWaiting();
});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('joyslip-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 // Sign-in links and all query-bearing navigations bypass the offline cache.
 if(event.request.method!=='GET'||url.origin!==self.location.origin||url.search)return;
 const shell=event.request.mode==='navigate';
 const asset=url.pathname.startsWith('/_next/static/')||url.pathname.startsWith('/brand/')||url.pathname==='/icon.svg'||url.pathname==='/manifest.webmanifest';
 // Public shell/assets only. Never cache APIs, auth responses or cross-origin Convex data.
 if(!shell&&!asset)return;
 event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}return response;}).catch(async()=>await caches.match(event.request)||(shell?await caches.match('/'):Response.error())));
});
