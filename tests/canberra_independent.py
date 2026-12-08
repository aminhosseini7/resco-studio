"""Independent reduced MILP from bundled weather CSV and raw case data.
No RESCO matrices or functions used to construct this model. Curtailment is
eliminated algebraically (generation <= available capacity), all other physical
constraints are modeled explicitly. Compare to newly generated browser-engine results.
"""
import csv,json,sys,math
from pathlib import Path
from cbc_compare import solve_matrix
case=Path(sys.argv[1]); expected=json.load(open(sys.argv[2])); p=json.load(open(case/'canberra.json')); w=list(csv.DictReader(open(case/'canberra-power.csv')))
assert len(w)==len(p['periods'])==48
assert [r['hour_utc'] for r in w]==[r['id'][1:] for r in p['periods']]
assert all(r['hours']==1 for r in p['periods'])
assert not any(p.get(k) for k in ('links','electrolyzers','synthesis','budget')) and len(p['buses'])==1 and len(p['generators'])==2 and len(p['stores'])==1
pv,wind=p['generators']; batt=p['stores'][0]; assert all(r.get('existing',0)==0 and r.get('variable',0)==0 for r in (pv,wind,batt)); assert batt['initial']==batt['terminal']==0
sun=[float(r['ghi_Wh_m2']) for r in w]; speeds=[float(r['wind10m_m_s'])*8**.14 for r in w]; assert max(abs(a-b) for a,b in zip(sun,pv['irradiance']))<1e-9;assert max(abs(a-b) for a,b in zip(speeds,wind['windSpeed']))<1e-9
sa=[min(1,v*pv['performanceRatio']/1000) for v in sun]; ci,ra,co=[wind[k] for k in ('cutIn','rated','cutOut')]; wa=[0 if v<ci or v>=co else 1 if v>=ra else (v**3-ci**3)/(ra**3-ci**3) for v in speeds]
results=[]
for e in expected:
 factor=e['demandMultiplier']; d={k:[] for k in ('c','lo','hi','rl','ru','indices','values','integrality')};d['starts']=[0];d['offset']=0
 def var(upper,cost=0,integer=0):
  j=len(d['c']);d['c'].append(cost);d['lo'].append(0);d['hi'].append(upper);d['integrality'].append(integer);return j
 def row(a,l,u):
  d['rl'].append(l);d['ru'].append(u)
  for j,v in sorted(a.items()):
   if v:d['indices'].append(j);d['values'].append(v)
  d['starts'].append(len(d['indices']))
 def le(a,b):row(a,'-inf',b)
 def eq(a,b):row(a,b,b)
 P,W,B=[var(r['maxNew'],r['capex']) for r in (pv,wind,batt)];le({P:pv.get('haPerMW',0),W:wind.get('haPerMW',0)},p['buses'][0]['landHa']); prev=None
 for t in range(48):
  s=var(sa[t]*pv['maxNew']);v=var(wa[t]*wind['maxNew']);c=var(batt['chargeRate']);q=var(batt['dischargeRate']);i=var(batt['maxNew']);u=var(1,integer=1)
  le({s:1,P:-sa[t]},0);le({v:1,W:-wa[t]},0);le({i:1,B:-1},0);le({c:1,u:-batt['chargeRate']},0);le({q:1,u:batt['dischargeRate']},batt['dischargeRate']);eq({s:1,v:1,c:-1,q:1},p['buses'][0]['electricity'][t]*factor)
  a={i:1,c:-batt['etaIn'],q:1/batt['etaOut']};
  if prev is not None:a[prev]=-(1-batt['lossPerHour'])
  eq(a,0);prev=i
 r=solve_matrix(d);x=r.pop('x'); diff=abs(r['objective']-e['objective']); capacities=[x[j] for j in (P,W,B)]; cd=max(abs(a-b['capacity']) for a,b in zip(capacities,e['capacities']));ok=r['cbc_status']=='optimal' and r['primal_ok'] and diff<0.01 and cd<1e-6
 results.append(dict(factor=factor,variables=len(d['c']),constraints=len(d['rl']),wasm_objective=e['objective'],cbc_capacity=capacities,absolute_difference=diff,max_capacity_difference=cd,match=ok,**r))
print(json.dumps(results,indent=2));assert all(r['match'] for r in results)
