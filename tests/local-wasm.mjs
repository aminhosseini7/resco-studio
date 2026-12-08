import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const base=pathToFileURL(process.argv[2]+'/').href;
const raw=new Uint8Array(await readFile(new URL('vendor/highs.wasm',base)));
const project=JSON.parse(await readFile(new URL('../datasets/benchmark.json',base),'utf8'));
const {loadEngine,analyze,prepareInput}=await import(base+'optimizer.mjs');
const {RELEASE,SCHEMA}=await import(base+'project.mjs');
const proc=globalThis.process;const network=[];const phases=[];
// Force the generated wrapper's browser-worker path rather than its Node file reader.
globalThis.process=undefined;globalThis.WorkerGlobalScope=class{};
globalThis.fetch=async u=>{network.push(String(u));throw Error('network intentionally unavailable')};
globalThis.XMLHttpRequest=class{open(m,u){network.push(String(u));throw Error('network intentionally unavailable')}};
try {
 const h=await loadEngine(x=>phases.push(x.phase),raw);
 assert.equal(h.version.string,'1.16.0');
 assert.deepEqual(network,[]);assert(phases.includes('compile'));assert(phases.includes('engine-initialized'));
 const p=prepareInput(project,{});const result=await analyze(h,p.p,p.settings);
 assert.equal(result.objective,260);assert.equal(result.gap,0);
 console.log('PASS browser-like wrapper path, all network blocked, verified in-memory WASM, benchmark 260 / gap 0');
 const events=[];globalThis.self={postMessage:m=>events.push(m)};
 await import(base+'worker.mjs');
 await self.onmessage({data:{type:'import-engine',release:RELEASE,schema:SCHEMA,bytes:raw.buffer}});
 assert.equal(events.at(-1).type,'engine-ready');assert.deepEqual(network,[]);
 await self.onmessage({data:{type:'solve',release:RELEASE,schema:SCHEMA,project,settings:{}}});
 assert.equal(events.at(-1).result.objective,260);assert.equal(events.at(-1).result.gap,0);assert.deepEqual(network,[]);
 console.log('PASS manual import and subsequent actual solve with no network or IndexedDB in browser-like worker shim');
} finally {globalThis.process=proc;}
