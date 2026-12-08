"""Verify the packaged files and re-run portable Node checks. No network required."""
from pathlib import Path
import hashlib, json, subprocess, sys, shutil
root = Path(__file__).resolve().parent
manifest = json.loads((root/'PACKAGE-MANIFEST.json').read_text(encoding='utf-8'))
for name, expected in manifest['files'].items():
    p = root/name
    if not p.is_file() or hashlib.sha256(p.read_bytes()).hexdigest() != expected:
        raise SystemExit(f'Checksum mismatch: {name}')
print(f"PASS: {len(manifest['files'])} packaged files", flush=True)
if '--hash-only' in sys.argv:
    raise SystemExit(0)
if not shutil.which('node'):
    raise SystemExit('Node.js 22 is needed for the tests (not for normal browser use).')
base = root/'tools/resco/src-1.5.3'
prev = root/'tests/previous'
for name in ['scientific-regression','analytical','edge','random','engine-test','ui-smoke','sw-test']:
    target = base.parent if name == 'sw-test' else base
    result = subprocess.run(['node', str(prev/(name+'.mjs')), str(target)], cwd=root, capture_output=True, text=True, check=True)
    if name == 'scientific-regression' and result.stdout.strip() != (prev/'regression.txt').read_text(encoding='utf-8').strip():
        raise SystemExit('Reference regression output differs; inspect results.')
    if name == 'edge' and '"pass": false' in result.stdout:
        raise SystemExit('Edge test failure')
    print('PASS:',name,flush=True)
print('All portable checks passed. Browser and public deployment are NOT covered.')
