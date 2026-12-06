import json
from pathlib import Path
root=Path('/workspace/sites/geoeasy');work=Path('/workspace/work/maps-20261206')
r=json.loads((root/'src/content/lessonIllustrations.json').read_text());admin=json.loads((root/'src/content/vietnamAdministrativeUnits.json').read_text())
ids={'global-world-continents':'map-world-continents','global-europe-locator':'map-europe-location','global-asia-locator':'map-asia-location','global-africa-locator':'map-africa-location','global-north-america-locator':'map-north-america-location','global-south-america-locator':'map-south-america-location','global-oceania-locator':'map-oceania-location','global-antarctica-locator':'map-antarctica-location'}
figures=[x for x in r['figures'] if x['kind']!='map']
for f in json.loads((work/'global/manifest.json').read_text())+json.loads((work/'vietnam/manifest.json').read_text()):
 f['id']=ids.get(f['id'],f['id']);f.pop('file',None);f['scientificNote']=' '.join(f['scientificNote'].split())
 if f['mapMeta']['adminLevel']=='province':
  f['scientificNote']+=' Lưới độ dùng định vị; không dùng một tỉ lệ khoảng cách cố định cho toàn hình.'
  for src in f['mapMeta']['sources']:
   if src['title'].startswith('Nghị quyết 202/2025'):src['title']='Nghị quyết 202/2025/QH15: sắp xếp cấp tỉnh năm 2025'
  for u in admin['units']:
   if c:=u.get('typeChange'):f['mapMeta']['sources'].append({'title':f"Nghị quyết {c['instrument']}: {u['legalName']}",'url':c['textUrl']})
  if f['id']=='map-vn-admin34':f['mapMeta']['administrativeReference']={'asOf':admin['asOf'],'unitCount':admin['unitCount'],'provinceCount':admin['provinceCount'],'cityCount':admin['cityCount'],'units':[{'code':u['code'],'name':u['legalName'],'previousNames':u['oldProvinces']} for u in admin['units']]}
 figures.append(f)
placements=[x for x in r['placements'] if not x['figureId'].startswith('map-')]
for x in json.loads((work/'map-placements-core.json').read_text()):x['figureId']=x.pop('mapId');placements.append(x)
r.update(figures=figures,placements=placements);(root/'src/content/lessonIllustrations.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n')
print('maps',sum(f['kind']=='map' for f in figures),'placements',sum(x['figureId'].startswith('map-') for x in placements))
