const CACHE='anwar-islam-v5';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg',
'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js',
'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.hostname.includes('firestore.googleapis.com')||url.hostname.includes('identitytoolkit')||url.hostname.includes('securetoken'))return;
 if(e.request.mode==='navigate'){
   e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp));return r}).catch(()=>caches.match('./index.html',{ignoreSearch:true}).then(r=>r||caches.match('./',{ignoreSearch:true}))));
   return;
 }
 e.respondWith(caches.match(e.request).then(hit=>{
   const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
   return hit||net;
 }));
});
