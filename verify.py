"""Verify release candidate and run portable regression checks. No live API/browser required."""
from pathlib import Path
import hashlib, json, subprocess, sys, shutil
root=Path(__file__).resolve().parent
manifest=json.loads((root/'PACKAGE-MANIFEST.json').read_text(encoding='utf-8'))
for name, expected in manifest['files'].items():
    p=root/name
    if not p.is_file() or hashlib.sha256(p.read_bytes()).hexdigest()!=expected:
        raise SystemExit(f'Checksum mismatch: {name}')
print(f"PASS: {len(manifest['files'])} packaged files",flush=True)
if '--hash-only' in sys.argv:sys.exit(0)
if not shutil.which('node'):raise SystemExit('Node.js 22 is needed to run tests.')
base=root/'tools/resco/src-2.0.2'
prev=root/'tests/previous';current=root/'tests/current'
checks=[(prev,n) for n in ['scientific-regression','analytical','edge','random']]+[(current,n) for n in ['engine-test','ui-smoke','sw-test']]+[(root/'tests',n) for n in ['annual-weather','published-examples','data-hub','gis','risk-lab','research-record','worker-reliability','local-wasm']]
for folder,name in checks:
    target=base.parent if name=='sw-test' else base
    result=subprocess.run(['node',str(folder/(name+'.mjs')),str(target)],cwd=root,capture_output=True,text=True)
    if result.returncode:
        print(result.stdout,result.stderr);raise SystemExit(f'FAIL {name}')
    if name=='scientific-regression' and result.stdout.strip()!=(prev/'regression.txt').read_text(encoding='utf-8').strip():raise SystemExit('Reference regression output differs.')
    print('PASS:',name,flush=True)
print('All portable checks passed. Browser, live API and production deployment are NOT covered.')

subprocess.run([sys.executable,str(root/"tests/release-2.0.4/run.py")],cwd=root,check=True)
