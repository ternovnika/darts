const key='darts-v5'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./app.webmanifest','./icon.png','./small.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(Promise.all([caches.delete('darts-v4'),self.clients.claim()]))
self.onfetch=e=>{
if(e.request.mode==='navigate'){
 e.respondWith(fetch(e.request).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.open(key).then(c=>c.match('./'))))
}else e.respondWith(caches.open(key).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))
}
