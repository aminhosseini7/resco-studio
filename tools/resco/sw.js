const RELEASE = "1.9.0";
const SCOPE = self.registration.scope;
const CACHE = "resco-release-" + RELEASE + ":" + SCOPE;
const SHELL = {
  "index.html": {
    "bytes": 2376,
    "sha256": "2f522d75cfbb253e8b42131498aa8b8a0267ed36135186b53f98dc60380d4b27"
  },
  "assets/mark.svg": {
    "bytes": 416,
    "sha256": "80b4b8b1407f7565282f00b35ff5fb92de07c25b6c89db9b2e7ec5e9a4e3c560"
  },
  "assets/studio-1.9.0.css": {
    "bytes": 22478,
    "sha256": "4cb7c0afebfb7f342a2fbe9d6a5777c4dd3453ffeea744c0ca364d339dbe6810"
  },
  "src-1.9.0/advanced-examples.mjs": {
    "bytes": 2044,
    "sha256": "5d81bbbb40f1a595c5d6962b476ae8818008a25965c31a4ec5a7804264b3cf8e"
  },
  "src-1.9.0/app.mjs": {
    "bytes": 77797,
    "sha256": "040cfec2411a65055551d32bd70f2ee66455668dc4609aacbdbd30ef51535857"
  },
  "src-1.9.0/configuration.mjs": {
    "bytes": 1787,
    "sha256": "ffac4ea5ab0e33ef885724f951363ed50280670e846e14f65625f33f94d870e1"
  },
  "src-1.9.0/economics.mjs": {
    "bytes": 5185,
    "sha256": "b29008d558a97cc5604fce6ac7566299bb9c59053d969ab2066c36e01ca897bc"
  },
  "src-1.9.0/energy-examples.mjs": {
    "bytes": 4412,
    "sha256": "3de4493d61f8e525151b93b50af3e31442c0e40abe20d6222cf79c5962f34965"
  },
  "src-1.9.0/energy-model.mjs": {
    "bytes": 18778,
    "sha256": "a2530cb0eefdfb9366d9b88eec67fc8e601f1a55407483843b865d6b20d795f3"
  },
  "src-1.9.0/engine-download.mjs": {
    "bytes": 7591,
    "sha256": "e2ab8642a8d86884fa6965d5fd07c598f79145b06c3c11cae3d3b5b612368831"
  },
  "src-1.9.0/examples.mjs": {
    "bytes": 11703,
    "sha256": "944614930c128a5f72c52620a6b1b9408285a4f66b316862d528d939c9d6da24"
  },
  "src-1.9.0/exchange.mjs": {
    "bytes": 16508,
    "sha256": "41a05f3bd1c188cc93b27e6ff7f190404bd640c42b7f826dd269faed42908e2d"
  },
  "src-1.9.0/fa.mjs": {
    "bytes": 27196,
    "sha256": "3513ee55245f0a9c4dd4250211b9f7bbf1531014140a93e2199e98f0967dc6ba"
  },
  "src-1.9.0/geography.mjs": {
    "bytes": 4352,
    "sha256": "e4715f856248c6ff705a8a4f9d1854c5f947e4e10c9ff28ca90d18f862ddf917"
  },
  "src-1.9.0/i18n.mjs": {
    "bytes": 1736,
    "sha256": "29bead8df55ff59056185cc58a7561ac5ab659846b0bb42e1f7e71280358e662"
  },
  "src-1.9.0/impact-screening.mjs": {
    "bytes": 3613,
    "sha256": "9ca2fb27a632fa3c3a9bcc4659ec00777c40c9f10ade4e02746cf1cf5501aa88"
  },
  "src-1.9.0/network-model.mjs": {
    "bytes": 31314,
    "sha256": "881d692de4c44d7c766f2f9bf8a02a4b4469a924cd98058d890588c33c076e8f"
  },
  "src-1.9.0/network-view.mjs": {
    "bytes": 8164,
    "sha256": "31982843fd34186f827b5fff3d21c14c5403ea9e7e52b115094b138e88690c1a"
  },
  "src-1.9.0/optimizer.mjs": {
    "bytes": 23178,
    "sha256": "e2195670b128b94e4b582faa217dab1b1cff4b3300033218f85e027f71b79ce8"
  },
  "src-1.9.0/project.mjs": {
    "bytes": 25153,
    "sha256": "27259e42bdc50f77f1684fa25d038da2de96e409a53bb0537ae8f012b15cc0fd"
  },
  "src-1.9.0/research-view.mjs": {
    "bytes": 14831,
    "sha256": "4b7602b26b8299903dc3009b919babbe12d1b44ce078d99909284c684b023c8c"
  },
  "src-1.9.0/storage.mjs": {
    "bytes": 2570,
    "sha256": "0276913d2df702b9182de48fa228b6218c793b8bf40abd22874b63ed28b37c42"
  },
  "src-1.9.0/ui.mjs": {
    "bytes": 7301,
    "sha256": "0fd1e4c46b0a104cb744ee24ec52b9b6e238f5f172067c8aebdfc67fc0d3ce7f"
  },
  "src-1.9.0/uncertainty.mjs": {
    "bytes": 3368,
    "sha256": "7a6d5342207fb769b83baaec1550ca5e877e1dbb12086af61523f8166c290624"
  },
  "src-1.9.0/vendor/engine-manifest.mjs": {
    "bytes": 6420,
    "sha256": "6e2eaf40f33faee108d5e1f83fe84d05c4d0729a1712f46f4c54ecb070e3de9a"
  },
  "src-1.9.0/vendor/highs.mjs": {
    "bytes": 168194,
    "sha256": "2ff9053ac85e9474a4ad9b373c5ed85b71e3c49c549b61d4551301debb6bbaf5"
  },
  "src-1.9.0/weather-canberra.mjs": {
    "bytes": 1334,
    "sha256": "2a1d53492cb80ba9a83def5020624b6156064293bb7ca38365f19f54efb9b155"
  },
  "src-1.9.0/worker.mjs": {
    "bytes": 2947,
    "sha256": "21d33065e2199c612ddd2b37ea1aa6943db2a883e33cfb6de5857fa7094cafe0"
  },
  "src-1.9.0/weather-data.mjs": {
    "bytes": 5582,
    "sha256": "f0479773013848b382fec2685d1e31e84311b53cfaf10ee8c58be657543a4404"
  },
  "src-1.9.0/energy-summary.mjs": {
    "bytes": 2710,
    "sha256": "7f82797e5c2b65bc690f39cf401d4d1a1cb3906c9eb3034e03d9a81fc2112e33"
  },
  "src-1.9.0/data-hub.mjs": {
    "bytes": 8755,
    "sha256": "1225c9dc4268f5d1f5fe577dbdbf6486cd3dbb61d1f3afe493edde0c308094a3"
  },
  "src-1.9.0/data-hub-view.mjs": {
    "bytes": 9632,
    "sha256": "a1b09a1d150bdd32d917522f62c151fdaa79700242444ce2d4023a6160888fa3"
  },
  "src-1.9.0/gis-model.mjs": {
    "bytes": 3828,
    "sha256": "cf5eb853a222846cb0cfc810e0cc415247bcfa9f5d8f659e8de5cc745b997fde"
  },
  "src-1.9.0/gis-view.mjs": {
    "bytes": 14617,
    "sha256": "c90b734f531a1d21b3ea46f1fd7c7dc681c4ae976b19aa899a45afa378955a35"
  },
  "src-1.9.0/world-land.mjs": {
    "bytes": 59156,
    "sha256": "d73720feaf1019db7bba615129275720839cf23c8aa745cc35284b37de43c177"
  },
  "src-1.9.0/risk-lab.mjs": {
    "bytes": 9576,
    "sha256": "da23ac68e23d4b885f45ebdc92d9307b40ac33ef5a089c9b4d1eec8e29402cf9"
  },
  "src-1.9.0/risk-view.mjs": {
    "bytes": 12513,
    "sha256": "2effa56af480a1a257a60711c938746eb05367d8b404d9e4b228f3128c691e9d"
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
  await Promise.all(keys.filter(k=>k!==CACHE&&k!=='resco-release-1.7.0:'+SCOPE&&k!=='resco-release-1.8.0:'+SCOPE&&k.startsWith('resco-release-')&&k.endsWith(':'+SCOPE)).map(k=>caches.delete(k)));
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
