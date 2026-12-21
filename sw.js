/* Hanasu offline service worker. VERSION is replaced at build time. */
const VERSION='hanasu-640d442ed0e6';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const key=r.mode==='navigate'?'./index.html':r;
 e.respondWith(caches.open(VERSION).then(async c=>{const hit=await c.match(key,{ignoreSearch:true});
  const net=fetch(r).then(res=>{if(res&&res.ok&&r.mode!=='navigate')c.put(r,res.clone());return res}).catch(()=>null);
  if(hit)return hit;const res=await net;return res||new Response('Offline',{status:503,headers:{'Content-Type':'text/plain'}})}))});
