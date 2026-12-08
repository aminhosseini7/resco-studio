import json,sys,time
import numpy as np
from scipy.optimize import milp, Bounds, LinearConstraint
from scipy.sparse import csr_matrix
from scipy import __version__
start=time.monotonic(); results=[]
for line in open(sys.argv[1]):
 d=json.loads(line); c=np.array(d['c'],float); A=csr_matrix((d['values'],d['indices'],d['starts']),shape=(len(d['rl']),len(c)))
 r=milp(c,integrality=d['integrality'],bounds=Bounds(np.array(d['lo'],float),np.array(d['hi'],float)),constraints=LinearConstraint(A,np.array(d['rl'],float),np.array(d['ru'],float)),options={'mip_rel_gap':0,'time_limit':60})
 expected={7:0,8:2,10:3}.get(d['code']); obj=None if r.fun is None else float(r.fun+d['offset']); diff=None if obj is None or d['objective'] is None else abs(obj-d['objective']); ok=r.status==expected and (diff is None or diff<=max(1e-5,abs(obj)*1e-8));results.append(dict(id=d['id'],label=d['label'],wasm_code=d['code'],scipy_status=r.status,wasm_objective=d['objective'],scipy_objective=obj,absolute_difference=diff,match=bool(ok)))
print(json.dumps({'scipy':__version__,'count':len(results),'matches':sum(x['match'] for x in results),'seconds':time.monotonic()-start,'results':results},indent=2))
