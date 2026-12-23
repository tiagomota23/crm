/* Network CRM phone app: offline shell. Built by hub/crm_publish.py; do not edit by hand. */
const CACHE='crm-e209facb27c0',SHELL=['./','index.html','manifest.webmanifest','crm-icon-180.png','crm-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin)return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('./',c));return r})
    .catch(()=>caches.match('./',{ignoreSearch:true})));return}
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(h=>h||fetch(q)))});
