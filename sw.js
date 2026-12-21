const assets=["./", "10.png", "11.png", "12.png", "13.png", "15.png", "16.png", "18.png", "19.png", "192.png", "20.png", "21.png", "22.png", "23.png", "25.png", "26.png", "29.png", "512.png", "reise.html", "Kairo-Januar-2027.pdf", "Aerzteliste-Kairo.pdf", "LICENSE", "app.js", "guide.js", "icons/bus.png", "icons/careem.png", "icons/chatgpt.png", "icons/didi.png", "icons/gobus.png", "icons/gyg.png", "icons/holafly.png", "icons/indrive.png", "icons/maps.png", "icons/metro.png", "icons/metromisr.png", "icons/rail.png", "icons/swvl.png", "icons/talabat.png", "icons/translate.png", "icons/tripadvisor.png", "icons/uber.png", "icons.js", "index.html", "kairo.png", "manifest.webmanifest", "style.css"],prefix="kairo-"+self.registration.scope,key=prefix+"reise-pdf-a93ee4fc";

self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))

// A previous cache-first worker may still be serving the old app.
// After activation both entry points use the same canonical script.
self.addEventListener('fetch',event=>{
 const req=event.request, scope=self.registration.scope
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 const relative=req.url.slice(scope.length).split('?')[0]
 if(relative==='briefing.json')return
 const path=relative==='reise-2027.js'?'app.js':relative==='Digitaler_Reisebegleiter_Kairo.pdf'?'Kairo-Januar-2027.pdf':relative||'./'
 if(!assets.includes(path))return
 event.respondWith((async()=>{
  const cache=await caches.open(key)
  const cached=await cache.match(path)
  if(cached && !/\.(js|html|css|webmanifest)$/.test(path) && path!=='./')return cached
  try{
   const fresh=await fetch(new URL(path,scope),{cache:'no-cache',signal:AbortSignal.timeout(6000)})
   if(!fresh.ok)return cached||fresh
   try{await cache.put(path,fresh.clone())}catch{}
   return fresh
  }catch(err){
   if(cached)return cached
   throw err
  }
 })())
})
