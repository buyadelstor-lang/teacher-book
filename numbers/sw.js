/* Numbers game offline worker. Bump V when any file changes. */
const V='orchid-num-2026-12-05a';
const FILES=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "fonts/bhaijaan-arabic.woff2", "fonts/bhaijaan-latin.woff2", "audio/N_1.mp3", "audio/N_10.mp3", "audio/N_11.mp3", "audio/N_12.mp3", "audio/N_13.mp3", "audio/N_14.mp3", "audio/N_15.mp3", "audio/N_16.mp3", "audio/N_17.mp3", "audio/N_18.mp3", "audio/N_19.mp3", "audio/N_2.mp3", "audio/N_20.mp3", "audio/N_3.mp3", "audio/N_4.mp3", "audio/N_5.mp3", "audio/N_6.mp3", "audio/N_7.mp3", "audio/N_8.mp3", "audio/N_9.mp3", "audio/addintro.mp3", "audio/addq.mp3", "audio/after.mp3", "audio/before.mp3", "audio/countme.mp3", "audio/equals.mp3", "audio/findnum.mp3", "audio/good1.mp3", "audio/good2.mp3", "audio/good3.mp3", "audio/good4.mp3", "audio/hello.mp3", "audio/howmany.mp3", "audio/isledone.mp3", "audio/letsplay.mp3", "audio/locked.mp3", "audio/missing.mp3", "audio/plus.mp3", "audio/quiz.mp3", "audio/sticker.mp3", "audio/tap1.mp3", "audio/tap2.mp3", "audio/tap3.mp3", "audio/try1.mp3", "audio/try2.mp3"];
async function tell(m){(await self.clients.matchAll({includeUncontrolled:true})).forEach(c=>c.postMessage(m));}
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
  for(let i=0;i<FILES.length;i+=12){await Promise.all(FILES.slice(i,i+12).map(async f=>{
    for(let k=0;k<3;k++){try{const r=await fetch(f,{cache:'reload'});if(r.ok){await c.put(f,r);break;}}catch(x){}}}));
    tell({t:'prog',n:Math.min(FILES.length,i+12),of:FILES.length});}
  await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('orchid-num-')&&k!==V)await caches.delete(k);
  await self.clients.claim();tell({t:'ready'});})());});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  e.respondWith((async()=>{const c=await caches.open(V);
    const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
    if(hit)return hit;
    try{const res=await fetch(r);if(res.ok&&new URL(r.url).origin===location.origin)c.put(r,res.clone());return res;}
    catch(x){return new Response('',{status:504});}})());});
