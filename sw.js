const name='istoki-bde287bd7248',files=["app.webmanifest","bank-0.webp","bank-1.webp","bank-2.webp","bank-3.webp","bank-4.webp","bank-5.webp","bank-6.webp","bank-7.webp","bank-8.webp","bank-9.webp","banks.png","c32ab9ea9aa9.css","f917205e80da.js","fonts.txt","garden.webp","icon-180.png","icon-192.png","icon-512.png","index.html","lora-cyrillic-500.woff2","lora-latin-500.woff2","manrope-cyrillic-500.woff2","manrope-cyrillic-700.woff2","manrope-latin-500.woff2","manrope-latin-700.woff2","matter.webp","panorama.webp","pond.webp","pool.webp","stream.wav","view-0.webp","view-1.webp","view-2.webp","view-3.webp","view-4.webp","view-5.webp","view-6.webp","view-7.webp","view-8.webp","view-9.webp","wide.webp"]
self.oninstall=e=>e.waitUntil(caches.open(name).then(async c=>{
  await c.addAll(files.filter(x=>!x.startsWith("view-")).map(x=>new Request(x,{cache:'reload'})))
  await self.skipWaiting()
}))
self.onactivate=e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('istoki-')&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 const path=u.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
 if(files.includes(path))e.respondWith(caches.open(name).then(c=>c.match(path).then(hit=>{
   if(hit)return hit
   if(!path.startsWith('view-'))return fetch(e.request)
   return fetch(e.request,{cache:'reload'}).then(async r=>{
      if(!r.ok||!r.headers.get('content-type')?.includes('image/'))throw Error()
      await c.put(path,r.clone()).catch(()=>{})
      return r
   }).catch(()=>c.match(path.replace('view-','bank-')))
 })))
}