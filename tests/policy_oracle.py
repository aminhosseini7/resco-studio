"""Independent finite enumeration of two-facility policies (no optimizer).
Valid for the bundled one-product, unit yield, zero-cost routes and no-storage
special cases. For budgeted case, unit cost exposure is specified on A's routes.
"""
import json,sys,math,itertools
from pathlib import Path
from functools import lru_cache
root=Path(sys.argv[1]); actual=json.load(open(sys.argv[2]));
def read(n):return json.load(open(root/(n+'.json')))
def prep(p):
 f=p['facilities'];t=p['technologies']; fixed=[r['buildCost'] for r in f]; unit=[r['cost'] for r in t]; cap=[r['capacity'] for r in t];
 assert len(f)==len(t)==2 and all(not r['existing'] and r['fixedCost']==0 for r in f) and not p['storage'] and not p['disposals'];assert all(r['quantity']==1 for r in p['recipes']);assert all(r['cost']==0 and r['loss']==0 and r['capacity']>=100 for r in p['routes']);assert all(r['cost']==0 and r['limit']==100 for r in p['supplies']);assert all(r['capacity']==100 for r in t)
 def investment(old,new):return sum(fixed[i] for i in range(2) if new&(1<<i) and not old&(1<<i))
 def dispatch(mask,d,unit=unit):
  val=0
  for i in sorted(range(2),key=lambda i:unit[i]):
   q=min(d,cap[i]) if mask&(1<<i) else 0;d-=q;val+=q*unit[i]
  return val if d<=1e-10 else math.inf
 return investment,dispatch,unit

def inputs(p):
 periods=[r['id'] for r in p['periods']]; scenarios=[r['id'] for r in p['scenarios']]; prob={r['id']:r['probability'] for r in p['scenarios']}; base={r['period']:r for r in p['demands']}; demand={}
 for s in scenarios:
  for t in periods:
   r=base[t]; overrides=[v['value'] for v in p['overrides'] if v['scenario']==s and v['record']==r['id'] and v['table']=='demands' and v['field']=='quantity'];demand[s,t]=overrides[0] if overrides else r['quantity']
 return periods,scenarios,prob,demand
p=read('uncertainty');inv,disp,unit=prep(p);ts,ss,pr,dem=inputs(p);t=ts[0]; values=[[inv(0,m)+disp(m,dem[s,t]) for s in ss] for m in (1,2,3)];out={'expected':min(sum(pr[s]*v for s,v in zip(ss,cs)) for cs in values),'robust':min(max(cs) for cs in values),'cvar':min(max(cs) for cs in values)} # worst leaf has probability .5; upper tail at default alpha=.95 is its cost
p=read('budgeted');inv,disp,unit=prep(p);dev=[0,0];dev[0]=max(r['costDeviation'] for r in p['routes'] if r['from']=='A' or r['to']=='A');assert all(r['costDeviation']==0 for r in p['routes'] if r['from']=='B' or r['to']=='B');out['static_budget']=min(inv(0,m)+disp(m,p['demands'][0]['quantity'],[unit[0]+dev[0],unit[1]]) for m in (1,2,3))
p=read('multistage');inv,disp,unit=prep(p);ts,ss,pr,dem=inputs(p);hist={(r['scenario'],r['period']):r['history'] for r in p['histories']}
@lru_cache(None)
def recurse(ti,leaves,old):
 if ti==len(ts):return 0
 t=ts[ti];mass=sum(pr[s] for s in leaves);assert len({dem[s,t] for s in leaves})==1;d=dem[leaves[0],t];choices=[]
 for m in range(4):
  if m&old!=old:continue
  cost=mass*(inv(old,m)+disp(m,d))
  if ti+1<len(ts):
   groups={}
   for s in leaves:groups.setdefault(hist[s,ts[ti+1]],[]).append(s)
   cost+=sum(recurse(ti+1,tuple(g),m) for g in groups.values())
  choices.append(cost)
 return min(choices)
out['multistage']=recurse(0,tuple(ss),0)
# Shared deterministic investment trajectory, scenario-adaptive operation.
vals=[]
for masks in itertools.product(range(4),repeat=len(ts)):
 prev=0;v=0
 for t,m in zip(ts,masks):
  if m&prev!=prev:v=math.inf;break
  v+=inv(prev,m)+sum(pr[s]*disp(m,dem[s,t]) for s in ss);prev=m
 vals.append(v)
out['shared_multiperiod']=min(vals)
results=[{'case':k,'enumerated':v,'resco':actual[k]['objective'],'match':actual[k]['status']=='optimal' and abs(v-actual[k]['objective'])<1e-7} for k,v in out.items()]
print(json.dumps(results,indent=2));assert all(r['match'] for r in results)
