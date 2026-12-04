const V="galitrack-v3",SHELL=["./","./index.html","./manifest.json","https://unpkg.com/leaflet@1.9.4/dist/leaflet.css","https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{mode:u.startsWith("http")?"cors":"same-origin"})).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=="tiles").map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.host.includes("google.com"))return;
 if(u.host.includes("openstreetmap")){e.respondWith(caches.open("tiles").then(async c=>{const h=await c.match(r,{ignoreVary:true});if(h)return h;try{const n=await fetch(r);if(n.ok&&n.type!=="opaque"){c.put(r,n.clone());c.keys().then(k=>{if(k.length>6000)c.delete(k[0])})}return n}catch{return Response.error()}}));return}
 if(u.origin===location.origin){e.respondWith(fetch(r).then(n=>{if(n.ok){const cp=n.clone();caches.open(V).then(c=>c.put(r,cp))}return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match("./index.html"))));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok){const cp=n.clone();caches.open(V).then(c=>c.put(r,cp))}return n})))});
