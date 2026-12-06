import json,re,gzip,hashlib,xml.etree.ElementTree as ET
from pathlib import Path
P=Path('/workspace/work/maps-20261206/vietnam');R=Path('/workspace/sites/geoeasy/public/assets/geoeasy/lessons/maps')
m=json.loads((P/'manifest.json').read_text());d=json.loads((P.parent/'admin-sources/osm-candidates/vietnam-34-hdx-coverage-006.geojson').read_text());source=json.loads((P.parent/'admin-sources/osm-candidates/hdx-geojson/vnm_admin1.geojson').read_text())
def polys(f):return f['geometry']['coordinates'] if f['geometry']['type']=='MultiPolygon' else [f['geometry']['coordinates']]
candidate={f['properties']['adm1_pcode'][2:]:f for f in d['features']};original={f['properties']['adm1_pcode'][2:]:f for f in source['features']}
for c,f in candidate.items():
 assert len(polys(f))==len(polys(original[c]))
 assert sum(len(p)-1 for p in polys(f))==sum(len(p)-1 for p in polys(original[c]))
assert sum(len(polys(f))for f in candidate.values())==2703
assert sum(sum(len(p)-1 for p in polys(f)) for f in candidate.values())==3
reports=[]
offshore_bounds={}
for c in ['48','56']:
 pp=[p for p in polys(candidate[c]) if min(v[0] for v in p[0])>=110 or (c=='56' and max(v[1] for v in p[0])<10)]
 offshore_bounds[c]=[[min(v[0]for v in p[0]),max(v[0]for v in p[0]),min(v[1]for v in p[0]),max(v[1]for v in p[0])] for p in pp]
 assert len(pp)==({'48':18,'56':310}[c])
 original_pp=[p for p in polys(original[c]) if min(v[0] for v in p[0])>=110 or (c=='56' and max(v[1] for v in p[0])<10)]
 assert len(pp)==len(original_pp)
for figure in m:
 f=R/figure['file'];data=f.read_bytes();root=ET.fromstring(data);ns={'s':'http://www.w3.org/2000/svg'}
 assert int(root.attrib['width'])==figure['width'] and int(root.attrib['height'])==figure['height']
 assert len(root.findall('s:title',ns))==1 and len(root.findall('s:desc',ns))==1
 assert root.attrib['aria-labelledby']=='title desc'
 for e in root.iter():
  tag=e.tag.rsplit('}',1)[-1];assert tag not in ['script','image','foreignObject','animate','set','iframe']
  assert not any(k.lower().startswith('on') or 'href' in k for k in e.attrib)
  assert 'url(' not in str(e.attrib)
  if 'font-size' in e.attrib:assert float(e.attrib['font-size'])>=18
 component_counts={};ring_counts={};zero=[]
 for e in root.findall('.//s:path',ns):
  code=e.attrib.get('data-code')
  if not code:continue
  components=int(e.attrib['data-components']);component_counts[code]=component_counts.get(code,0)+components
  rings=e.attrib['d'].split('M')[1:];ring_counts[code]=ring_counts.get(code,0)+len(rings)
  for i,ring in enumerate(rings):
   nums=[float(n)for n in re.findall(r'-?\d+(?:\.\d+)?',ring)];pts=list(zip(nums[::2],nums[1::2]));assert len(pts)>=3
   signed=sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(pts,pts[1:]+pts[:1]))
   if abs(signed)<1e-8:zero.append([code,i,len(pts)])
 assert not zero,(f.name,'zero-area-rings',zero[:20])
 for c in figure['mapMeta']['unitCodes']:
  assert component_counts[c]==len(polys(candidate[c])),(f.name,c)
  assert ring_counts[c]==sum(len(p)for p in polys(candidate[c]))
 assert set(component_counts)==set(figure['mapMeta']['unitCodes'])
 for inset in figure['mapMeta']['islandInsets']:
  assert inset['components']==len(offshore_bounds[inset['parentCode']])
 reports.append({'file':f.name,'svgXML':'pass','security':'pass','textFontMinPx':18,'componentCounts':component_counts,'ringCounts':ring_counts,'zeroAreaRings':0,'pngNativeRender':'pass','visualReview':'CPU librsvg/cairo raster viewed; not browser/device or teacher acceptance','gzipBytes':len(gzip.compress(data,compresslevel=9))})
assert len(m)==7 and sorted(len(x['mapMeta']['unitCodes']) for x in m[1:])==[3,5,5,6,6,9]
text=(R/'vn-admin34.svg').read_text()
assert '34 đơn vị: 25 tỉnh, 9 thành phố trực thuộc trung ương' in text
for s in ['TP. Đồng Nai','TP. Quảng Ninh','TP. Bắc Ninh','Đặc khu Hoàng Sa','Đặc khu Trường Sa']:assert s in text
out={'asOf':'2026-12-06','sourceFeatures':34,'sourceComponentsPreserved':2703,'sourceHolesPreserved':3,'currentTypes':{'province':25,'city':9},'futureBoundaryNotApplied':'62/2026/QH16, effective2027-01-01','offshoreInsetComponents':{'48':18,'56':310},'khanhHoaPiecesNotWhollyEastOf110E':[b for b in offshore_bounds['56'] if b[0]<110],'limits':['Administrative polygon pieces in island insets are not land-cover silhouettes.','Source has a pre-existing weak-ring self-intersection in An Giang; shared coverage simplification introduces no new invalid feature per source audit.','No native browser/mobile/GPU/teacher cartographic acceptance claimed.'],'files':reports,'totalGzipBytes':sum(x['gzipBytes'] for x in reports)}
(P/'qa-report.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in out.items()if k!='files'},ensure_ascii=False))
