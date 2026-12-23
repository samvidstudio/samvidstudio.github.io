/* Samvid offline helper. Pages: fresh from the network, saved copy if the network is slow or off.
   Fonts, scripts and images: saved copy first for speed, refreshed in the background. */
const C='samvid-v13';
const PRE=['/today/','/cash/','/bill/','/checklist/','/checklist/library.js','/planner/','/dashboard/','/cv/','/cv/data.js','/app.js','/fonts/fonts.css','/fonts/inter-latin-400-normal.woff2','/fonts/inter-latin-600-normal.woff2','/fonts/inter-latin-700-normal.woff2','/fonts/plus-jakarta-sans-latin-800-normal.woff2','/logo.png','/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(PRE)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
const put=(r,res)=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 /* PDF and Excel helpers have fixed versions: keep one copy, so PDFs also work without internet after the first use */
 if(u.hostname==='cdnjs.cloudflare.com'){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp));}return x;})));return;}
 if(u.origin!==location.origin)return;
 if(r.mode==='navigate'||r.headers.get('accept')?.includes('text/html')){
  e.respondWith(new Promise(res=>{let done=false;
   const t=setTimeout(()=>caches.match(r,{ignoreSearch:true}).then(m=>{if(m&&!done){done=true;res(m);}}),3000);
   fetch(r).then(x=>{put(r,x);if(!done){done=true;clearTimeout(t);res(x);}}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>{if(!done){done=true;clearTimeout(t);res(m||caches.match('/checklist/'));}}));}));
  return;}
 e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(x=>put(r,x)).catch(()=>m);return m||f;}));});
