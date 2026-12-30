const C='bfg-a08f78ec99';const key=(u)=>u.origin+u.pathname.replace(/index\.html$/,'');
self.addEventListener('install',(e)=>{self.skipWaiting();e.waitUntil(caches.open(C).then((c)=>c.addAll(['./','icon.png'])))});
self.addEventListener('activate',(e)=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',(e)=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),k=key(u);const net=fetch(k,{cache:'no-cache'}).then((r)=>{if(r.ok)c.put(k,r.clone());return r});net.catch(()=>{});
const old=await c.match(k);if(!old)return net;return Promise.race([net.then((r)=>r.ok?r:old).catch(()=>old),new Promise((s)=>setTimeout(()=>s(old),3000))])})())});