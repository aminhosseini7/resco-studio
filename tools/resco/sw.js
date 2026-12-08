const RELEASE = "1.5.3";
const SCOPE = self.registration.scope;
const CACHE = "resco-release-" + RELEASE + ":" + SCOPE;
const SHELL = {
  "index.html": {
    "bytes": 2288,
    "sha256": "646c3ce29d126e1c03dec0b7c76f2171372922d85e212c28334820fb24ab87a6"
  },
  "assets/mark.svg": {
    "bytes": 416,
    "sha256": "80b4b8b1407f7565282f00b35ff5fb92de07c25b6c89db9b2e7ec5e9a4e3c560"
  },
  "assets/studio-1.5.3.css": {
    "bytes": 20463,
    "sha256": "a77641ee2d7fdcbbfb81e75baad6b3e92065ba1f1fc749bc7c21b1a6843c37d4"
  },
  "src-1.5.3/advanced-examples.mjs": {
    "bytes": 2044,
    "sha256": "5d81bbbb40f1a595c5d6962b476ae8818008a25965c31a4ec5a7804264b3cf8e"
  },
  "src-1.5.3/app.mjs": {
    "bytes": 74499,
    "sha256": "748120ee74107b43d222caea2ed5f62cfbf29c65eda8d7070d3ed620382c17ec"
  },
  "src-1.5.3/configuration.mjs": {
    "bytes": 1787,
    "sha256": "ffac4ea5ab0e33ef885724f951363ed50280670e846e14f65625f33f94d870e1"
  },
  "src-1.5.3/economics.mjs": {
    "bytes": 5185,
    "sha256": "b29008d558a97cc5604fce6ac7566299bb9c59053d969ab2066c36e01ca897bc"
  },
  "src-1.5.3/energy-examples.mjs": {
    "bytes": 4412,
    "sha256": "3de4493d61f8e525151b93b50af3e31442c0e40abe20d6222cf79c5962f34965"
  },
  "src-1.5.3/energy-model.mjs": {
    "bytes": 16719,
    "sha256": "5551516a6d3aa0df805ef1d374bdd81de28645158e23dd26fa685d6733458822"
  },
  "src-1.5.3/engine-download.mjs": {
    "bytes": 7591,
    "sha256": "e2ab8642a8d86884fa6965d5fd07c598f79145b06c3c11cae3d3b5b612368831"
  },
  "src-1.5.3/examples.mjs": {
    "bytes": 11703,
    "sha256": "944614930c128a5f72c52620a6b1b9408285a4f66b316862d528d939c9d6da24"
  },
  "src-1.5.3/exchange.mjs": {
    "bytes": 16508,
    "sha256": "41a05f3bd1c188cc93b27e6ff7f190404bd640c42b7f826dd269faed42908e2d"
  },
  "src-1.5.3/fa.mjs": {
    "bytes": 22156,
    "sha256": "9365a0eaf0d971942ac5caaf26ab7e10bcadbc9a5a9cfd0e1a7772144b46faa5"
  },
  "src-1.5.3/geography.mjs": {
    "bytes": 4352,
    "sha256": "e4715f856248c6ff705a8a4f9d1854c5f947e4e10c9ff28ca90d18f862ddf917"
  },
  "src-1.5.3/i18n.mjs": {
    "bytes": 1736,
    "sha256": "29bead8df55ff59056185cc58a7561ac5ab659846b0bb42e1f7e71280358e662"
  },
  "src-1.5.3/impact-screening.mjs": {
    "bytes": 3613,
    "sha256": "9ca2fb27a632fa3c3a9bcc4659ec00777c40c9f10ade4e02746cf1cf5501aa88"
  },
  "src-1.5.3/network-model.mjs": {
    "bytes": 31314,
    "sha256": "881d692de4c44d7c766f2f9bf8a02a4b4469a924cd98058d890588c33c076e8f"
  },
  "src-1.5.3/network-view.mjs": {
    "bytes": 8164,
    "sha256": "31982843fd34186f827b5fff3d21c14c5403ea9e7e52b115094b138e88690c1a"
  },
  "src-1.5.3/optimizer.mjs": {
    "bytes": 23178,
    "sha256": "e2195670b128b94e4b582faa217dab1b1cff4b3300033218f85e027f71b79ce8"
  },
  "src-1.5.3/project.mjs": {
    "bytes": 25153,
    "sha256": "d86698af9e24574d3cde3d24139ea75fed873bf5bae6f775fd3ae4ad010e838f"
  },
  "src-1.5.3/research-view.mjs": {
    "bytes": 7140,
    "sha256": "d901fa55a35619110dae2827f91a181deb9ab5cea169bf0848583ff10f6a3692"
  },
  "src-1.5.3/storage.mjs": {
    "bytes": 2570,
    "sha256": "0276913d2df702b9182de48fa228b6218c793b8bf40abd22874b63ed28b37c42"
  },
  "src-1.5.3/ui.mjs": {
    "bytes": 7301,
    "sha256": "0fd1e4c46b0a104cb744ee24ec52b9b6e238f5f172067c8aebdfc67fc0d3ce7f"
  },
  "src-1.5.3/uncertainty.mjs": {
    "bytes": 3368,
    "sha256": "7a6d5342207fb769b83baaec1550ca5e877e1dbb12086af61523f8166c290624"
  },
  "src-1.5.3/vendor/engine-manifest.mjs": {
    "bytes": 6420,
    "sha256": "a3142ca360e1ace16bce82eca0182a77618688e26693e06a5e4d1a5b11944634"
  },
  "src-1.5.3/vendor/highs.mjs": {
    "bytes": 168194,
    "sha256": "2ff9053ac85e9474a4ad9b373c5ed85b71e3c49c549b61d4551301debb6bbaf5"
  },
  "src-1.5.3/weather-canberra.mjs": {
    "bytes": 1334,
    "sha256": "2a1d53492cb80ba9a83def5020624b6156064293bb7ca38365f19f54efb9b155"
  },
  "src-1.5.3/worker.mjs": {
    "bytes": 2582,
    "sha256": "7319e97ef5f8724b598012bb98a05bf5c86aee31d77c8ea18abe15b9bc3326ec"
  }
};
const urls = new Map(Object.entries(SHELL).map(([p,info])=>[new URL(p,SCOPE).href,info]));
const entry = new URL('index.html',SCOPE).href;
const sha = async bytes => [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function verified(url, info) {
  const target = new URL(url); if(url===entry)target.searchParams.set('release',RELEASE);
  const response = await fetch(new Request(target,{cache:'reload',credentials:'same-origin'}));
  if(!response.ok || response.type!=='basic')throw Error('Shell HTTP '+response.status);
  const data = await response.clone().arrayBuffer();
  if(data.byteLength!==info.bytes || await sha(data)!==info.sha256)throw Error('Release asset checksum mismatch: '+url);
  return response;
}
// Install the complete verified shell atomically. Do not auto-skip waiting: an old tab may be editing data.
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try{for(const [url,info] of urls){await cache.put(url,await verified(url,info));}}
  catch(e){await caches.delete(CACHE);throw e;}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  // Only caches explicitly belonging to RESCO at this exact scope. Keep previous release cache for rollback.
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k!==CACHE&&k!=='resco-release-1.5.2:'+SCOPE&&k!=='resco-release-1.5.1:'+SCOPE&&k.startsWith('resco-release-')&&k.endsWith(':'+SCOPE)).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;if(req.method!=='GET'||req.headers.has('Range'))return;
  const u=new URL(req.url),base=new URL(SCOPE);
  if(u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return;
  let key=req.url;
  if(req.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===base.pathname+'index.html'))key=entry;
  const info=urls.get(key);if(!info)return; // engine chunks and unrelated site pages never intercepted
  event.respondWith((async()=>{const cache=await caches.open(CACHE);const old=await cache.match(key);if(old)return old;const response=await verified(key,info);await cache.put(key,response.clone());return response;})());
});

self.addEventListener('message',event=>{if(event.data==='resco-release?')event.ports[0]?.postMessage({release:RELEASE});});
