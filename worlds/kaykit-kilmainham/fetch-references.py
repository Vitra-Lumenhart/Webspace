import json, pathlib, urllib.request, hashlib
root=pathlib.Path(__file__).parent
m=json.loads((root/'reference-manifest.json').read_text())
out=pathlib.Path('kd-results/references');out.mkdir(parents=True,exist_ok=True)
records=[]
for r in m['references']:
    req=urllib.request.Request(r['image'],headers={'User-Agent':'Vitra-Webspace-Kilmainham-Dynamics/1.0 (public research; GitHub Vitra-Lumenhart/Webspace)'})
    with urllib.request.urlopen(req,timeout=45) as resp: data=resp.read()
    assert data[:2]==b'\xff\xd8',r['id']
    sha1=hashlib.sha1(data).hexdigest()
    if r.get('sha1'): assert sha1==r['sha1'],r['id']
    (out/(r['id']+'.jpg')).write_bytes(data)
    records.append(dict(r,sha1=sha1,sha256=hashlib.sha256(data).hexdigest(),bytes=len(data)))
(out/'PROVENANCE.json').write_text(json.dumps(records,indent=2))
