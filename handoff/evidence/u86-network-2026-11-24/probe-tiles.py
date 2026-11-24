from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from io import BytesIO
import hashlib, json, math, time, urllib.request, urllib.error
from PIL import Image

work=Path('/workspace/work/u86-network-2026-11-24')
inputs=json.loads((work/'tile-inputs.json').read_text())
origin='https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site'
tasks=[]
for key,source in inputs['sources'].items():
    base=source['url'].split('/tile/')[0]
    tasks.append({'kind':'metadata','source':key,'url':base+'?f=pjson'})
    for preset in inputs['presets']:
        lat,lon=preset['center'];z=max(source['minZoom'],min(source['maxZoom'],math.floor(preset['zoom'])))
        lat=max(-85.05112878,min(85.05112878,lat));n=2**z
        x=min(n-1,max(0,math.floor((lon+180)/360*n)))
        y=min(n-1,max(0,math.floor((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n)))
        url=source['url'].replace('{z}',str(z)).replace('{y}',str(y)).replace('{x}',str(x))
        tasks.append({'kind':'tile','source':key,'preset':preset['id'],'z':z,'x':x,'y':y,'url':url})

def fetch(task):
    result=dict(task);started=time.monotonic()
    try:
        request=urllib.request.Request(task['url'],headers={'User-Agent':'GEOEASY-QA/1.0','Origin':origin})
        with urllib.request.urlopen(request,timeout=20) as response:
            body=response.read(1048577)
            result.update(status=response.status,contentType=response.headers.get('Content-Type'),corsOrigin=response.headers.get('Access-Control-Allow-Origin'),bytes=len(body),sha256=hashlib.sha256(body).hexdigest())
        assert len(body)<=1048576,'Response exceeded bounded read'
        if task['kind']=='metadata':
            data=json.loads(body)
            result.update(serviceError=data.get('error'),serviceVersion=data.get('currentVersion'),tileFormat=data.get('tileInfo',{}).get('format'),levels=len(data.get('tileInfo',{}).get('lods',[])))
            result['passed']=result['status']==200 and not data.get('error') and bool(data.get('tileInfo'))
        else:
            with Image.open(BytesIO(body)) as image:
                image.load()
                result.update(imageFormat=image.format,width=image.width,height=image.height)
            with Image.open(BytesIO(body)) as image:
                image.verify()
            result['passed']=result['status']==200 and result['width']==256 and result['height']==256 and result['imageFormat'] in ('PNG','JPEG')
    except Exception as error:
        result.update(passed=False,error=type(error).__name__+': '+str(error))
    result['observedRequestMilliseconds']=round((time.monotonic()-started)*1000)
    return result

with ThreadPoolExecutor(max_workers=4) as pool:
    results=list(pool.map(fetch,tasks))
report={'observedAtUTC':datetime.now(timezone.utc).isoformat(),'method':'Cloud urllib HTTPS GET of configured public Esri metadata and one256x256tile per source/preset; Pillow decode/verify; bounded1MiB/read and20s/request;Origin header supplied','limits':'Not a browser,CORS enforcement,phone network,complete map coverage,visual accuracy,real-device FPS/LCP,or final V1 acceptance. Request milliseconds are this Cloud probe only.','requests':len(results),'passed':sum(bool(x['passed']) for x in results),'failed':sum(not x['passed'] for x in results),'results':results}
(work/'tile-health.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
assert report['requests']==len(inputs['sources'])*(1+len(inputs['presets']))
print(json.dumps({key:report[key] for key in ['observedAtUTC','requests','passed','failed']}))
for item in results:
    if not item['passed']:print(json.dumps(item,ensure_ascii=False))
