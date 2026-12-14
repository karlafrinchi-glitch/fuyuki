const C="fuyuki-v30";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","quiz.html","manifest.webmanifest","icon-192.png","icon-512.png","intro/music.mp3"])).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{ if(e.request.method!=="GET") return; const u=new URL(e.request.url); if(u.origin!==location.origin) return;
  if(e.request.mode==="navigate"){ e.respondWith(fetch(e.request).then(r=>{const cp=r.clone(); caches.open(C).then(c=>c.put(e.request,cp)); return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html")))); return; }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{ if(r.ok && r.status===200){const cp=r.clone(); caches.open(C).then(c=>c.put(e.request,cp));} return r; })));
});
self.addEventListener("push",e=>{ let d={}; try{ d=e.data?e.data.json():{}; }catch(err){ d={body:e.data&&e.data.text()}; }
  e.waitUntil(self.registration.showNotification(d.title||"Rituel du jour",{body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",tag:d.tag||"rituel",renotify:false,data:{url:d.url||"./"}})); });
self.addEventListener("notificationclick",e=>{ e.notification.close(); const url=new URL((e.notification.data&&e.notification.data.url)||"./", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{ for(const c of cs){ if(c.url.startsWith(self.registration.scope) && "focus" in c){ c.navigate(url).catch(()=>{}); return c.focus(); } } return self.clients.openWindow(url); })); });
