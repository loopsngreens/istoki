const name='istoki-9f5d222d1e9e',files=["18556850b6b9.js","70a3eb318150.css","app.webmanifest","fonts.txt","garden.webp","icon-180.png","icon-192.png","icon-512.png","index.html","lora-cyrillic-500.woff2","lora-latin-500.woff2","manrope-cyrillic-500.woff2","manrope-cyrillic-700.woff2","manrope-latin-500.woff2","manrope-latin-700.woff2","matter.webp","panorama.webp","pond.webp","stream.wav","wide.webp"]
self.oninstall=e=>e.waitUntil(caches.open(name).then(async c=>{
  await c.addAll(files.map(x=>new Request(x,{cache:'reload'})))
}))
self.onactivate=e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('istoki-')&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 const path=u.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
 if(files.includes(path))e.respondWith(caches.open(name).then(c=>c.match(path)).then(r=>r||fetch(e.request)))
}