const C='perola-v4';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname.endsWith('supabase.co')||/wiki(data|voyage|media|pedia)\.org$/.test(u.hostname))return;
 const nav=e.request.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)||u.pathname.endsWith('.webmanifest')||u.pathname.endsWith('sw.js');
 e.respondWith((nav?fetch(u.origin+u.pathname,{cache:'no-cache'}):fetch(e.request)).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(nav?u.origin+u.pathname:e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
