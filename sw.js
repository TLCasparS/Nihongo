/* Hanasu offline service worker. VERSION and ENGINE are replaced at build time. */
const VERSION='hanasu-9aa8a3e3cba8',ENGINE='hanasu-engine-ca0968fabbc2';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
const ENG=['./engine/wllama.js','./engine/wllama.wasm'];
/* The AI engine (10 MB) has its own cache, so app updates don't download it again. */
async function engine(){const c=await caches.open(ENGINE);for(const u of ENG)if(!await c.match(u))await c.add(u)}
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(engine).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==ENGINE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* These headers let the AI use several processor cores. */
function iso(r){const h=new Headers(r.headers);h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','credentialless');h.set('Cross-Origin-Resource-Policy','same-origin');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(u.pathname.includes('/engine/')){e.respondWith(caches.open(ENGINE).then(async c=>iso(await c.match(r,{ignoreSearch:true})||await fetch(r))));return}
 const key=r.mode==='navigate'?'./index.html':r;
 e.respondWith(caches.open(VERSION).then(async c=>{const hit=await c.match(key,{ignoreSearch:true});
  if(hit)return iso(hit);
  try{const res=await fetch(r);if(res.ok&&r.mode!=='navigate')c.put(r,res.clone());return iso(res)}catch(_){return new Response('Offline',{status:503,headers:{'Content-Type':'text/plain'}})}}))});
