const CACHE='financas-acb32a5bea1e';
const ARQUIVOS=["./","manifest.webmanifest","icone-180.png","icone-512.png","assets/index-CVtkySlQ.js","assets/__vite-browser-external-TMdVkkBx.js","assets/memfs2opfs-UvggTgKJ.js","assets/nodefs-dLoCKc5h.js","assets/opfs-ahp-DB5V90wa.js","assets/index-CsOfcFqd.css","assets/initdb-ClfUoPcB.wasm","assets/pdf.worker-BFJULut3.mjs","assets/pglite-B_GYKitX.wasm","assets/pglite-CxES49tc.data"];
self.addEventListener('install',(e)=>e.waitUntil(caches.open(CACHE).then((c)=>c.addAll(ARQUIVOS.map((a)=>new Request(a,{cache:'reload'}))))));
self.addEventListener('activate',(e)=>e.waitUntil(caches.keys().then((ns)=>Promise.all(ns.filter((n)=>n.startsWith('financas-')&&n!==CACHE).map((n)=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',(e)=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then((c)=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true,ignoreVary:true})).then((r)=>r||fetch(e.request)));
});