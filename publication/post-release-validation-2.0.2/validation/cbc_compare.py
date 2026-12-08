"""Solve exported RESCO matrices with COIN-OR CBC, independently of HiGHS.
Linux: install coinor-libcbc3, Python numpy/scipy. C interface uses 32-bit CoinBigIndex (Debian build).
"""
import ctypes as C, ctypes.util, json, sys, time
import numpy as np
from scipy.sparse import csr_matrix
lib=C.CDLL(ctypes.util.find_library('CbcSolver') or 'libCbcSolver.so.3')
P=C.c_void_p; I=C.c_int; D=C.c_double; S=C.c_char_p
IP=C.POINTER(I); DP=C.POINTER(D)
def bind(name,ret,*args):
 f=getattr(lib,'Cbc_'+name); f.restype=ret; f.argtypes=list(args); return f
new=bind('newModel',P); delete=bind('deleteModel',None,P); version=bind('getVersion',S)
load=bind('loadProblem',None,P,I,I,IP,IP,DP,DP,DP,DP,DP,DP)
integer=bind('setInteger',None,P,I); log=bind('setLogLevel',None,P,I)
param=bind('setParameter',None,P,S,S); sense=bind('setObjSense',None,P,D)
solve=bind('solve',I,P); obj=bind('getObjValue',D,P); solution=bind('getColSolution',DP,P)
optimal=bind('isProvenOptimal',I,P); infeasible=bind('isProvenInfeasible',I,P); unbounded=bind('isContinuousUnbounded',I,P)
status=bind('status',I,P); secondary=bind('secondaryStatus',I,P)
setgap=bind('setAllowableGap',None,P,D); setfrac=bind('setAllowableFractionGap',None,P,D); timeout=bind('setMaximumSeconds',None,P,D)
def solve_matrix(d):
 c=np.ascontiguousarray(d['c'],dtype=np.float64); n=len(c); m=len(d['rl']); A=csr_matrix((d['values'],d['indices'],d['starts']),shape=(m,n)); A.sum_duplicates(); B=A.tocsc()
 def ints(x): return np.ascontiguousarray(x,dtype=np.int32)
 def doubles(x): return np.ascontiguousarray(np.clip(np.asarray(x,dtype=np.float64),-1e100,1e100))
 st,ix,va=ints(B.indptr),ints(B.indices),doubles(B.data); lo,hi,rl,ru=[doubles(d[k]) for k in ['lo','hi','rl','ru']]; integ=np.asarray(d['integrality'] if d['integrality'] is not None else [0]*n)
 assert np.isin(integ,[0,1]).all()
 def ip(x): return x.ctypes.data_as(IP)
 def dp(x): return x.ctypes.data_as(DP)
 model=new(); t=time.monotonic()
 try:
  load(model,n,m,ip(st),ip(ix),dp(va),dp(lo),dp(hi),dp(c),dp(rl),dp(ru)); sense(model,1)
  for j in np.flatnonzero(integ): integer(model,int(j))
  log(model,0); param(model,b'logLevel',b'0'); param(model,b'slogLevel',b'0'); setgap(model,0); setfrac(model,0); timeout(model,60)
  solve(model)
  opt,inf,unb=optimal(model),infeasible(model),unbounded(model); primary,sec=status(model),secondary(model)
  state='optimal' if opt else 'unbounded' if unb else 'infeasible' if inf else 'other'; result={'cbc_status':state,'primary':primary,'secondary':sec,'flags':[opt,inf,unb],'seconds':time.monotonic()-t}
  if opt:
   x=np.ctypeslib.as_array(solution(model),shape=(n,)).copy(); ax=A@x; offset=d.get('offset',0) or 0; val=float(c@x+offset)
   violations=np.r_[np.maximum(lo-x,0),np.maximum(x-hi,0),np.maximum(rl-ax,0),np.maximum(ax-ru,0)]
   magnitudes=np.r_[np.maximum(abs(lo),abs(x)),np.maximum(abs(hi),abs(x)),np.maximum(abs(rl),abs(ax)),np.maximum(abs(ru),abs(ax))]
   iv=float(np.max(abs(x[integ==1]-np.round(x[integ==1])),initial=0))
   result.update(objective=val,native_objective=float(obj(model)+offset),max_primal_violation=float(np.max(violations,initial=0)),max_integer_violation=iv,primal_ok=bool(np.all(violations<=2e-6+1e-9*magnitudes) and iv<=2e-6),x=x.tolist())
  return result
 finally: delete(model)
if __name__=='__main__':
 results=[]
 for line in open(sys.argv[1]):
  d=json.loads(line); r=solve_matrix(d); r.pop('x',None); expected={7:'optimal',8:'infeasible',10:'unbounded'}[d['code']]; target=d['objective']; diff=None if target is None or 'objective' not in r else abs(r['objective']-target)
  ok=r['cbc_status']==expected and (expected!='optimal' or (diff is not None and diff<=max(1e-5,abs(target)*1e-8) and r['primal_ok']))
  results.append(dict(id=d['id'],label=d['label'],expected=expected,wasm_objective=target,absolute_difference=diff,match=bool(ok),**r))
 out=dict(cbc_version=version().decode(),count=len(results),matches=sum(r['match'] for r in results),results=results)
 with open(sys.argv[2],'w') as f: json.dump(out,f,indent=2,allow_nan=False)
 print('CBC',out['cbc_version'],out['matches'],'/',out['count']); print('Mismatches:',[r for r in results if not r['match']])
