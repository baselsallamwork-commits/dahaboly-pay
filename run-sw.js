const V='dahabrun-1796029831';const CORE=['./run.html','./runmodels.js','./run.webmanifest','./run-icon-192.png','./run-icon-512.png','./run-icon-180.png','./run-icon-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('dahabrun-')&&k!==V&&k!=='dahabrun-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){e.respondWith(caches.open('dahabrun-fonts').then(c=>c.match(r).then(m=>{const f=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>m);return m||f})));return}
  if(u.origin!==location.origin)return;
  const p=u.pathname;if(!(p.endsWith('/run.html')||p.endsWith('/runmodels.js')||p.includes('/run-icon')||p.endsWith('/run.webmanifest')||p.endsWith('/')&&u.search.includes('run')))return;
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))))});
