"""Independently construct standard splittable CFLP / transport matrices from source numbers; not exported RESCO matrices."""
import json, pathlib, numpy as np
from cbc_compare import solve_matrix,version
p=pathlib.Path(__file__).parent
cases=json.loads((p/'cases.json').read_text()); ref=json.loads((p/'resco-results.json').read_text());out=[]
for c,r in zip(cases,ref):
 a,b,k,f=c['capacity'],c['demand'],c['cost'],c['fixed'];m,n=len(a),len(b);N=m*n+(m if f is not None else 0)
 d=dict(c=np.array(k).ravel().tolist()+(f or []),lo=[0]*N,hi=[min(a[i],b[j]) for i in range(m) for j in range(n)]+([1]*m if f is not None else []),integrality=[0]*(m*n)+([1]*m if f is not None else []),rl=[],ru=[],starts=[0],indices=[],values=[],offset=0)
 def row(vals,lo,hi):
  d['rl'].append(lo);d['ru'].append(hi)
  for j,v in sorted(vals.items()):d['indices'].append(j);d['values'].append(v)
  d['starts'].append(len(d['indices']))
 for j in range(n):row({i*n+j:1 for i in range(m)},b[j],b[j])
 for i in range(m):
  vals={i*n+j:1 for j in range(n)}
  if f is not None:vals[m*n+i]=-a[i]
  row(vals,'-inf',0 if f is not None else a[i])
 z=solve_matrix(d);x=z.pop('x',None);diff=None if x is None else abs(z['objective']-r['objective']);ok=z['cbc_status']==r['status'] and (x is None or (z['primal_ok'] and diff<=.001))
 out.append(dict(name=c['name'],variables=N,constraints=len(d['rl']),absolute_difference=diff,match=ok,**z));print(c['name'],z['cbc_status'],z.get('objective'),diff,ok,flush=True)
(p/'independent-results.json').write_text(json.dumps(dict(cbc_version=version().decode(),cases=out),indent=2));assert all(q['match'] for q in out)
