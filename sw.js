const V='sf-4',FILES=['./','word.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^sf-\d+$/.test(n)&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method==='POST'&&u.pathname.endsWith('/share'))return e.respondWith((async()=>{const c=await caches.open('sf-shared');let i=0;for(const f of(await e.request.formData()).getAll('pdfs'))await c.put('shared-'+Date.now()+'-'+i++,new Response(f,{headers:{'x-name':encodeURIComponent(f.name||'document.pdf')}}));return Response.redirect('./?shared=1',303)})());
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 // newest version when online, saved copy when offline
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!u.search){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
