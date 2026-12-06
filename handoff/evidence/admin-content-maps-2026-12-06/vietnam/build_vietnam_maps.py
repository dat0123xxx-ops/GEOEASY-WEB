"""Licensed generalized provincial teaching maps; no fabricated maritime lines."""
import json, math, gzip, hashlib, html, re
from pathlib import Path
WORK=Path('/workspace/work/maps-20261206/vietnam')
ROOT=Path('/workspace/sites/geoeasy')
OUT=ROOT/'public/assets/geoeasy/lessons/maps'
MAN=json.loads((WORK.parent/'admin-sources/manifest.json').read_text())
AUD=json.loads((WORK.parent/'map-audit.json').read_text())
SRC=WORK.parent/'admin-sources/osm-candidates/vietnam-34-hdx-coverage-006.geojson'
DATA=json.loads(SRC.read_text())
UNITS={u['code']:u for u in MAN['units']}
FEATURES={f['properties']['adm1_pcode'][2:]:f for f in DATA['features']}
REGIONS=AUD['regionsAsNamedInTextbook2026']
COLORS=['#cdb26c','#87a3af','#be806e','#89a58e','#ce9b70','#9c9bb5']
CODE_REGION={}
for i,r in enumerate(REGIONS):
 for name in r['units']:
  for code,u in UNITS.items():
   if u['name'].replace('Hoà','Hòa').replace('Hoá','Hóa')==name.replace('Thành phố ','').replace('Hoà','Hòa').replace('Hoá','Hóa'):
    CODE_REGION[code]=i
assert len(CODE_REGION)==34
INK='#232421'; WATER='#eceee9'; PAPER='#f1f0e8'

def polys(f):
 g=f['geometry']; return g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]

def area(ring):
 return abs(sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(ring,ring[1:])))

def bounds(pp):
 pts=[xy for poly in pp for ring in poly for xy in ring]
 return [min(p[0] for p in pts),max(p[0] for p in pts),min(p[1] for p in pts),max(p[1] for p in pts)]

def proj(box,rect):
 a,b,c,d=box;x,y,w,h=rect; cf=math.cos(math.radians(16));s=min(w/((b-a)*cf),h/(d-c));px=x+(w-(b-a)*cf*s)/2;py=y+(h-(d-c)*s)/2
 return lambda lon,lat:(px+(lon-a)*cf*s,py+(d-lat)*s)

def fmt(v):return f'{v:.3f}'.rstrip('0').rstrip('.')
def path(pp,P):
 parts=[]
 for poly in pp:
  for ring in poly:
   xy=[P(*p) for p in ring[:-1]]
   decimals=3 if area(xy+[xy[0]])<2 else 1
   def f(v): return f'{v:.{decimals}f}'.rstrip('0').rstrip('.') if decimals else str(round(v))
   parts.append('M'+' '.join(f(v) for v in xy[0])+'L'+' '.join(','.join(f(v) for v in p) for p in xy[1:])+'Z')
 return ''.join(parts)

def text(x,y,s,size=22,weight=400,anchor='start',fill=INK,extra=''):
 return f'<text x="{fmt(x)}" y="{fmt(y)}" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}" fill="{fill}" {extra}>{html.escape(s)}</text>'

def lines(x,y,ss,size=21,gap=28,weight=400):
 return ''.join(text(x,y+i*gap,s,size,weight) for i,s in enumerate(ss))

def rect(x,y,w,h,fill,stroke=INK):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="{stroke}" stroke-width="1"/>'

def grid(box,R,P,step=2):
 a,b,c,d=box;x,y,w,h=R;out=[rect(x,y,w,h,WATER,'#96a9a9')]
 for lon in range(math.ceil(a/step)*step,math.floor(b/step)*step+1,step):
  p=P(lon,c);q=P(lon,d);out.append(f'<path d="M{fmt(p[0])},{fmt(p[1])}L{fmt(q[0])},{fmt(q[1])}" stroke="#b7c8c8" stroke-width=".7"/>');out.append(text(p[0],y+h+24,f'{lon}°Đ',18,anchor='middle',fill='#4c6266'))
 for lat in range(math.ceil(c/step)*step,math.floor(d/step)*step+1,step):
  p=P(a,lat);q=P(b,lat);out.append(f'<path d="M{fmt(p[0])},{fmt(p[1])}L{fmt(q[0])},{fmt(q[1])}" stroke="#b7c8c8" stroke-width=".7"/>');out.append(text(x+6,max(y+22,min(y+h-8,p[1]-5)),f'{lat}°B',18,fill='#4c6266'))
 return ''.join(out)

def shape(code,pp,P,fill,stroke=.9):
 return f'<path data-code="{code}" data-components="{len(pp)}" d="{path(pp,P)}" fill="{fill}" fill-rule="evenodd" stroke="{INK}" stroke-width="{stroke}" stroke-linejoin="round"/>'

def north(x,y):
 return text(x,y-38,'B',22,700,anchor='middle')+f'<path d="M{x},{y-29}L{x-10},{y+1}L{x},{y-6}L{x+10},{y+1}Z" fill="{INK}"/>'

CENTERS={
 '01':(105.40,21.08),'04':(106.10,22.70),'08':(105.12,22.45),'11':(103.07,21.60),'12':(103.12,22.40),'14':(104.10,21.22),'15':(104.55,21.9),'19':(105.8,21.98),'20':(106.62,21.89),'22':(107.35,21.18),'24':(106.28,21.38),'25':(105.17,20.88),'31':(106.64,20.83),'33':(106.14,20.58),'37':(105.83,20.12),'38':(105.20,19.85),'40':(104.90,19.16),'42':(105.86,18.26),'44':(106.64,17.22),'46':(107.55,16.25),'48':(107.88,15.65),'51':(108.10,14.64),'52':(108.40,13.75),'66':(108.55,12.87),'56':(109.0,11.70),'68':(107.82,11.50),'75':(107.10,11.65),'79':(106.73,10.75),'80':(106.0,11.04),'82':(105.63,10.48),'86':(106.13,10.0),'91':(105.1,10.32),'92':(105.69,9.65),'96':(105.15,9.12)}

def in_ring(pt,ring):
 x,y=pt;inside=False
 for a,b in zip(ring,ring[1:]):
  if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]: inside=not inside
 return inside

def interior_label(code):
 poly=max(polys(FEATURES[code]),key=lambda p:area(p[0]))
 def contains(p):return in_ring(p,poly[0]) and not any(in_ring(p,h) for h in poly[1:])
 old=CENTERS[code]
 ring=poly[0];signed=sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(ring,ring[1:]))
 center=(sum((a[0]+b[0])*(a[0]*b[1]-b[0]*a[1]) for a,b in zip(ring,ring[1:]))/(3*signed),sum((a[1]+b[1])*(a[0]*b[1]-b[0]*a[1]) for a,b in zip(ring,ring[1:]))/(3*signed))
 if contains(center):return center
 if contains(old):return old
 b=bounds([poly]);candidates=[(b[0]+(b[1]-b[0])*i/20,b[2]+(b[3]-b[2])*j/20) for i in range(1,20) for j in range(1,20)]
 return min((p for p in candidates if contains(p)),key=lambda p:(p[0]-center[0])**2+(p[1]-center[1])**2)

CENTERS={c:interior_label(c) for c in CENTERS}

def labels(codes,P,size=22):
 out=[]
 for c in codes:
  x,y=P(*CENTERS[c])
  if len(codes)==34 and c=='25': x-=9;y+=10
  if len(codes)==34 and c=='01': x+=8;y+=2
  out.append(text(x,y,c,size,700,anchor='middle',extra=f'stroke="{PAPER}" stroke-width="4" paint-order="stroke"'))
 return ''.join(out)

def partition(codes):
 main={};off={}
 for c in codes:
  pp=polys(FEATURES[c])
  def is_offshore(p): return min(pt[0] for pt in p[0])>=110 or (c=='56' and max(pt[1] for pt in p[0])<10)
  main[c]=[p for p in pp if not is_offshore(p)]
  oo=[p for p in pp if is_offshore(p)]
  assert len(main[c])+len(oo)==len(pp),(c,'polygon-crosses-cut')
  if oo:off[c]=oo
 return main,off

def inset(code,pp,R):
 x,y,w,h=R;b=bounds(pp);pad=.15 if code=='48' else .3;b=[b[0]-pad,b[1]+pad,b[2]-pad,b[3]+pad];P=proj(b,R)
 name='Đặc khu Hoàng Sa' if code=='48' else 'Đặc khu Trường Sa';parent='TP. Đà Nẵng' if code=='48' else 'tỉnh Khánh Hòa'
 title=text(x,y-36,name,24,700)+text(x,y-11,parent,20)
 return title+grid(b,R,P,1 if code=='48' else 2)+shape(code,pp,P,COLORS[3],.8)+north(x+w-25,y+60)+lines(x,y+h+52,['Ô riêng; không cùng tỉ lệ','với khung chính.'],18,23)

def footer(W,H):
 return lines(45,H-88,['Địa giới: GSO / OCHA COD-AB v02 · CC BY-IGO 3.0. GEOEASY giản lược và cập nhật tên.',
 'Địa giới 2025; tên đối chiếu văn bản đến 06/12/2026. Bản đồ học tập, không xác nhận ranh giới pháp lí.',
 'Chiếu trụ cách đều, vĩ tuyến chuẩn 16°B; lưới độ dùng định vị. Không đo theo một tỉ lệ cố định.'],18,27)

def svg(title,desc,body,W,H):
 return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc"><title id="title">{html.escape(title)}</title><desc id="desc">{html.escape(desc)}</desc><rect width="{W}" height="{H}" fill="{PAPER}"/><g font-family="DejaVu Sans,Arial,sans-serif">{body}</g></svg>'

def country():
 W,H=1600,1450;codes=sorted(UNITS);main,off=partition(codes);R=(55,165,700,1120);box=[101.8,110.0,7.7,23.7];P=proj(box,R)
 body=text(45,58,'VIỆT NAM · ĐƠN VỊ HÀNH CHÍNH CẤP TỈNH',34,700)+text(45,103,'Sau sắp xếp 2025 · tên hiện hành đối chiếu đến 06/12/2026',23)
 body+=grid(box,R,P)+''.join(shape(c,main[c],P,COLORS[CODE_REGION[c]]) for c in codes)+labels(codes,P,18)+north(705,231)
 body+=text(620,215,'TRUNG QUỐC',21,anchor='middle',fill='#59625e')+text(310,530,'LÀO',24,anchor='middle',fill='#59625e')+text(275,1000,'CAM-PU-CHIA',22,anchor='middle',fill='#59625e')+text(680,860,'BIỂN',24,anchor='middle',fill='#617d85')+text(680,892,'ĐÔNG',24,anchor='middle',fill='#617d85')
 body+=text(810,160,'34 đơn vị: 25 tỉnh, 9 thành phố trực thuộc trung ương',24,700)+text(810,197,'Số trong bản đồ là mã đơn vị cấp tỉnh; TP. = thành phố.',20)
 for i,c in enumerate(codes):
  col=i//17;row=i%17;x=810+col*385;y=242+row*29;u=UNITS[c];name=('TP. ' if u['type']=='city' else '')+u['name'].replace('Thành phố ','')
  body+=rect(x,y-17,17,17,COLORS[CODE_REGION[c]],'none')+text(x+25,y,f'{c}  {name}',20,700 if u['type']=='city' else 400)
 body+=text(810,775,'Màu nền phân biệt sáu vùng trong bài học SGK.',20)+text(810,805,'Viền: địa giới cấp tỉnh. Nền trống: ngoài phạm vi biểu diễn.',18)
 body+=inset('48',off['48'],(810,895,350,290))+inset('56',off['56'],(1200,895,350,290))
 body+=text(810,1285,'Ô đảo: mảnh địa giới từ nguồn; không biểu thị diện tích đất nổi.',18)
 body+=footer(W,H)
 return svg('Các đơn vị hành chính cấp tỉnh Việt Nam', 'Bản đồ 34 đơn vị cấp tỉnh sau sáp nhập, tên hiện hành đến ngày 6 tháng 12 năm 2026; kèm hai ô Hoàng Sa và Trường Sa.',body,W,H),W,H,codes,off

def region(idx):
 r=REGIONS[idx];codes=sorted(c for c,i in CODE_REGION.items() if i==idx);main,off=partition(codes);pp=[p for v in main.values() for p in v];b=bounds(pp);pad=.25;b=[b[0]-pad,b[1]+pad,b[2]-pad,b[3]+pad]
 # Selected polygons only: no false coastal/admin membership inherited from old 63-province maps.
 W,H=(1600,1350) if off else (1200,1000);R=(55,170,730,930) if off else (55,170,730,660);P=proj(b,R)
 title=r['title'];body=text(45,58,title.upper(),31,700)+text(45,100,f'{len(codes)} đơn vị cấp tỉnh · phạm vi bài học SGK 2026 · tên đối chiếu 06/12/2026',21)
 body+=grid(b,R,P,1)+''.join(shape(c,main[c],P,COLORS[idx]) for c in codes)+labels(codes,P,24)+north(745,233)
 body+=text(830,190,'ĐƠN VỊ THUỘC VÙNG',23,700)
 for i,c in enumerate(codes):
  u=UNITS[c];name=('TP. ' if u['type']=='city' else '')+u['name'].replace('Thành phố ','');body+=text(830,237+i*36,f'{c}  {name}',22,700 if u['type']=='city' else 400)
 y=275+len(codes)*36
 body+=rect(830,y,23,18,COLORS[idx],'none')+text(866,y+17,'Phạm vi vùng trong bài học',20)+lines(830,y+65,['Đường viền: địa giới cấp tỉnh.','Số: mã đơn vị cấp tỉnh.','B: hướng Bắc.'],20,29)
 if off:
  body+=inset('48',off['48'],(830,820,320,220))+inset('56',off['56'],(1220,820,320,220))
  body+=text(830,1140,'Hoàng Sa thuộc TP. Đà Nẵng; Trường Sa thuộc tỉnh Khánh Hòa.',19)
 else:
  body+=lines(830,y+190,['Chỉ tô các đơn vị thuộc vùng;','Nền trống: ngoài phạm vi.','Mở ảnh lớn để đọc mã và tên.'],19,28)
 body+=footer(W,H)
 return svg(f'Phạm vi {title}',f'Bản đồ {len(codes)} đơn vị cấp tỉnh của {title} sau sáp nhập; có mã và tên hiện hành.',body,W,H),W,H,codes,off

figures=[];reports=[]
for ix in range(7):
 if ix==0:result=country();name='vn-admin34';mid='map-vn-admin34';title='Các đơn vị hành chính cấp tỉnh Việt Nam';scope='Toàn quốc';obs='Tìm mã và tên đơn vị nơi em sống; nhận xét vị trí so với biển và các đơn vị kế cận.'
 else:
  r=REGIONS[ix-1];result=region(ix-1);name='vn-region-'+r['key'];mid='map-'+name;title=r['title'];scope=title;obs=r['observation']
 content,W,H,codes,off=result;filename=name+'.svg';data=content.encode();(OUT/filename).write_bytes(data)
 caption=f'{title}: địa giới sau sắp xếp 2025, tên đơn vị đối chiếu đến ngày 06/12/2026.'
 note='Lược đồ học tập giản lược từ dữ liệu GSO/OCHA, không xác nhận độ chính xác pháp lí của địa giới. Màu vùng theo phạm vi bài học SGK 2026, không biểu thị mức phát triển. Nền trống nằm ngoài phạm vi biểu diễn; không phân biệt đất và biển ở phần này. '
 if off: note+=' Các ô đảo thể hiện mảnh địa giới của dữ liệu nguồn, không biểu thị diện tích đất nổi; không cùng tỉ lệ với khung chính.'
 if ix in [0,1,2]: note+=' Chưa áp dụng điều chỉnh Hà Nội–Phú Thọ có hiệu lực ngày 01/01/2027.'
 figures.append({'id':mid,'file':filename,'src':'/assets/geoeasy/lessons/maps/'+filename,'width':W,'height':H,'title':title,'alt':f'Lược đồ {scope} sau sáp nhập với {len(codes)} đơn vị cấp tỉnh có mã và tên, lưới kinh vĩ tuyến, chú giải và hướng Bắc.','caption':caption,'observation':obs,'scientificNote':note,'kind':'map','reviewStatus':'in_review','credit':{'author':'GEOEASY · GSO / OCHA ROAP / OCHA FIS / HDX','label':'Viet Nam COD-AB v02','url':MAN['sources']['hdx']['url'],'license':'CC BY-IGO 3.0','licenseUrl':MAN['sources']['hdx']['license']['url'],'changes':'Giản lược đường nét đồng bộ giữa các tỉnh, đổi phép chiếu và màu, thêm mã/tên hiện hành, lưới tọa độ và ô đảo. Không hàm ý các tổ chức nguồn thẩm định GEOEASY.'},'mapMeta':{'projection':'Equirectangular, standard parallel 16°N; north up','dataAsOf':'2026-12-06','scope':scope,'adminLevel':'province','sources':[{'title':MAN['sources']['hdx']['title'],'url':MAN['sources']['hdx']['url'],'license':'CC BY-IGO 3.0','licenseUrl':MAN['sources']['hdx']['license']['url'],'retrievedAt':'2026-12-06'},{'title':'Bản đồ hành chính Việt Nam, cập nhật tháng 10/2026 (nguồn đối chiếu)','url':MAN['sources']['officialMap']['url']},{'title':'Nghị quyết 202/2025/QH15 và các thay đổi có hiệu lực đến 06/12/2026','url':MAN['sources']['resolution202']['url']}],'unitCodes':codes,'geometryDate':'2025-09-25','north':'Up; latitude increases upward','scaleNote':'Graticule in degrees; no fixed distance or area scale; inset scales differ','simplification':'GEOS coverage simplification 0.006 degrees, shared edges; retain all source polygon components and holes; projected coordinates rounded to 0.1 SVG pixel; rings below 1 px² use 0.001 SVG pixel','islandInsets':[{'parentCode':c,'components':len(pp)} for c,pp in off.items()],'futureBoundaryEffectiveDate':'2027-01-01'}})
 reports.append({'file':filename,'bytes':len(data),'gzipBytes':len(gzip.compress(data,compresslevel=9)),'sha256':hashlib.sha256(data).hexdigest(),'width':W,'height':H,'unitCodes':codes,'components':sum(len(polys(FEATURES[c])) for c in codes),'holes':sum(sum(len(p)-1 for p in polys(FEATURES[c])) for c in codes),'offshoreComponents':{c:len(pp) for c,pp in off.items()}})
(WORK/'manifest.json').write_text(json.dumps(figures,ensure_ascii=False,indent=2)+'\n');(WORK/'asset-report.json').write_text(json.dumps({'sourceFile':str(SRC),'sourceSHA256':hashlib.sha256(SRC.read_bytes()).hexdigest(),'files':reports,'totalBytes':sum(x['bytes'] for x in reports),'totalGzipBytes':sum(x['gzipBytes'] for x in reports)},ensure_ascii=False,indent=2)+'\n')
print('FILES',len(reports),'RAW',sum(x['bytes'] for x in reports),'GZIP',sum(x['gzipBytes'] for x in reports))
for r in reports:print(r['file'],r['gzipBytes'])
