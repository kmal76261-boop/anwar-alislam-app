const CACHE='anwar-islam-v6';
const INDEX=new URL('./index.html',self.registration.scope).href;
const CORE=[INDEX,new URL('./',self.registration.scope).href,
'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js',
'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(r.ok||r.type==='opaque')return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.hostname.includes('firestore.googleapis.com')||url.hostname.includes('identitytoolkit')||url.hostname.includes('securetoken'))return;
 if(e.request.mode==='navigate'){
   e.respondWith(caches.open(CACHE).then(async c=>{
     const hit=await c.match(INDEX,{ignoreSearch:true})||await c.match(e.request,{ignoreSearch:true});
     const net=fetch(e.request).then(r=>{if(r.ok)c.put(INDEX,r.clone());return r}).catch(()=>null);
     return hit||net.then(r=>r||new Response('افتح البرنامج مرة بالنت الأول',{headers:{'Content-Type':'text/html; charset=utf-8'}}));
   }));
   return;
 }
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r})));
});
