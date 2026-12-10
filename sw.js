const V="thao-do-dac-v6",F=["./","index.html","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png","https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!="GET")return;
 e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(q,c))}return n}).catch(()=>q.mode=="navigate"?caches.match("index.html"):Response.error())))});
