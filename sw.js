const CORE='school-learning-core-v1.1', MATERIAL='school-learning-material-v1';
const shell=['./','./index.html','./catalog.json','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CORE).then(c=>c.addAll(shell.map(s=>new Request(new URL(s,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('school-learning-core-')&&k!==CORE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
if(u.pathname.endsWith('/catalog.json')||r.mode==='navigate'||shell.some(s=>new URL(s,self.registration.scope).href===u.href)){
e.respondWith((async()=>{try{const res=await fetch(r,{cache:'no-cache'});if(res.ok){if(shell.some(s=>new URL(s,self.registration.scope).pathname===u.pathname)){const c=await caches.open(CORE);await c.put(r,res.clone());}return res;}throw Error('HTTP '+res.status);}catch{const saved=await caches.match(r,{ignoreSearch:true});return saved||new Response('Το αρχείο δεν είναι διαθέσιμο offline.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());
}else{e.respondWith(fetch(r).catch(async()=>await caches.match(r)||new Response('Offline',{status:503})));}});
