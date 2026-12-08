import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
const root=process.argv[2]; const m=pathToFileURL(root+'/').href;
const {loadEngine,analyze}=await import(m+'optimizer.mjs'); const {solveEnergy}=await import(m+'energy-model.mjs');
const h=await loadEngine(); const read=(p)=>JSON.parse(fs.readFileSync(root+'/../datasets/'+p));
for(const p of fs.readdirSync(root+'/../datasets').filter(x=>x.endsWith('.json'))){const r=await analyze(h,read(p)); console.log(p,r.status,r.objective,r.gap);}
for(const p of ['solar-battery','wind-line','hydrogen','ammonia','canberra']){const r=solveEnergy(h,read('energy/'+p+'.json')); console.log(p,r.status,r.objective,r.gap);}
for(const [p,mode,opts] of [['budgeted','budgeted',{}],['uncertainty','stochastic',{}],['multistage','multistage',{}],['uncertainty','robust',{}],['pareto','pareto',{}],['uncertainty','stochastic',{riskWeight:1}],['disruption','scenarios',{}],['pareto','lexicographic',{}]]){const r=await analyze(h,read(p+'.json'),{mode,...opts}); console.log(p,mode,JSON.stringify(opts),r.status,r.objective,r.gap,JSON.stringify(r.points?.map(x=>[x.cost,x.emissions])??null));}
