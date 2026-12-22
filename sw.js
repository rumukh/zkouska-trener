const C='zt-v6';
const I='bend-short bend-touch bend-view hamstringy kolena-o kolena-rovne kolena-x nahled-nohy nahled-predklon nahled-zboku nahled-zepredu nahled-zezadu noha-klenba noha-plocha noha-pricna noha-pricna-plocha p-flat p-head p-ideal p-kyphosis p-lordosis p-shoulders valy zboku zepredu zezadu'.split(' ').map(n=>`img/${n}.webp`);
const F=['./','index.html','style.css','app.js','data.js','diagnostika.js','prirucka.html','manifest.webmanifest','icon.svg',...I];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^zt-v\d+$/.test(x)&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// PDFs go straight to the network: they are large, and viewers may ask for byte ranges the cache cannot store.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.endsWith('.pdf'))return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
