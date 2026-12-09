"""Run release-specific regressions against the exact v2.0.4 runtime."""
from pathlib import Path
import subprocess,sys
root=Path(__file__).resolve().parents[2]; here=Path(__file__).resolve().parent
base=root/'tools/resco/v2.0.4/src'; prev=root/'tests/previous'; tests=root/'tests'
checks=[(prev,n) for n in ['scientific-regression','analytical','edge','random']]+[(here,n) for n in ['engine-test','ui-smoke','worker-reliability','offline-test']]+[(tests,n) for n in ['annual-weather','published-examples','data-hub','gis','risk-lab','research-record','local-wasm']]
for folder,name in checks:
    target=base.parent if name=='offline-test' else base
    p=subprocess.run(['node',str(folder/(name+'.mjs')),str(target)],cwd=root,capture_output=True,text=True,timeout=120)
    if p.returncode:
        print(p.stdout,p.stderr,flush=True);raise SystemExit('FAIL '+name)
    if name=='scientific-regression' and p.stdout.strip()!=(prev/'regression.txt').read_text(encoding='utf-8').strip():raise SystemExit('Reference output differs')
    print('PASS: '+name,flush=True)
    if name=='offline-test':print(p.stdout,end='',flush=True)
print('All 15 release-specific portable test groups passed; real browser and deployment are separate.',flush=True)
