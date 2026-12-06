import json, math, gzip, hashlib, html, ctypes as c, ctypes.util
from pathlib import Path
BASE=Path('/workspace/sites/geoeasy')
OUT=BASE/'public/assets/geoeasy/lessons/maps'
WORK=Path('/workspace/work/maps-20261206/global')
DATA=json.loads((BASE/'src/content/data/earth-geography.json').read_text())
LAND=DATA['land']
SOURCE='https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/'
RAW='https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson'
TERMS='https://www.naturalearthdata.com/about/terms-of-use/'
COLORS={'ink':'#172d38','paper':'#f8f7f2','land':'#e2d8b9','water':'#dceef4','coast':'#78705c','grid':'#7793a2','amber':'#a35019','red':'#b1252c'}
W,H=1000,800

def esc(s): return html.escape(str(s))
def num(x): return f'{x:.1f}'.rstrip('0').rstrip('.')
def dpath(points,closed=False):
 return ('M'+'L'.join(num(x)+','+num(y) for x,y in points)+('Z' if closed else '')) if points else ''
def text(x,y,s,cls='',size=22,anchor='middle',fill=None):
 return f'<text x="{num(x)}" y="{num(y)}" font-size="{size}" text-anchor="{anchor}"'+(f' class="{cls}"' if cls else '')+(f' fill="{fill}"' if fill else '')+f'>{esc(s)}</text>'
def multiline(x,y,ss,size=22,fill=None): return ''.join(text(x,y+i*(size+5),s,'ocean' if fill else '',size,fill=fill) for i,s in enumerate(ss.split('|')))
def simplify(p,tol=.45):
 if len(p)<3:return p
 # Douglas-Peucker in display pixels. Result remains well below source resolution.
 a,b=p[0],p[-1];vx,vy=b[0]-a[0],b[1]-a[1];vv=vx*vx+vy*vy
 best,idx=0,0
 for i,q in enumerate(p[1:-1],1):
  z=max(0,min(1,((q[0]-a[0])*vx+(q[1]-a[1])*vy)/vv)) if vv else 0
  d=(q[0]-a[0]-z*vx)**2+(q[1]-a[1]-z*vy)**2
  if d>best:best,idx=d,i
 return simplify(p[:idx+1],tol)[:-1]+simplify(p[idx:],tol) if best>tol*tol else [a,b]
def clip_poly(p,b):
 # Sutherland-Hodgman against the geographic viewport; no administrative data.
 for axis,value,greater in [(0,b[0],True),(0,b[1],False),(1,b[2],True),(1,b[3],False)]:
  if not p:return []
  r=[];a=p[-1];inside=lambda q: q[axis]>=value if greater else q[axis]<=value
  for z in p:
   ai,zi=inside(a),inside(z)
   if ai!=zi:
    t=(value-a[axis])/(z[axis]-a[axis]);q=[a[0]+t*(z[0]-a[0]),a[1]+t*(z[1]-a[1])];q[axis]=value;r.append(q)
   if zi:r.append(z)
   a=z
  p=r
 return p

def clip_line(a,z,b):
 dx,dy=z[0]-a[0],z[1]-a[1];u0,u1=0,1
 for p,q in [(-dx,a[0]-b[0]),(dx,b[1]-a[0]),(-dy,a[1]-b[2]),(dy,b[3]-a[1])]:
  if not p:
   if q<0:return None
  else:
   t=q/p
   if p<0:u0=max(u0,t)
   else:u1=min(u1,t)
   if u0>u1:return None
 return ((a[0]+u0*dx,a[1]+u0*dy),(a[0]+u1*dx,a[1]+u1*dy))
def artificial(a,z): return (abs(a[0])==180 and abs(z[0])==180) or (a[1]==-90 and z[1]==-90)
def coordinate(v,lat=False):
 if not v:return '0°'
 if abs(v)==180 and not lat:return '180°'
 if not lat:v=((v+180)%360)-180
 return f'{abs(v):g}°'+(('B' if v>0 else 'N') if lat else ('Đ' if v>0 else 'T'))
def base(title,desc):
 return [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc"><title id="title">{esc(title)}</title><desc id="desc">{esc(desc)}</desc><style>text{{font-family:DejaVu Sans,Arial,sans-serif;fill:{COLORS["ink"]}}}.label{{font-weight:700;paint-order:stroke;stroke:#f8f7f2;stroke-width:5;stroke-linejoin:round}}.ocean{{fill:#345d75;font-style:italic;paint-order:stroke;stroke:#dceef4;stroke-width:3}}.coast{{fill:none;stroke:{COLORS["coast"]};stroke-width:1;stroke-linejoin:round;stroke-linecap:round}}</style>',f'<rect width="1000" height="800" fill="{COLORS["paper"]}"/>',text(50,47,'GEOEASY · BẢN ĐỒ ĐỊNH VỊ',size=18,anchor='start'),text(50,91,title,size=32,anchor='start'),text(50,122,'Đường bờ khái quát · không thể hiện ranh giới hành chính',size=19,anchor='start')]

def footer(polar=False,world=False):
 a=[];y=695
 a+=[f'<rect x="50" y="{y-15}" width="22" height="17" rx="2" fill="{COLORS["land"]}" stroke="{COLORS["coast"]}"/>',text(82,y,'Đất liền và đảo',size=19,anchor='start'),f'<rect x="280" y="{y-15}" width="22" height="17" rx="2" fill="{COLORS["water"]}" stroke="#7793a2"/>',text(312,y,'Biển và đại dương',size=19,anchor='start')]
 if not polar:
  a += [f'<circle cx="570" cy="{y-6}" r="6" fill="{COLORS["amber"]}"/>',text(586,y,'Điểm định vị tên trên bản đồ',size=19,anchor='start')]
  a += [text(50,724,'Điểm đặt tên chỉ giúp định vị, không biểu thị phạm vi hay ranh giới châu lục.',size=18,anchor='start')]
  a += [text(50,751,'Chiếu trụ cách đều (0°) · lưới độ; diện tích và khoảng cách bị biến dạng.',size=18,anchor='start')]
 else:
  a += [text(565,y,'Lưới: kinh tuyến và vĩ tuyến',size=19,anchor='start')]
  a += [text(50,724,'Chiếu phương vị cách đều cực Nam · hướng Bắc ra xa cực theo mỗi kinh tuyến.',size=18,anchor='start')]
  a += [text(50,751,'Khoảng cách đúng từ cực Nam; hình dạng, diện tích biến dạng khi xa cực.',size=18,anchor='start')]
 a += [text(50,778,'Natural Earth 1:110m · dữ liệu lấy 08/11/2026 · giản lược GEOEASY; không có tỉ lệ cố định.',size=18,anchor='start')]
 return a

def eq_map(s):
 b=s['bounds'];lon0,lon1,lat0,lat1=b
 scale=min(860/(lon1-lon0),500/(lat1-lat0));pw=(lon1-lon0)*scale;ph=(lat1-lat0)*scale;px=500-pw/2;py=400-ph/2
 proj=lambda q:(px+(q[0]-lon0)*scale,py+(lat1-q[1])*scale)
 desc=s['alt']+' Đất liền màu be, biển màu xanh nhạt; không có ranh giới hành chính. Điểm màu nâu là điểm đặt tên châu lục. Lưới kinh vĩ tuyến dùng đơn vị độ; chiếu trụ cách đều vĩ tuyến chuẩn 0 độ, không dùng hình này để so diện tích hoặc đo khoảng cách.'
 a=base(s['title'],desc)
 a += [f'<defs><clipPath id="plot"><rect x="{num(px)}" y="{num(py)}" width="{num(pw)}" height="{num(ph)}"/></clipPath></defs>',f'<rect x="{num(px)}" y="{num(py)}" width="{num(pw)}" height="{num(ph)}" fill="{COLORS["water"]}"/>','<g clip-path="url(#plot)">']
 fills=[];coasts=[]
 for shift in [-360,0,360]:
  for ring in LAND:
   rr=[[x+shift,y] for x,y in ring]
   if max(q[0] for q in rr)<lon0 or min(q[0] for q in rr)>lon1 or max(q[1] for q in rr)<lat0 or min(q[1] for q in rr)>lat1:continue
   clipped=clip_poly(rr,b)
   if len(clipped)>2:
    pp=simplify([proj(q) for q in clipped]);fills.append(dpath(pp,True))
   line=[]
   for orig1,orig2,p1,p2 in zip(ring,ring[1:],rr,rr[1:]):
    cut=None if artificial(orig1,orig2) else clip_line(p1,p2,b)
    if not cut:
     if len(line)>1:coasts.append(dpath(simplify(line)));line=[]
     continue
    z0,z1=map(proj,cut)
    if line and abs(line[-1][0]-z0[0])+abs(line[-1][1]-z0[1])<.05:line.append(z1)
    else:
     if len(line)>1:coasts.append(dpath(simplify(line)))
     line=[z0,z1]
   if len(line)>1:coasts.append(dpath(simplify(line)))
 a += [f'<path d="{"".join(fills)}" fill="{COLORS["land"]}"/>']
 # Grid drawn above land; source polygons carry no internal boundaries.
 step=s.get('step',20)
 for lon in range(math.ceil(lon0/step)*step,math.floor(lon1/step)*step+1,step):
  x=proj((lon,0))[0];a += [f'<path d="M{num(x)},{num(py)}v{num(ph)}" stroke="{COLORS["grid"]}" stroke-width=".8" opacity=".65" fill="none"/>']
 for lat in range(math.ceil(lat0/step)*step,math.floor(lat1/step)*step+1,step):
  y=proj((0,lat))[1];a += [f'<path d="M{num(px)},{num(y)}h{num(pw)}" stroke="{COLORS["grid"]}" stroke-width="{1.5 if lat==0 else .8}" opacity=".65" fill="none"/>']
 a += [f'<path class="coast" d="{"".join(coasts)}"/>','</g>',f'<rect x="{num(px)}" y="{num(py)}" width="{num(pw)}" height="{num(ph)}" fill="none" stroke="#536773" stroke-width="1.5"/>']
 for lon in range(math.ceil(lon0/step)*step,math.floor(lon1/step)*step+1,step):
  if lon0+1<lon<lon1-1:a += [text(proj((lon,0))[0],py+ph+26,coordinate(lon),size=18)]
 for lat in range(math.ceil(lat0/step)*step,math.floor(lat1/step)*step+1,step):
  if lat0+1<lat<lat1-1:a += [text(px-10,proj((0,lat))[1]+6,coordinate(lat,True),size=18,anchor='end')]
 for q in s['labels']:
  x,y=proj(q['at'])
  if q.get('kind')=='ocean':a += [multiline(x,y,q['name'],q.get('size',21),COLORS['ink'])]
  else:
   a += [f'<circle cx="{num(x)}" cy="{num(y-9)}" r="6" fill="{COLORS["amber"]}" stroke="#f8f7f2" stroke-width="2"/>']
   a += [text(x+q.get('dx',0),y+q.get('dy',22),q['name'],'label',q.get('size',25))]
 if s.get('vietnam'):
  x,y=proj((108,14));a += [f'<circle cx="{num(x)}" cy="{num(y)}" r="6" fill="{COLORS["red"]}" stroke="white" stroke-width="2"/>',f'<path d="M{num(x+7)},{num(y)}h18" stroke="{COLORS["red"]}" stroke-width="1.5"/>',text(x+30,y+6,'Việt Nam','label',20,anchor='start',fill=COLORS['red'])]
 # Plate carree has the same north direction throughout the viewport.
 nx,ny=925,166
 a += [f'<path d="M{nx},{ny+47}V{ny+12}m-7,12 7,-12 7,12" fill="none" stroke="{COLORS["ink"]}" stroke-width="2.5"/>',text(nx,ny,'Bắc',size=18)]
 ft=footer()
 if s['id']=='global-oceania-locator':ft=[v.replace('Điểm đặt tên chỉ giúp định vị, không biểu thị phạm vi hay ranh giới châu lục.','Điểm đặt tên không là ranh giới. Khung nhìn không bao trùm mọi đảo Thái Bình Dương.') for v in ft]
 a+=ft;a+=['</svg>'];return ''.join(a)

SPECS=[
 {'id':'global-world-continents','title':'Vị trí các châu lục trên thế giới','bounds':[-180,180,-90,90],'step':30,'vietnam':True,'alt':'Bản đồ định vị các châu lục; Bắc Mỹ và Nam Mỹ là hai phần của châu Mỹ, với điểm Việt Nam trên nền đường bờ thế giới.','labels':[
 {'name':'Bắc Mỹ (châu Mỹ)','at':[-107,48],'size':22},{'name':'Nam Mỹ (châu Mỹ)','at':[-60,-20],'size':22},{'name':'Châu Âu','at':[17,58],'dx':-12,'dy':-18,'size':24},{'name':'Châu Á','at':[93,46],'size':24},{'name':'Châu Phi','at':[18,3],'size':24},{'name':'Châu Đại Dương','at':[139,-29],'size':23},{'name':'Châu Nam Cực','at':[10,-76],'dy':22,'dx':15,'size':23},
 {'name':'Đại Tây|Dương','at':[-30,20],'size':20,'kind':'ocean'},{'name':'Thái Bình|Dương','at':[-145,-12],'size':20,'kind':'ocean'},{'name':'Ấn Độ|Dương','at':[73,-32],'size':20,'kind':'ocean'},{'name':'Bắc Băng Dương','at':[60,82],'size':18,'kind':'ocean'},{'name':'Nam Đại Dương','at':[85,-63],'size':18,'kind':'ocean'}]},
 {'id':'global-europe-locator','title':'Vị trí châu Âu','bounds':[-25,55,30,75],'step':10,'alt':'Khung nhìn châu Âu và phần kề cận của châu Á, châu Phi; Đại Tây Dương ở phía tây.','labels':[
 {'name':'CHÂU ÂU','at':[13,57],'size':29},{'name':'Châu Á','at':[44,49],'size':23},{'name':'Châu Phi','at':[18,32],'dy':-4,'size':23},{'name':'Đại Tây|Dương','at':[-15,48],'kind':'ocean'},{'name':'Địa Trung Hải','at':[16,37],'kind':'ocean','size':20}]},
 {'id':'global-asia-locator','title':'Vị trí châu Á','bounds':[25,190,-15,80],'step':20,'vietnam':True,'alt':'Khung nhìn châu Á kéo qua kinh tuyến 180 độ, có điểm Việt Nam ở 108 độ Đông, 14 độ Bắc.','labels':[
 {'name':'CHÂU Á','at':[91,48],'size':30},{'name':'Châu Âu','at':[39,58],'dy':-18,'size':22},{'name':'Ấn Độ Dương','at':[78,-8],'kind':'ocean'},{'name':'Thái Bình|Dương','at':[166,27],'kind':'ocean'},{'name':'Bắc Băng Dương','at':[94,75],'kind':'ocean','size':20}]},
 {'id':'global-africa-locator','title':'Vị trí châu Phi','bounds':[-25,60,-40,40],'step':20,'alt':'Châu Phi nằm hai phía Xích đạo, giữa Đại Tây Dương và Ấn Độ Dương.','labels':[
 {'name':'CHÂU PHI','at':[18,9],'size':29},{'name':'Đại Tây|Dương','at':[-15,-16],'kind':'ocean','size':20},{'name':'Ấn Độ|Dương','at':[51,-21],'kind':'ocean','size':20},{'name':'Địa Trung Hải','at':[14,36],'kind':'ocean','size':20}]},
 {'id':'global-north-america-locator','title':'Vị trí Bắc Mỹ','bounds':[-170,-20,5,85],'step':20,'alt':'Bắc Mỹ và các đảo lân cận trên nền đường bờ, giữa Thái Bình Dương và Đại Tây Dương.','labels':[
 {'name':'BẮC MỸ','at':[-109,47],'size':30},{'name':'Thái Bình|Dương','at':[-151,29],'kind':'ocean'},{'name':'Đại Tây|Dương','at':[-45,34],'kind':'ocean'},{'name':'Bắc Băng Dương','at':[-115,80],'kind':'ocean','size':20}]},
 {'id':'global-south-america-locator','title':'Vị trí Nam Mỹ','bounds':[-88,-30,-60,15],'step':15,'alt':'Nam Mỹ kéo dài về phía nam từ gần Xích đạo, giữa Thái Bình Dương và Đại Tây Dương.','labels':[
 {'name':'NAM MỸ','at':[-59,-15],'size':29},{'name':'Thái Bình|Dương','at':[-81,-32],'kind':'ocean','size':20},{'name':'Đại Tây|Dương','at':[-38,-34],'kind':'ocean','size':20}]},
 {'id':'global-oceania-locator','title':'Vị trí châu Đại Dương','bounds':[105,220,-55,30],'step':20,'alt':'Khung nhìn châu Đại Dương có lục địa Ô-xtrây-li-a và các đảo ở tây, nam Thái Bình Dương; lưới đi qua kinh tuyến 180 độ.','labels':[
 {'name':'Châu Đại Dương','at':[138,-23],'size':26},{'name':'Thái Bình Dương','at':[183,7],'kind':'ocean','size':23},{'name':'Ấn Độ|Dương','at':[114,-41],'kind':'ocean','size':20}]},
]

def polar_map():
 title='Vị trí châu Nam Cực';cx,cy,r=500,402,247;proj=lambda q:(cx+(q[1]+90)/40*r*math.sin(math.radians(q[0])),cy-(q[1]+90)/40*r*math.cos(math.radians(q[0])))
 desc='Châu Nam Cực nhìn từ cực Nam bằng phép chiếu phương vị cách đều. Vòng ngoài là vĩ tuyến 50 độ Nam, các vòng trong cách nhau 10 độ. Kinh tuyến 0 độ hướng lên trên. Hướng Bắc đi từ cực Nam ra ngoài theo từng kinh tuyến; không có một hướng Bắc duy nhất trên mặt hình. Bờ đất được khái quát, không là rìa băng biển theo mùa.'
 a=base(title,desc)
 a += [f'<defs><clipPath id="polar"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath></defs>',f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{COLORS["water"]}"/>','<g clip-path="url(#polar)">']
 fills=[];coasts=[]
 for ring in LAND:
  if min(y for x,y in ring)>-50:continue
  # Polar projection is continuous across the date line. Source pole-edge closure collapses to the center.
  pp=[proj(q) for q in ring]
  fills.append(dpath(simplify(pp),True))
  lines=[]
  for aa,bb in zip(ring,ring[1:]):
   if artificial(aa,bb):
    if len(lines)>1:coasts.append(dpath(simplify(lines)));lines=[]
   else:
    if not lines:lines=[proj(aa)]
    lines.append(proj(bb))
  if len(lines)>1:coasts.append(dpath(simplify(lines)))
 a += [f'<path d="{"".join(fills)}" fill="{COLORS["land"]}"/>']
 for lat in [-80,-70,-60,-50]:
  rr=(lat+90)/40*r;a += [f'<circle cx="{cx}" cy="{cy}" r="{num(rr)}" fill="none" stroke="{COLORS["grid"]}" stroke-width=".8"/>']
 for lon in range(-180,180,30):
  x,y=proj((lon,-50));a += [f'<path d="M{cx},{cy}L{num(x)},{num(y)}" fill="none" stroke="{COLORS["grid"]}" stroke-width=".8"/>']
 a += [f'<path class="coast" d="{"".join(coasts)}"/>','</g>',f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#536773" stroke-width="1.5"/>']
 for lon in range(-180,180,30):
  x,y=proj((lon,-46));a += [text(x,y+(2 if abs(lon)==180 else 6),coordinate(lon),size=18)]
 for lat in [-80,-70,-60,-50]:
  x,y=proj((108,lat));a += [text(x+13,y,coordinate(lat,True),'label',18,anchor='start')]
 a += [f'<circle cx="{cx}" cy="{cy}" r="4" fill="{COLORS["ink"]}"/>',text(cx-12,cy+30,'Cực Nam · 90°N','label',20,anchor='end'),text(cx-23,cy-98,'CHÂU NAM CỰC','label',25),text(175,350,'Đại Tây Dương','ocean',20),text(825,350,'Ấn Độ Dương','ocean',20),text(250,580,'Thái Bình Dương','ocean',20),text(785,575,'Bờ đất, không phải','',18),text(785,600,'rìa băng biển theo mùa','',18)]
 a+=footer(True);a+=['</svg>'];return ''.join(a),desc

manifest=[]
for s in SPECS:
 svg=eq_map(s);p=OUT/(s['id']+'.svg');p.write_text(svg)
 scientific='Đường bờ khái quát từ Natural Earth 1:110m, không có ranh giới hành chính. Điểm định vị tên trên bản đồ không chỉ phạm vi châu lục. Phép chiếu trụ cách đều vĩ tuyến chuẩn 0° làm biến dạng diện tích và khoảng cách; dùng lưới độ để định vị, không đo theo một tỉ lệ cố định. Dữ liệu lấy ngày 08/11/2026.'
 if s['id']=='global-oceania-locator':scientific+=' Khung nhìn chỉ thể hiện phần châu Đại Dương nằm trong 105°Đ–140°T, không bao trùm mọi đảo ở Thái Bình Dương.'
 manifest.append({'id':s['id'],'file':p.name,'src':'/assets/geoeasy/lessons/maps/'+p.name,'width':W,'height':H,'title':s['title'],'alt':s['alt'],'caption':('Bản đồ định vị các châu lục và đại dương. Châu Mỹ được ghi hai phần Bắc Mỹ và Nam Mỹ để đối chiếu với bài học.' if s['id']=='global-world-continents' else s['title']+' qua đường bờ khái quát và lưới tọa độ.'),'observation':'Tìm các đường kinh tuyến, vĩ tuyến rồi nhận xét vị trí của châu lục so với các đại dương.','scientificNote':scientific,'credit':{'author':'GEOEASY · Natural Earth','label':'Natural Earth','url':SOURCE,'license':'Public Domain; sơ đồ GEOEASY','licenseUrl':TERMS,'changes':'Chỉ dùng vòng ngoài phần đất liền; cắt khung, chiếu bản đồ, giản lược đường nét và thêm nhãn tiếng Việt. Không sử dụng ranh giới hành chính.'},'kind':'map','reviewStatus':'in_review','mapMeta':{'projection':'Equirectangular / Plate carrée, standard parallel 0° (EPSG:4326 coordinates)','dataAsOf':'2026-11-08','scope':s['title'],'adminLevel':'none','sources':[{'title':'Natural Earth · ne_110m_land','url':SOURCE,'dataUrl':RAW,'license':'Public Domain','licenseUrl':TERMS,'retrievedAt':'2026-11-08'}],'bounds':s['bounds'],'simplification':'Douglas–Peucker 0.45 pixel at 1000×800; outer land rings only','north':'Up; latitude increases upward','scaleNote':'Graticule in degrees; no fixed distance or area scale'}})
svg,desc=polar_map();p=OUT/'global-antarctica-locator.svg';p.write_text(svg)
manifest.append({'id':p.stem,'file':p.name,'src':'/assets/geoeasy/lessons/maps/'+p.name,'width':W,'height':H,'title':'Vị trí châu Nam Cực','alt':desc,'caption':'Châu Nam Cực nhìn từ cực Nam với vòng vĩ tuyến và các kinh tuyến.','observation':'Tìm cực Nam ở tâm hình và vĩ tuyến 60°N. Hướng Bắc đi ra ngoài từ tâm theo mỗi kinh tuyến.','scientificNote':'Phép chiếu phương vị cách đều cực Nam bảo toàn khoảng cách tính từ tâm cực Nam; hình dạng và diện tích biến dạng khi xa tâm. Vòng ngoài là 50°N. Đường bờ đất liền Natural Earth 1:110m không biểu thị rìa băng biển theo mùa hoặc yêu sách lãnh thổ; không có ranh giới hành chính. Dữ liệu lấy ngày 08/11/2026.','credit':{'author':'GEOEASY · Natural Earth','label':'Natural Earth','url':SOURCE,'license':'Public Domain; sơ đồ GEOEASY','licenseUrl':TERMS,'changes':'Chiếu phương vị cách đều cực Nam, giản lược bờ đất, thêm lưới độ và nhãn tiếng Việt; không có ranh giới hành chính.'},'kind':'map','reviewStatus':'in_review','mapMeta':{'projection':'South polar azimuthal equidistant, center 90°S, central meridian 0°, outer parallel 50°S','dataAsOf':'2026-11-08','scope':'Châu Nam Cực; khung phía nam 50°N','adminLevel':'none','sources':[{'title':'Natural Earth · ne_110m_land','url':SOURCE,'dataUrl':RAW,'license':'Public Domain','licenseUrl':TERMS,'retrievedAt':'2026-11-08'}],'simplification':'Douglas–Peucker 0.45 pixel at 1000×800; outer land rings only','north':'Radially away from the South Pole along each meridian','scaleNote':'Graticule in degrees; distances from center are equidistant, no fixed map-wide scale bar'}})
(WORK/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
report=[]
for p in sorted(OUT.glob('global-*.svg')):
 b=p.read_bytes();report.append({'file':p.name,'bytes':len(b),'gzipBytes':len(gzip.compress(b,mtime=0)),'sha256':hashlib.sha256(b).hexdigest()})
(WORK/'asset-report.json').write_text(json.dumps({'assets':report,'totalBytes':sum(x['bytes'] for x in report),'totalGzipBytes':sum(x['gzipBytes'] for x in report),'sourceLandRings':len(LAND),'sourceLandPoints':sum(len(p) for p in LAND),'dataRetrievedAt':DATA['metadata']['retrievedAt']},indent=2)+'\n')
print(json.dumps({'assets':len(report),'bytes':sum(x['bytes'] for x in report),'gzip':sum(x['gzipBytes'] for x in report)}))
