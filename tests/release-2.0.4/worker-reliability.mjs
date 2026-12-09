import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const base=pathToFileURL(process.argv[2]+'/').href;
const {ENGINE,acquireEngine,importEngine,digest}=await import(base+'engine-download.mjs');
const raw=new Uint8Array(await readFile(new URL('vendor/highs.wasm',base)));
const project=JSON.parse(await readFile(new URL('../datasets/benchmark.json',base),'utf8'));
const stuck=()=>new Promise(()=>{});
let reads=0,writes=0;const events=[];
const broken={get:()=>{reads++;return stuck()},put:()=>{writes++;return stuck()}};
const fetcher=async url=>new Response(await readFile(url));
const b=await acquireEngine(x=>events.push(x),{store:broken,fetcher,storageMs:15,retries:0});
assert.equal(await digest(b),ENGINE.sha256);assert.equal(reads,1);assert.equal(writes,0);assert(events.some(x=>x.storageWarning==='STORAGE_TIMEOUT'));console.log('PASS hanging storage read: bounded and bypassed, reconstructed engine digest matches');
let writes2=0;const brokenWrite={get:async()=>null,put:()=>{writes2++;return stuck()}};
const b2=await acquireEngine(()=>{},{store:brokenWrite,fetcher,storageMs:15,retries:0});assert.equal(await digest(b2),ENGINE.sha256);assert.equal(writes2,1);console.log('PASS hanging storage write: bounded, no repeated stall for subsequent chunks');
const manual=[];const b3=await importEngine(raw,brokenWrite,{storageMs:15,allowVolatile:true,progress:x=>manual.push(x)});assert.equal(await digest(b3),ENGINE.sha256);assert(manual.some(x=>x.storageWarning==='STORAGE_TIMEOUT'));console.log('PASS manual verified WASM available in memory when storage never completes');
await assert.rejects(importEngine(raw,brokenWrite,{storageMs:15}),e=>e.code==='STORAGE_UNAVAILABLE');const invalid=raw.slice();invalid[3]^=1;await assert.rejects(importEngine(invalid,brokenWrite,{allowVolatile:true}),e=>e.code==='INVALID_WASM_CHECKSUM');console.log('PASS strict import failure and corrupt engine rejection unchanged');
// Node shim executes actual HiGHS, not an actual browser or browser storage.
const messages=[];globalThis.self={postMessage:m=>messages.push(m)};
await import(base+'worker.mjs');assert.equal(messages[0].release,'2.0.4');
await self.onmessage({data:{type:'import-engine',release:'2.0.4',schema:2,bytes:raw.buffer}});assert.equal(messages.at(-1).type,'engine-ready');assert(messages.some(m=>m.storageWarning==='STORAGE_UNAVAILABLE'));assert(messages.some(m=>m.phase==='wrapper'));assert(messages.some(m=>m.phase==='initialize'));console.log('PASS real engine initialization from imported WASM without IndexedDB (Node shim)');
for(let i=0;i<2;i++){messages.length=0;await self.onmessage({data:{type:'solve',release:'2.0.4',schema:2,project,settings:{}}});assert.equal(messages.at(-1).result.objective,260);assert.equal(messages.at(-1).result.gap,0);assert(messages.some(m=>m.message==='Reusing initialized HiGHS engine'));assert(!messages.some(m=>m.phase==='wrapper'));}
console.log('PASS two sequential real benchmark solves on same initialized engine, 260 / zero gap');
