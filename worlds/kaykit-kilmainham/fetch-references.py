import json, pathlib, hashlib, shutil
root=pathlib.Path(__file__).parent
m=json.loads((root/'reference-manifest.json').read_text())
out=pathlib.Path('kd-results/references');out.mkdir(parents=True,exist_ok=True)
records=[]
for r in m['references']:
    name=r['id']+'.jpg'
    sources=[root/'references'/name,pathlib.Path('kd-initial/references')/name,out/name]
    src=next((p for p in sources if p.is_file()),None)
    if src is None: raise FileNotFoundError('Verified archive missing '+name+'; obtain original artifact 15377374012')
    data=src.read_bytes()
    assert data[:2]==b'\xff\xd8',r['id']
    sha1=hashlib.sha1(data).hexdigest()
    assert sha1==r['sha1'],r['id']
    (out/name).write_bytes(data)
    records.append(dict(r,sha1=sha1,sha256=hashlib.sha256(data).hexdigest(),bytes=len(data)))
(out/'PROVENANCE.json').write_text(json.dumps(records,indent=2))
