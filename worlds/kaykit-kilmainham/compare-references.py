"""Compare display image statistics to reference photographs, not physical luminance."""
import json, pathlib, argparse, math
import numpy as np
from PIL import Image
ap=argparse.ArgumentParser();ap.add_argument('--results',default='kd-results');ap.add_argument('--baseline',help='previous metrics.json from identical benchmark harness');args=ap.parse_args()
root=pathlib.Path(args.results)
manifest=json.loads((root/'manifest.json').read_text()); run=json.loads((root/'metrics.json').read_text())
def stats(path):
    with Image.open(path) as im:
        a=np.asarray(im.convert('RGB').resize((320,240),Image.Resampling.BILINEAR),dtype=float)/255
    a=np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); y=a@np.array([.2126,.7152,.0722])
    v=np.sort(y.flatten()); q=lambda p:float(v[int(p*(len(v)-1))])
    tiles=[float(y[(i*240+2)//3:((i+1)*240+2)//3,(j*320+2)//3:((j+1)*320+2)//3].mean()) for i in range(3) for j in range(3)]
    return dict(mean=float(y.mean()),p05=q(.05),p50=q(.5),p95=q(.95),displayContrastStops=math.log2((q(.95)+1e-4)/(q(.05)+1e-4)),shadowFraction=float((y<.01).mean()),nearWhiteFraction=float((y>.98).mean()),edgeEnergy=float((np.abs(np.diff(y,axis=0)).sum()+np.abs(np.diff(y,axis=1)).sum())/(2*320*240-320-240)),warmCoolIndex=float((a[:,:,0]-a[:,:,2]).mean()),tiles=tiles)
keys=['mean','p05','p50','p95','displayContrastStops','shadowFraction','nearWhiteFraction','edgeEnergy','warmCoolIndex']
def delta(a,b):return {k:a[k]-b[k] for k in keys}|{'tiles':[x-y for x,y in zip(a['tiles'],b['tiles'])]}
def key(row):s=row['state'];return (s['station'],s['mode'],s['seconds'])
previous={}
if args.baseline:
    previous={key(r):r for r in json.loads(pathlib.Path(args.baseline).read_text())['rows']}
out=[]
for ref in manifest['references']:
    photo=stats(root/'references'/(ref['id']+'.jpg'))
    for row in run['rows']:
        s=row['state']
        if s['station']!=ref['id']:continue
        frame=root/(s['station']+'-'+s['mode']+'-'+format(s['seconds'],'g')+'.png')
        render=stats(frame)
        record=dict(station=ref['id'],weather=s['mode'],seconds=s['seconds'],preferred=ref['weather']==s['mode'] and ref['seconds']==s['seconds'],photo=photo,render=render,delta=delta(render,photo),asset_state=s['assets'])
        old=previous.get(key(row))
        if old:
            fields=['camera','gentle','assets','exposure']
            record['baseline_comparable']=all(old['state'].get(f)==s.get(f) for f in fields)
            record['baseline_delta']=delta(row['metrics'],old['metrics']) if record['baseline_comparable'] else None
        out.append(record)
(root/'photo-comparison.json').write_text(json.dumps({'limitations':'Display-only metrics; photo exposure, viewpoint, color grade and geometry differ; no universal scalar score or lux claim. Reference and screenshot resized with same method. Baseline delta uses the browser metric method for both revisions.','rows':out},indent=2))
print(len(out),'comparisons')
