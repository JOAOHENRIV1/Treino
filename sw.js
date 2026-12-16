// Treino ABCDE: deixa o app abrir sem internet. Sempre tenta a versão nova primeiro.
const V='treino-v2',CORE=['./','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('treino-v')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(k,r)=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(V).then(c=>c.put(k,cp)).catch(()=>{})}return r};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){const p=u.pathname,base=new URL('./',location).pathname;
  if(p.startsWith(base+'amigo/'))return; // cópia do amigo tem o próprio service worker
  // Página do app: rede primeiro (versão nova), cache se estiver sem sinal ou demorar.
  if(p===base||p===base+'index.html'){const key=new URL('./',location).href;
   const net=fetch(u.origin+p+u.search,{cache:'no-cache'}).then(x=>put(key,x));
   e.respondWith(new Promise(res=>{let done=0;const t=setTimeout(()=>caches.match(key).then(c=>{if(c&&!done){done=1;res(c)}}),4000);
    net.then(x=>{if(!done){done=1;clearTimeout(t);res(x)}}).catch(()=>caches.match(key).then(c=>{if(!done){done=1;clearTimeout(t);res(c||Response.error())}}))}));return}
  // plano.json: sempre da rede; sem sinal usa a última cópia.
  if(p.endsWith('plano.json')){const key=new URL('plano.json',location).href;e.respondWith(fetch(r).then(x=>put(key,x)).catch(()=>caches.match(key).then(c=>c||Response.error())));return}
  e.respondWith(caches.match(r).then(c=>c||fetch(r).then(x=>put(r,x))));return}
 // Fontes do Google: guarda a primeira vez e usa a cópia depois.
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(caches.match(r).then(c=>c||fetch(r).then(x=>put(r,x))))});
