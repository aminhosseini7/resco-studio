import fs from 'node:fs';import {pathToFileURL} from 'node:url';
const root=process.argv[2],{loadEngine,analyze}=await import(pathToFileURL(root+'/optimizer.mjs'));const h=await loadEngine();const out={};
for(const [name,file,opts] of [['expected','uncertainty',{mode:'stochastic',valueMetrics:true}],['robust','uncertainty',{mode:'robust'}],['cvar','uncertainty',{mode:'stochastic',riskWeight:1}],['static_budget','budgeted',{mode:'budgeted',gamma:1}],['multistage','multistage',{mode:'multistage'}],['shared_multiperiod','multistage',{mode:'stochastic'}]]){
 const p=JSON.parse(fs.readFileSync(root+'/../datasets/'+file+'.json'));const r=await analyze(h,p,opts);out[name]={status:r.status,objective:r.objective};
}console.log(JSON.stringify(out,null,2));
