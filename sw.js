const C='tayo-v98',X='tayo-ext';
const A=['./','./index.html','./manifest.json','./gal.js','./v98.js','./icon-192.png','./icon-512.png','./icon-maskable.png','./apple-touch-icon.png','./banner.jpg'];
const IM=['./gal-g1.jpg', './gal-g2.jpg', './gal-g3.jpg', './gal-g4.jpg', './gal-g5.jpg', './gal-g6.jpg', './gal-g7.jpg', './gal-g8.jpg', './gal-g9.jpg', './gal-g10.jpg', './gal-g11.jpg', './gal-g12.jpg', './gal-g13.jpg', './gal-g14.jpg', './gal-g15.jpg', './gal-g16.jpg', './gal-t1.jpg', './gal-t2.jpg', './gal-t3.jpg', './gal-t4.jpg', './gal-t5.jpg', './gal-t6.jpg', './gal-t7.jpg', './gal-t8.jpg', './gal-t9.jpg', './gal-t10.jpg', './gal-t11.jpg', './gal-t12.jpg', './gal-t13.jpg', './gal-t14.jpg', './gal-t15.jpg', './gal-t16.jpg', './gal-p1.jpg', './gal-p2.jpg', './gal-p3.jpg', './gal-p4.jpg'];
const EXT=['https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700&display=swap','https://unpkg.com/leaflet@1.9.4/dist/leaflet.css','https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
const EH=['fonts.googleapis.com','fonts.gstatic.com','unpkg.com','server.arcgisonline.com'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{
 const c=await caches.open(C);await Promise.all(A.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));
 const x=await caches.open(X);await Promise.all(EXT.map(u=>fetch(u,{mode:'no-cors'}).then(r=>x.put(u,r)).catch(()=>{})));
 await Promise.all(IM.map(u=>c.add(u).catch(()=>{})))})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=await caches.keys();const old=k.filter(x=>x!==C&&x!==X);await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();if(old.length){const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>{try{c.navigate(c.url)}catch(x){}})}})()));
const off=()=>new Response('<meta charset="utf-8"><body dir="rtl" style="font-family:sans-serif;padding:30px">التطبيق لسه ماتحملش على التليفون ده. افتحه مرة واحدة والنت شغال وبعدها هيشتغل من غير نت.</body>',{status:200,headers:{'Content-Type':'text/html;charset=utf-8'}});
async function trim(c,n){const k=await c.keys();if(k.length>n)await Promise.all(k.slice(0,k.length-n).map(x=>c.delete(x)))}
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin!==location.origin){
  if(!EH.includes(u.hostname))return;
  e.respondWith((async()=>{const x=await caches.open(X);const m=await x.match(r);
   const net=fetch(r).then(n=>{if(n&&(n.ok||n.type==='opaque')){x.put(r,n.clone());if(u.hostname.startsWith('server.'))trim(x,400)}return n}).catch(()=>null);
   if(m){e.waitUntil(net);return m}
   const n=await net;return n||new Response('',{status:504})})());return}
 if(/\.mp4$/.test(u.pathname)||r.headers.has('range'))return;
 const img=/\.(jpg|png|svg|ico)$/.test(u.pathname);
 e.respondWith((async()=>{
  const c=await caches.open(C);
  if(img){const m=await c.match(r,{ignoreSearch:true});if(m)return m}
  try{
   const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),img?15000:4000);
   const n=await fetch(r,{signal:ctl.signal,cache:'no-cache'});clearTimeout(t);
   if(n&&n.ok)c.put(r,n.clone());
   return n;
  }catch(err){
   const m=await c.match(r,{ignoreSearch:true});
   if(m)return m;
   if(r.mode==='navigate'){const i=await c.match('./index.html');if(i)return i;return off()}
   return new Response('',{status:504});
  }
 })())});
