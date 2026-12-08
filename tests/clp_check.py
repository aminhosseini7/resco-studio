"""Confirm unconstrained unbounded LP with native COIN-OR CLP C interface."""
import ctypes as C, ctypes.util,json,sys
from cbc_compare import P,I,D,S,IP,DP
lib=C.CDLL(ctypes.util.find_library('Clp') or 'libClp.so.1')
def bind(name,ret,*args):
 f=getattr(lib,'Clp_'+name);f.restype=ret;f.argtypes=list(args);return f
new=bind('newModel',P);delete=bind('deleteModel',None,P);version=bind('Version',S)
load=bind('loadProblem',None,P,I,I,IP,IP,DP,DP,DP,DP,DP,DP,DP)
log=bind('setLogLevel',None,P,I); run=bind('initialPrimalSolve',I,P); stat=bind('isProvenDualInfeasible',I,P); opt=bind('isProvenOptimal',I,P); inf=bind('isProvenPrimalInfeasible',I,P)
m=new()
try:
 starts=(I*2)(0,0); ix=(I*1)(0); v=(D*1)(0); lo=(D*1)(0); hi=(D*1)(1e100); c=(D*1)(-1)
 load(m,1,0,starts,ix,v,lo,hi,c,None,None,None);log(m,0);run(m)
 result={'clp_version':version().decode(),'model':'minimize -x, x>=0, no rows','dual_infeasible':bool(stat(m)),'optimal':bool(opt(m)),'primal_infeasible':bool(inf(m)),'analytic_certificate':'x=t for t>=0, objective -t tends to negative infinity'}
 print(json.dumps(result,indent=2));assert result['dual_infeasible'] and not result['primal_infeasible']
finally:delete(m)
