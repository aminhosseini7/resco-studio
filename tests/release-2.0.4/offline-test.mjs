import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import {pathToFileURL} from 'node:url';
const root=process.argv[2];const scope='https://example.test/tools/resco/v2.0.4/';
const plan=JSON.parse(await fs.readFile(root+'/offline-manifest.json','utf8'));
assert.equal(plan.release,'2.0.4');assert.equal(Object.keys(plan.files).length,139);
const {prepareFiles,verified}=await import(pathToFileURL(root+'/src/offline-prepare.mjs').href);
const basic=r=>{if(r)Object.defineProperty(r,'type',{value:'basic'});return r;};
const map=new Map();const cache={match:async u=>map.has(u)?basic(new Response(map.get(u))):undefined,put:async(u,r)=>map.set(u,new Uint8Array(await r.arrayBuffer()))};
const bad=new Set(['src/vendor/chunks/003.bin','src/vendor/chunks/037.bin']);let requests=[];
const fetcher=async u=>{const p=new URL(u.url||u).pathname.slice(new URL(scope).pathname.length);requests.push(p);if(bad.has(p))throw Error('Failed to fetch');return basic(new Response(await fs.readFile(root+'/'+p)));};
let r=await prepareFiles({scope,files:plan.files,cache,fetcher,pause:async()=>{}});assert.equal(r.done,137);assert.equal(r.ready,false);assert.equal(r.failures.length,2);assert.equal(requests.filter(p=>bad.has(p)).length,8);console.log('PASS two failed engine chunks isolated; 137 retained');
bad.clear();requests=[];r=await prepareFiles({scope,files:plan.files,cache,fetcher,pause:async()=>{}});assert.equal(r.done,139);assert.equal(r.ready,true);assert.deepEqual(requests.sort(),['src/vendor/chunks/003.bin','src/vendor/chunks/037.bin']);console.log('PASS retry fetches only two missing files; 139/139 verified');
const key=new URL('src/study-report.mjs',scope).href;map.set(key,new TextEncoder().encode('corrupt'));assert.equal(await verified(await cache.match(key),plan.files['src/study-report.mjs']),false);requests=[];r=await prepareFiles({scope,files:plan.files,cache,fetcher,pause:async()=>{}});assert.equal(r.ready,true);assert.deepEqual(requests,['src/study-report.mjs']);console.log('PASS corrupt cache entry rejected and replaced');
const handlers={};let claimed=false;const self={registration:{scope},clients:{claim:async()=>{claimed=true;}},skipWaiting:async()=>{},addEventListener:(k,fn)=>handlers[k]=fn};let network=0;vm.runInNewContext(await fs.readFile(root+'/sw.js','utf8'),{self,caches:{open:async()=>cache},fetch:async()=>{network++;throw Error('offline')},URL,Uint8Array,crypto,console});
async function ev(k,data={}){let result;handlers[k]({...data,waitUntil:p=>result=p,respondWith:p=>result=p});return result;}
await ev('install');await ev('activate');assert(claimed);const msg=[];await ev('message',{ports:[{postMessage:m=>msg.push(m)}],data:{action:'plan',release:'2.0.4'}});assert.deepEqual(JSON.parse(JSON.stringify(msg[0].files)),plan.files);await ev('message',{ports:[{postMessage:m=>msg.push(m)}],data:{action:'status',release:'2.0.4'}});assert.equal(msg.at(-1).done,139);assert.equal(msg.at(-1).ready,true);
const req={method:'GET',headers:new Headers(),mode:'navigate',url:scope};const page=await ev('fetch',{request:req});assert((await page.text()).includes('./src/app.mjs'));for(const p of ['src/app.mjs','src/worker.mjs','src/vendor/chunks/003.bin','src/vendor/chunks/037.bin']){const res=await ev('fetch',{request:{...req,mode:'cors',url:new URL(p,scope).href}});assert(await verified(res,plan.files[p]));}assert.equal(network,0);console.log('PASS worker plan/status, cached navigation and required asset reads with network blocked (VM shim)');
