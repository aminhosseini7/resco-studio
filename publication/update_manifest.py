"""Recompute release package inventory after approved edits; review diffs before committing."""
from pathlib import Path
import hashlib, json
root=Path(__file__).resolve().parents[1]
manifest=root/'PACKAGE-MANIFEST.json'
old=json.loads(manifest.read_text(encoding='utf-8'))
files={}
for p in sorted(root.rglob('*')):
    rel=p.relative_to(root)
    if not p.is_file() or p==manifest or any(part in {'.git','__pycache__','.venv','local-results'} for part in rel.parts):
        continue
    if p.name in {'.DS_Store','Thumbs.db','.env'} or p.name.startswith('.env.') or p.suffix=='.pyc':
        continue
    if p.is_symlink():
        raise SystemExit(f'Refusing symlink {rel}')
    files[rel.as_posix()]=hashlib.sha256(p.read_bytes()).hexdigest()
old['files']=files
manifest.write_text(json.dumps(old,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'Updated manifest: {len(files)} files')
