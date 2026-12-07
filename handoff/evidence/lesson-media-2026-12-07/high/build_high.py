import json,math,html,gzip,hashlib,textwrap
from pathlib import Path
ROOT=Path('/workspace/sites/geoeasy');WORK=Path('/workspace/work/illustrations-completion-20261206/high');OUT=ROOT/'public/assets/geoeasy/lessons/completion'
INK='#252724';PAPER='#f4f4ed';BLUE='#8faab4';GREEN='#9ab39c';GOLD='#d6bd7c';RED='#c78b78';LIGHT='#e2e4dc';WHITE='#ffffff'
W,H=1000,700

def T(x,y,s,size=23,anchor='middle',weight=400,color=INK):return f'<text x="{x:g}" y="{y:g}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{color}">{html.escape(s)}</text>'
def R(x,y,w,h,fill=LIGHT,stroke=INK,rx=0):return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
def C(x,y,r,fill=LIGHT,stroke=INK):return f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
def L(x,y,a,b,color=INK,width=3,dash=False):return f'<path d="M{x:g},{y:g}L{a:g},{b:g}" stroke="{color}" stroke-width="{width}" fill="none"'+(' stroke-dasharray="9 7"' if dash else '')+'/>'
def P(d,fill='none',stroke=INK,width=3):return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linejoin="round"/>'
def arrow(x,y,a,b,color=INK):
 z=math.atan2(b-y,a-x);q=14;return L(x,y,a,b,color,4)+P(f'M{a-q*math.cos(z-.45):.1f},{b-q*math.sin(z-.45):.1f}L{a},{b}L{a-q*math.cos(z+.45):.1f},{b-q*math.sin(z+.45):.1f}',stroke=color,width=4)
def person(x,y,s=1):return f'<g transform="translate({x} {y}) scale({s})">'+C(0,-28,13,GOLD)+P('M-23,20Q-23,-7 0,-7Q23,-7 23,20Z',BLUE)+L(-12,20,-15,48)+L(12,20,15,48)+'</g>'
def book(x,y):return P(f'M{x-50},{y-36}Q{x-22},{y-48} {x},{y-30}Q{x+22},{y-48} {x+50},{y-36}V{y+35}Q{x+22},{y+25} {x},{y+42}Q{x-22},{y+25} {x-50},{y+35}Z',GOLD)+L(x,y-30,x,y+42)+L(x-38,y-16,x-12,y-12)+L(x+12,y-12,x+38,y-16)
def factory(x,y):return R(x-64,y-5,128,70,BLUE)+P(f'M{x-64},{y-5}L{x-25},{y-30}V{y-5}L{x+15},{y-30}V{y-5}Z',BLUE)+R(x+34,y-63,17,58,RED)+''.join(R(x-50+i*31,y+16,18,19,PAPER) for i in range(4))
def market(x,y):return R(x-56,y-18,112,82,GOLD)+P(f'M{x-70},{y-18}L{x-48},{y-55}H{x+48}L{x+70},{y-18}Z',RED)+R(x-18,y+10,36,54,PAPER)
def globe(x,y):return C(x,y,55,BLUE)+f'<ellipse cx="{x}" cy="{y}" rx="23" ry="55" fill="none" stroke="{INK}" stroke-width="2"/>'+f'<ellipse cx="{x}" cy="{y}" rx="55" ry="20" fill="none" stroke="{INK}" stroke-width="2"/>'+L(x-55,y,x+55,y)+L(x,y-55,x,y+55)
def truck(x,y):return R(x-60,y-28,78,48,GOLD)+P(f'M{x+18},{y-18}H{x+45}L{x+60},{y}V{y+20}H{x+18}Z',BLUE)+C(x-35,y+27,13,PAPER)+C(x+40,y+27,13,PAPER)
def tree(x,y,s=1):return f'<g transform="translate({x} {y}) scale({s})">'+L(0,0,0,65,width=9)+C(-15,-17,27,GREEN)+C(14,-22,30,GREEN)+C(0,-45,26,GREEN)+'</g>'
def ship(x,y):return P(f'M{x-70},{y+15}H{x+72}L{x+45},{y+48}H{x-47}Z',BLUE)+R(x-36,y-25,65,40,GOLD)+R(x-7,y-47,26,22,PAPER)+L(x+43,y-60,x+43,y+10)
def docs(x,y):return R(x-42,y-55,84,110,PAPER)+''.join(L(x-25,y-25+i*22,x+25,y-25+i*22,color=BLUE,width=5) for i in range(4))
def coins(x,y):return ''.join(f'<ellipse cx="{x}" cy="{y-i*14}" rx="42" ry="15" fill="{GOLD}" stroke="{INK}" stroke-width="2"/>' for i in range(4))
def subtitle(s):return T(40,105,s,21,'start')
def wrapfooter(s):return ''.join(T(40,646+i*26,l,20,'start') for i,l in enumerate(textwrap.wrap(s,88)[:2]))
def svg(title,alt,body,foot):return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc"><title id="title">{html.escape(title)}</title><desc id="desc">{html.escape(alt)}</desc><style>text{{font-family:DejaVu Sans,Arial,sans-serif}}</style><rect width="1000" height="700" fill="{PAPER}"/>'+T(40,26,'GEOEASY · SƠ ĐỒ HỌC TẬP',20,'start')+T(40,66,title,31,'start',700)+body+wrapfooter(foot)+'</svg>'

assets=[]
def add(slug,title,alt,caption,observation,note,body,foot):
 id='fill-high-'+slug;file='high-'+slug+'.svg';b=svg(title,alt,body,foot).encode();(OUT/file).write_bytes(b)
 assets.append({'id':id,'title':title,'src':'/assets/geoeasy/lessons/completion/'+file,'alt':alt,'caption':caption,'observation':observation,'kind':'diagram','reviewStatus':'in_review','width':W,'height':H,'credit':{'author':'GEOEASY','label':'Sơ đồ do GEOEASY biên soạn','url':'','license':'Minh họa gốc GEOEASY','licenseUrl':'','changes':'Hình học và cách trình bày gốc; kiến thức đối chiếu nguồn của đề mục.'},'scientificNote':note})

# A multidimensional development comparison with declared invented normalised indicators.
b=subtitle('Hai nền kinh tế A/B giả định · thang minh họa chuẩn hoá 0–100')
for i,(label,a,c) in enumerate([('Thu nhập',82,62),('Sức khoẻ',66,84),('Giáo dục',72,87)]):
 y=190+i*116;b+=T(210,y+24,label,25,'end')+R(245,y,650,25,LIGHT,stroke='none')+R(245,y,6.5*a,25,GOLD,stroke='none')+R(245,y+33,650,25,LIGHT,stroke='none')+R(245,y+33,6.5*c,25,BLUE,stroke='none')+T(910,y+22,str(a),20)+T(910,y+55,str(c),20)
b+=R(285,563,26,20,GOLD,stroke='none')+T(326,581,'A',22,'start')+R(400,563,26,20,BLUE,stroke='none')+T(442,581,'B',22,'start')+T(680,581,'Không xếp hạng bằng một chỉ tiêu.',22)
add('development-profile','Phát triển có nhiều mặt','Ba cặp thanh so sánh thu nhập, sức khoẻ và giáo dục của A/B giả định; A cao hơn về thu nhập nhưng thấp hơn ở hai chỉ tiêu khác.','So sánh phát triển cần nhiều chỉ tiêu kinh tế và xã hội. Một chỉ tiêu cao chưa cho biết mọi mặt còn lại đều cao.','Tìm mặt A cao hơn và hai mặt B cao hơn; giải thích vì sao chưa thể chỉ dựa vào thu nhập.','Điểm 0–100 do GEOEASY đặt để minh hoạ, không phải dữ liệu quốc gia hoặc công thức tính HDI.',b,'Ví dụ giả định. Các điểm đã chuẩn hoá chỉ giúp so sánh nhiều mặt; không phải công thức HDI.')

# A genuinely spatial supply network, with a disruption branch.
b=subtitle('Một chuỗi phân công công đoạn giữa nhiều cơ sở')
nodes=[(135,280,book,'Tri thức'),(370,280,factory,'Linh kiện'),(610,280,factory,'Lắp ráp'),(855,280,market,'Tiêu thụ')]
for x,y,fn,l in nodes:b+=fn(x,y)+T(x,385,l,24,weight=700)
for x,a in [(200,300),(440,540),(680,780)]:b+=arrow(x,300,a,300)
b+=L(140,445,855,445,color=BLUE,width=4,dash=True)+arrow(855,445,855,405,BLUE)+T(500,482,'Vốn, thông tin và tiêu chuẩn kết nối các công đoạn',23)
b+=P('M465,273l20,25-20,25',stroke=RED,width=5)+T(490,555,'Gián đoạn một khâu có thể ảnh hưởng các khâu khác.',22)
add('global-network','Một sản phẩm, nhiều nơi tham gia','Bốn công đoạn tri thức, linh kiện, lắp ráp và tiêu thụ nối bằng mũi tên; luồng thông tin và vốn hỗ trợ chuỗi, một dấu ngắt biểu thị rủi ro gián đoạn.','Phân công công đoạn giúp các cơ sở liên kết sản xuất. Liên kết tạo cơ hội nhưng cũng làm rủi ro gián đoạn có thể lan truyền.','Theo dòng sản phẩm; thử nêu điều gì có thể xảy ra khi thiếu linh kiện.','Sơ đồ khái quát, không theo tỉ lệ; vị trí các cơ sở là giả định, không phải bản đồ một quốc gia hoặc chuỗi có thật.',b,'Sơ đồ giả định về quan hệ sản xuất; các mũi tên không biểu thị lưu lượng hoặc lợi nhuận.')

b=subtitle('Thành viên phối hợp, trao đổi thông tin và cùng xử lí vấn đề')
b+=C(500,340,145,LIGHT)+f'<ellipse cx="500" cy="360" rx="110" ry="45" fill="{GOLD}" stroke="{INK}" stroke-width="3"/>'
for x,y in [(500,195),(310,435),(690,435)]:b+=person(x,y,1.2)
b+=P('M430,195Q300,230 300,360',stroke=BLUE,width=6)+arrow(300,360,310,380,BLUE)+P('M715,385Q745,240 570,195',stroke=BLUE,width=6)+arrow(570,195,565,195,BLUE)+P('M365,480Q500,540 635,480',stroke=BLUE,width=6)
b+=T(500,362,'Thoả thuận chung',25,weight=700)+T(190,210,'Nước · lương thực',22)+T(810,210,'Tri thức · dữ liệu',22)+T(500,585,'Mỗi tổ chức có mục tiêu và cơ chế riêng.',23)
add('cooperation','Phối hợp để giải quyết vấn đề chung','Ba nhóm người quanh một bàn chung, các mũi tên hai chiều tượng trưng trao đổi; chú thích nêu nước, lương thực, tri thức và dữ liệu.','Hợp tác giúp chia sẻ thông tin, nguồn lực và giải quyết vấn đề vượt khả năng riêng của từng bên.','Tìm hoạt động cần trao đổi và thỏa thuận; nêu vì sao mỗi tổ chức vẫn cần cơ chế riêng.','Hình khái quát, không phải sơ đồ thể chế hay danh sách thành viên của UN, EU hoặc ASEAN.',b,'Mô hình hợp tác khái quát; không đồng nhất các tổ chức, chức năng hoặc quyền ra quyết định.')

b=subtitle('Tri thức tạo giá trị khi được ứng dụng với nguồn lực và kĩ năng')
b+=book(150,295)+T(150,400,'Nghiên cứu',24,weight=700)+R(370,232,120,120,BLUE)+R(390,252,80,80,PAPER)+''.join(L(x,217,x,232) for x in range(385,491,25))+T(430,400,'Thiết kế · công nghệ',23,weight=700)+factory(735,290)+T(735,400,'Ứng dụng sản xuất',23,weight=700)+arrow(218,300,345,300)+arrow(512,300,660,300)
b+=P('M735,455V525H150V455',stroke=GREEN,width=5)+arrow(150,455,150,430,GREEN)+T(440,565,'Dữ liệu và kinh nghiệm phản hồi cho đổi mới',23)
add('knowledge-economy','Từ nghiên cứu đến ứng dụng','Sách nghiên cứu nối tới vi mạch và nhà máy; đường phản hồi đưa dữ liệu, kinh nghiệm từ sản xuất trở lại nghiên cứu.','Tri thức hỗ trợ thiết kế, công nghệ và đổi mới. Kết quả còn phụ thuộc kĩ năng, vốn, tổ chức và khả năng ứng dụng.','Theo vòng phản hồi; nêu một thông tin sản xuất có thể giúp cải tiến công nghệ.','Sơ đồ khái quát, không theo tỉ lệ; mũi tên mô tả mối liên hệ, không bảo đảm mọi nghiên cứu đều tạo lợi nhuận.',b,'Chuỗi khái quát; tri thức cần kết hợp nhân lực, vốn, quản lí và điều kiện ứng dụng.')

b=subtitle('Một ví dụ về các khâu liên kết của ngành dầu khí')
b+=P('M80,360L135,180L190,360Z',GOLD)+L(112,240,165,240)+L(98,290,178,290)+L(135,180,135,400,width=5)+T(135,445,'Khai thác',24,weight=700)
b+=R(325,280,125,92,BLUE)+f'<ellipse cx="387" cy="280" rx="62" ry="22" fill="{BLUE}" stroke="{INK}" stroke-width="2"/>'+T(387,445,'Bảo quản · vận tải',22,weight=700)+factory(650,310)+T(650,445,'Chế biến',24,weight=700)+market(870,310)+T(870,445,'Tiêu thụ',24,weight=700)
for a,c in [(205,305),(470,570),(728,794)]:b+=arrow(a,320,c,320)
b+=T(500,555,'Trữ lượng ≠ sản lượng khai thác ≠ lượng xuất khẩu',25,weight=700)
add('oil-chain','Liên kết các khâu dầu khí','Giàn khai thác, bể chứa, cơ sở chế biến và điểm tiêu thụ nối nhau; dòng cuối nhắc phân biệt trữ lượng, khai thác và xuất khẩu.','Khai thác, vận tải, chế biến và thị trường liên kết trong ngành dầu khí; từng chỉ tiêu mô tả một khâu hoặc một loại đại lượng.','Phân biệt khối lượng khai thác trong một năm với trữ lượng tài nguyên còn lại.','Đây là một cấu hình khái quát; dầu và khí có công nghệ, tuyến vận tải và đơn vị riêng. Không suy doanh thu, lợi nhuận từ khối lượng.',b,'Không theo tỉ lệ; sơ đồ không xác định tuyến dầu khí thực hoặc tác động môi trường tại một địa điểm.')

b=subtitle('Ví dụ giả định · hai chỉ tiêu dùng hai đơn vị khác nhau')
for x,label,unit,vals,mx in [(110,'Dầu mỏ','triệu tấn',[10,12],15),(590,'Khí tự nhiên','tỉ m³',[8,9],10)]:
 b+=T(x+135,180,label,26,weight=700)+T(x+135,212,unit,22)+L(x,250,x,510)+L(x,510,x+290,510)
 for v in range(0,mx+1,5):
  y=510-240*v/mx;b+=L(x-7,y,x,y)+T(x-12,y+6,str(v),20,'end')
 for i,v in enumerate(vals):
  h=240*v/mx;cx=x+72+i*120;b+=R(cx-32,510-h,64,h,GOLD if i==0 else BLUE)+T(cx,510-h-12,str(v),22)+T(cx,545,'A' if i==0 else 'B',22)
b+=T(500,590,'So sánh trong cùng chỉ tiêu; không cộng hai đơn vị.',23)
add('two-units','Đọc riêng chỉ tiêu và đơn vị','Hai biểu đồ cột giả định: dầu mỏ dùng triệu tấn, khí tự nhiên dùng tỉ mét khối; mỗi hình có mốc0 và thang riêng.','Trước khi xử lí bảng dầu và khí, cần đọc riêng đơn vị, mốc năm và chỉ tiêu. Chiều cao thuộc hai thang khác nhau không dùng để so khối lượng trực tiếp.','Đọc đơn vị của hai trục; giải thích vì sao không cộng 12 triệu tấn với 9 tỉ mét khối.','Số liệu A/B hoàn toàn giả định để luyện phương pháp; không phải số liệu Liên bang Nga hoặc Tây Nam Á.',b,'Ví dụ giả định, không phải số liệu quốc gia; các biểu đồ giữ mốc 0 và thang đo riêng.')

b=subtitle('Từ tài nguyên khoáng sản đến sản phẩm và thị trường')
b+=P('M60,380L110,290L150,330L190,260L225,380Z',GOLD)+T(145,450,'Quặng',24,weight=700)+truck(375,325)+T(375,450,'Vận tải',24,weight=700)+factory(620,315)+T(620,450,'Chế biến',24,weight=700)+R(815,290,95,35,BLUE)+R(815,335,95,35,BLUE)+T(862,450,'Sản phẩm',24,weight=700)
for x,a in [(230,290),(450,535),(700,795)]:b+=arrow(x,340,a,340)
b+=T(500,560,'Tài nguyên cần kết hợp năng lượng, công nghệ và lao động.',23)
add('mineral-chain','Chuỗi hoạt động dựa vào khoáng sản','Khối quặng nối bằng mũi tên với xe vận tải, nhà máy và các thỏi sản phẩm; dòng nhắc nguồn lực hỗ trợ chế biến.','Khoáng sản có thể cung cấp đầu vào cho chế biến, nhưng hoạt động hiệu quả còn cần điện, nước, công nghệ, lao động và thị trường.','Tìm các khâu sau khai thác và nêu điều kiện cần để tạo thêm giá trị.','Chuỗi khái quát, không phải hình mỏ tại một quốc gia cụ thể; từng loại quặng có quy trình và công nghệ riêng.',b,'Sơ đồ không theo tỉ lệ; không suy quy mô khai thác hoặc lợi nhuận từ kích thước các hình.')

b=subtitle('Độ cao, nhiệt độ và các thành phần thiên nhiên liên hệ với nhau')
b+=P('M90,560L490,165L850,560Z',GOLD)+P('M252,400L490,165L704,400Z',GREEN)+P('M395,260L490,165L577,260Z',BLUE)
for x,y,s in [(185,470,.8),(290,455,.9),(400,400,.7),(510,325,.5),(565,375,.55)]:b+=tree(x,y,s)
b+=arrow(80,545,80,190,RED)+T(90,155,'Độ cao tăng',23,'start',700)+T(730,242,'Cao: thường lạnh hơn',23)+T(760,375,'Đất, sinh vật có thể đổi',22)+T(715,555,'Thấp: thường ấm hơn',23)
b+=T(485,600,'Đai thay đổi theo miền, vị trí và hướng sườn.',23)
add('altitude-belts','Thiên nhiên thay đổi theo độ cao','Sườn núi gồm ba dải màu từ chân lên đỉnh, cây thay đổi kích thước; mũi tên lên cao và các nhãn nêu quan hệ nhiệt độ, đất, sinh vật.','Nhiệt độ thường giảm khi lên cao, góp phần làm đất và sinh vật thay đổi theo đai. Giới hạn đai còn phụ thuộc miền và điều kiện địa phương.','Theo chiều chân núi–đỉnh núi; xác định dữ liệu cần thu thập để kiểm tra sự thay đổi của một thành phần tự nhiên.','Sơ đồ khái quát, không theo tỉ lệ; không phải núi nào cũng có đủ ba đai. Màu không xác lập độ cao hoặc ranh giới hành chính.',b,'Không theo tỉ lệ; các dải màu chỉ minh hoạ phân hoá, không ấn định ranh giới độ cao.')

# Two pies: genuine textbook data, area proportional to total.
def pie(cx,cy,r,vals,colors):
 out='';a=-math.pi/2;total=sum(vals)
 for v,col in zip(vals,colors):
  z=a+2*math.pi*v/total;x1=cx+r*math.cos(a);y1=cy+r*math.sin(a);x2=cx+r*math.cos(z);y2=cy+r*math.sin(z);out+=P(f'M{cx},{cy}L{x1:.3f},{y1:.3f}A{r:.3f},{r:.3f} 0 {int(z-a>math.pi)},1 {x2:.3f},{y2:.3f}Z',col,width=2);a=z
 return out
vals=[[675.4,22.8,177.8],[2056.4,81.7,624.7]];totals=[sum(a) for a in vals];radii=[100,100*math.sqrt(totals[1]/totals[0])]
b=subtitle('Giá trị sản xuất nông–lâm–thuỷ sản · nghìn tỉ đồng')
for cx,yr,vs,r,total in zip([250,710],[2010,2024],vals,radii,totals):
 b+=T(cx,175,str(yr),29,weight=700)+pie(cx,365,r,vs,[GOLD,GREEN,BLUE])+T(cx,575,'Tổng '+f'{total:,.1f}'.replace(',','X').replace('.',',').replace('X','.'),24,weight=700)
for x,col,label in [(80,GOLD,'Nông nghiệp'),(385,GREEN,'Lâm nghiệp'),(690,BLUE,'Thuỷ sản')]:b+=R(x,600,20,20,col)+T(x+32,619,label,21,'start')
add('agriculture-pies','Hai năm: quy mô và cơ cấu','Hai biểu đồ tròn năm2010 và2024; diện tích hình tương ứng tổng giá trị876,0 và2762,8 nghìn tỉ đồng, ba màu phân biệt nông nghiệp, lâm nghiệp và thuỷ sản.','Hai hình tròn thể hiện quy mô và cơ cấu giá trị sản xuất nông–lâm–thuỷ sản năm 2010, 2024 theo Bảng15 SGK. Diện tích, không phải bán kính, tỉ lệ với tổng giá trị.','So diện tích hai hình, rồi đọc ba ngành theo chú giải; vì sao bán kính không tăng3,15lần?','Số liệu Bảng15 SGK, đơn vị nghìn tỉ đồng; không phải GDP. Tỉ số bán kính √(2762,8/876,0)≈1,776. Bảng chưa nêu hệ giá nên không tự kết luận tăng trưởng thực.',b,'Nguồn: Bảng 15 SGK trong bài. Diện tích tương ứng tổng giá trị; giá trị sản xuất khác GDP.')

b=subtitle('Giá trị sản xuất công nghiệp Việt Nam · nghìn tỉ đồng')
b+=L(125,520,925,520)+L(125,520,125,150)
for tick in [0,5000,10000,15000,18000]:
 y=520-360*tick/18000;b+=L(125,y,925,y,color='#c5c9c1',width=1)+T(112,y+7,f'{tick:,}'.replace(',','.'),20,'end')
for yr,v in zip([2010,2015,2020,2024],[3045.6,6817.3,11880.4,16929.7]):
 x=220+(yr-2010)*42;h=360*v/18000;b+=R(x-35,520-h,70,h,BLUE)+T(x,520-h-12,f'{v:,.1f}'.replace(',','X').replace('.',',').replace('X','.'),21)+T(x,555,str(yr),23)
b+=T(490,603,'Khoảng cách năm trên trục ngang: 5 – 5 – 4.',22)
add('industry-bars','Giá trị sản xuất công nghiệp qua các năm','Biểu đồ cột có trục đứng từ0 tới18000nghìn tỉ đồng; các năm2010,2015,2020,2024 có khoảng cách5–5–4; giá trị tăng qua bốn mốc.','Biểu đồ dùng Bảng19 SGK: giá trị sản xuất công nghiệp Việt Nam tăng qua các mốc 2010, 2015, 2020, 2024. Trục giá trị bắt đầu từ0.','Đọc tên trục, đơn vị và năm; phân biệt quy mô năm2024 với mức tăng so với năm2010.','Nguồn Bảng19 SGK, đơn vị nghìn tỉ đồng; giá trị sản xuất khác GDP. Bảng chưa nêu hệ giá, chưa đủ kết luận tăng trưởng thực hoặc tách tác động từng nhân tố.',b,'Nguồn: Bảng 19 SGK trong bài; giữ đơn vị, mốc 0 và khoảng cách thời gian 5–5–4 năm.')

b=subtitle('Các hoạt động dùng chung không gian và cần bảo vệ môi trường')
b+=P('M70,160H400Q330,280 410,390Q450,500 390,590H70Z',GOLD)+P('M400,160H930V590H390Q450,500 410,390Q330,280 400,160Z', '#dce7e7')
b+=market(215,285)+T(210,385,'Du lịch · dịch vụ',23,weight=700)+ship(640,270)+T(690,370,'Cảng · vận tải',23,weight=700)+P('M480,480h125l-25,30h-80Z',BLUE)+L(548,420,548,479)+T(660,535,'Thuỷ sản',23,weight=700)
for x,y in [(260,460),(312,485),(350,510)]:b+=tree(x,y,.6)
b+=T(205,572,'Sinh cảnh ven bờ',22)+arrow(310,300,535,300,RED)+arrow(430,510,520,510,RED)
add('coastal-economy','Phối hợp hoạt động kinh tế biển','Bờ biển giả định có khu dịch vụ, tàu vận tải, tàu cá và cây ven bờ; các mũi tên nối hoạt động, không có đường phân định biển.','Du lịch, thuỷ sản, cảng và vận tải cùng sử dụng không gian biển–ven bờ. Phối hợp hạ tầng và bảo vệ sinh cảnh giúp giảm xung đột sử dụng.','Tìm hai hoạt động có thể hỗ trợ nhau và một vấn đề môi trường cần phối hợp quản lí.','Không gian và bố trí hoàn toàn giả định, không theo tỉ lệ; không phải bản đồ địa giới, quy hoạch hoặc đường phân định biển.',b,'Bờ biển và bố trí giả định; không có ranh giới hành chính hoặc đường phân định vùng biển.')

b=subtitle('Ví dụ giả định · cùng thời kì và cùng đơn vị tỉ USD')
b+=globe(500,335)+ship(170,345)+market(850,340)+arrow(245,270,765,270,BLUE)+T(500,235,'Xuất khẩu: 120',26,weight=700)+arrow(765,445,245,445,RED)+T(500,490,'Nhập khẩu: 100',26,weight=700)+T(500,570,'Cán cân = 120 − 100 = +20 tỉ USD',28,weight=700)
add('trade-balance','Đọc xuất khẩu, nhập khẩu và cán cân','Hai luồng mũi tên giả định đối chiều ghi xuất khẩu120 và nhập khẩu100tỉ USD; kết quả cán cân dương20tỉ USD.','Khi cùng phạm vi, thời kì và đơn vị, cán cân xuất, nhập khẩu được tính bằng xuất khẩu trừ nhập khẩu. Tổng kim ngạch là đại lượng khác.','Tính riêng tổng kim ngạch và cán cân của ví dụ; vì sao không dùng chung một phép tính?','Toàn bộ giá trị120/100 là giả định, không phải số liệu Nhật Bản hay Đông Nam Á. Mũi tên không thể hiện tuyến vận tải hoặc cán cân thanh toán.',b,'Ví dụ giả định: tổng kim ngạch = 220, cán cân = +20 tỉ USD; không phải cán cân thanh toán.')

b=subtitle('Sản xuất tập trung cần kết nối các khâu và thị trường')
b+=R(65,220,220,225,GREEN)
for row in range(3):
 for col in range(4):
  x=92+col*48;y=250+row*65;b+=P(f'M{x},{y+25}V{y}M{x},{y+10}q-18,-16-20,0M{x},{y+10}q18,-16 20,0',stroke=INK,width=2)
b+=T(175,500,'Vùng nguyên liệu',23,weight=700)+factory(500,320)+T(500,500,'Sơ chế · chế biến',23,weight=700)+market(835,320)+T(835,500,'Thị trường',23,weight=700)+arrow(305,330,410,330)+arrow(585,330,750,330)
b+=L(175,555,835,555,BLUE,4,dash=True)+T(505,592,'Hạ tầng · bảo quản · thông tin · tiêu chuẩn',23)
add('farm-chain','Liên kết vùng chuyên canh với thị trường','Những luống cây tập trung nối tới nhà máy sơ chế–chế biến và chợ; đường hỗ trợ phía dưới biểu thị hạ tầng, bảo quản, thông tin và tiêu chuẩn.','Sản xuất chuyên canh tạo nguyên liệu tập trung; chế biến và thị trường cần liên kết với hạ tầng, bảo quản và tiêu chuẩn phù hợp.','Theo đường đi của sản phẩm; nêu điều gì có thể xảy ra khi thiếu bảo quản hoặc đầu ra.','Sơ đồ khái quát, không theo tỉ lệ; không đại diện một vùng chuyên canh hoặc loại cây cụ thể. Công nghệ, quy trình thay đổi theo sản phẩm.',b,'Không gian giả định để minh hoạ liên kết sản xuất, không phải bản đồ hoặc số liệu vùng chuyên canh.')


b=subtitle('Cơ sở sản xuất tập trung và sử dụng một phần hạ tầng chung')
b+=R(65,160,865,425,LIGHT,rx=16)+T(500,198,'Ranh giới khu công nghiệp giả định',24,weight=700)
for x in [230,500,770]:b+=factory(x,290)
b+=L(115,440,890,440,BLUE,18)
for x in [230,500,770]:b+=L(x,355,x,440,BLUE,12)
b+=T(180,490,'Đường nội bộ',22)+R(580,488,195,65,GREEN,rx=8)+T(678,527,'Xử lí nước thải',22)+L(735,365,735,480,GREEN,5,dash=True)+L(500,365,610,480,GREEN,5,dash=True)+L(230,365,610,480,GREEN,5,dash=True)
b+=T(500,620,'Hạ tầng dùng chung cần được tổ chức và quản lí.',23)
add('industry-zone','Một khu công nghiệp: nhiều cơ sở liên kết','Ba cơ sở sản xuất nằm trong một ranh giới giả định, có đường nội bộ và hệ thống xử lí nước thải dùng chung.','Khu công nghiệp tập trung các cơ sở sản xuất và dịch vụ hỗ trợ trong ranh giới xác định. Hạ tầng chung cần được tổ chức và quản lí môi trường.','Tìm các cơ sở và hạ tầng dùng chung; nêu vấn đề có thể xảy ra nếu hệ thống xử lí không hoạt động.','Bố trí giả định, không theo tỉ lệ; không phải bản đồ một khu công nghiệp có thật hoặc tiêu chuẩn thiết kế kĩ thuật.',b,'Sơ đồ bố trí giả định; đường nối không đo lưu lượng và không thay thiết kế hạ tầng kĩ thuật.')

# Curate actual textbook nodes. All geographic/synthetic caveats remain explicit per use.
banks={g:json.loads((ROOT/f'src/content/grades/grade{g}.json').read_text()) for g in [11,12]}
placements=[];rationales=[]
def place(id,ti,fig,caption,observation,note='',si=None):
 g=int(id.split('-')[0][3:]);l=next(l for l in banks[g]['lessons'] if l['lessonId']==id);t=l['topics'][ti];node=t if si is None else t['subtopics'][si]
 src=node['sourceIds'];book=[s for s in src if 'sgk' in s or 'kntt' in s];p={'lessonId':id,'sectionId':t['id'],'figureId':fig,'sourceIds':book or src[:1],'caption':caption,'observation':observation}
 if si is not None:p['subtopicIndex']=si
 if note:p['scientificNote']=note
 placements.append(p);rationales.append({'lessonId':id,'nodeTitle':node.get('headingLabel',node['title']),'figureId':fig,'reason':caption,'limits':note})
place('geo11-b01',1,'fill-high-development-profile','Ba chỉ tiêu giả định giúp thấy phát triển có nhiều mặt; đối chiếu riêng các chỉ tiêu và mốc năm của các nhóm nước trong bài.','Tìm trường hợp thu nhập cao hơn nhưng sức khoẻ hoặc giáo dục không cao hơn.','Điểm chuẩn hoá do GEOEASY đặt, không phải dữ liệu quốc gia hay công thức HDI.')
place('geo11-b02',0,'fill-high-global-network','Chuỗi công đoạn khái quát cho thấy sản xuất, thị trường, vốn và tri thức có thể liên kết qua nhiều nền kinh tế.','Theo dòng linh kiện và thông tin; nêu một cơ hội cùng một rủi ro khi các khâu phụ thuộc nhau.','Bố trí giả định; không phải bản đồ hoặc chuỗi của một sản phẩm có thật.',0)
place('geo11-b03',0,'fill-high-global-network','Sơ đồ gợi một chủ đề báo cáo: cơ hội phân công công đoạn và nguy cơ lan truyền gián đoạn trong hội nhập.','Chọn một khâu và nêu bằng chứng cần tìm để kiểm tra cơ hội, thách thức.','Sơ đồ là khung giả thuyết, không tự chứng minh tác động tại một quốc gia.')
place('geo11-b04',1,'fill-high-cooperation','Nước, lương thực, năng lượng và an toàn thông tin có thể liên quan nhiều quốc gia, cần trao đổi và phối hợp.','Nêu một vấn đề không thể giải quyết chỉ bằng hành động đơn lẻ.','Hình khái quát, không phải sơ đồ quyền hạn hoặc thành viên của một tổ chức quốc tế.')
place('geo11-b05',0,'fill-high-knowledge-economy','Kinh tế tri thức gắn việc tạo ra và ứng dụng hiểu biết với đổi mới; dữ liệu thực tế có thể phản hồi cho nghiên cứu.','Tìm khâu tạo tri thức, ứng dụng và phản hồi; nêu một điều kiện cần để ý tưởng thành kết quả.','Sơ đồ khái quát, không bảo đảm mọi hoạt động nghiên cứu đều sinh lợi nhuận.')
place('geo11-b07',1,'human-mine','Mỏ đồng Chuquicamata ở Chi-lê là một ví dụ khai khoáng trong khu vực Mỹ La tinh.','Nhận diện các tầng khai trường và đường vận chuyển; tìm thêm tư liệu nếu muốn biết sản lượng.','Ảnh chỉ phản ánh một mỏ, không đại diện quy mô hoặc tác động của toàn khu vực.',1)
place('geo11-b08',0,'fill-high-development-profile','Báo cáo Bra-xin cần xem cả biến đổi kinh tế và vấn đề xã hội. Hình A/B chỉ minh hoạ vì sao cần nhiều chỉ tiêu.','Chọn hai chỉ tiêu kinh tế–xã hội cần tìm cho báo cáo và ghi rõ năm, nguồn.','Các điểm trong hình hoàn toàn giả định, không phải số liệu Bra-xin.')
place('geo11-b09',2,'fill-high-cooperation','Hợp tác chuyển đổi số và phát triển bền vững của EU đòi hỏi phối hợp nguồn lực, thông tin và quy tắc.','Nêu vai trò của chia sẻ dữ liệu và thoả thuận; tìm nội dung riêng của EU trong phần kiến thức.','Sơ đồ khái quát; không phải thể chế EU, phạm vi euro hoặc Schengen.',2)
place('geo11-b10',0,'fill-mid-production-network','Khi báo cáo công nghiệp Đức, cần xem các cơ sở sản xuất trong quan hệ với nguồn lực, hạ tầng và dịch vụ.','Chọn một liên kết trong hình và nêu loại tư liệu cần tìm để kiểm tra ở Đức.','Mạng cơ sở là giả định, không phải sơ đồ phân bố công nghiệp Đức.')
place('geo11-b13',1,'fill-high-cooperation','Hợp tác ASEAN có nhiều lĩnh vực; hình gợi quan hệ phối hợp để xử lí vấn đề chung giữa các thành viên.','Chọn một hoạt động hợp tác trong bài và nêu vai trò của trao đổi thông tin.','Sơ đồ không thể hiện thể chế hoặc số thành viên ASEAN; đọc thông tin tổ chức theo mốc năm của bài.')
place('geo11-b14',0,'fill-high-trade-balance','Ví dụ giúp phân biệt xuất khẩu, nhập khẩu, tổng kim ngạch và cán cân trước khi xử lí bảng Đông Nam Á.','Đọc riêng hai luồng và tính hai đại lượng khác nhau.','Giá trị trong hình là giả định; số liệu Đông Nam Á giai đoạn2010–2020 đọc từ bảng SGK.')
place('geo11-b17',0,'fill-high-oil-chain','Tư liệu dầu khí Tây Nam Á cần phân biệt trữ lượng, khai thác, chế biến và xuất khẩu trong chuỗi hoạt động.','Nêu vì sao trữ lượng không cùng ý nghĩa với sản lượng khai thác trong năm.','Sơ đồ khái quát; không thể hiện tuyến dầu khí thực hoặc trữ lượng Tây Nam Á.')
place('geo11-b18',2,'fill-mid-density','Sơ đồ cùng diện tích, khác số người giúp đọc khái niệm mật độ trước khi đối chiếu phân bố dân cư Hoa Kỳ.','Phân biệt số dân với mật độ; đối chiếu riêng những nơi tập trung dân cư trong phần học.','Ô và số người giả định, không phải bản đồ hoặc mật độ Hoa Kỳ.',2)
place('geo11-b19',1,'fill-mid-production-network','Công nghiệp Hoa Kỳ được kết nối với nguyên liệu, công nghệ, lao động, thị trường và dịch vụ.','Theo một luồng đầu vào–sản xuất–dịch vụ; nêu dữ kiện cần thêm để biết quy mô một cơ sở.','Mạng sản xuất giả định, không phải bản đồ công nghiệp Hoa Kỳ.',1)
place('geo11-b20',2,'fill-mid-density','Mật độ là số dân trên một đơn vị diện tích. Dùng cách đọc này để đối chiếu sự khác biệt phía tây–phía đông U-ran trong bài Nga.','Đọc mẫu số diện tích và phân biệt nơi thưa dân với nơi ít dân tuyệt đối.','Các ô chỉ là ví dụ giả định, không phải bản đồ dân cư Liên bang Nga.',0)
place('geo11-b21',0,'fill-high-oil-chain','Ngành dầu khí Nga gồm các hoạt động liên kết từ khai thác tới chế biến, vận tải và thị trường.','Phân biệt vai trò từng khâu và nêu một rủi ro có thể lan truyền khi một khâu gián đoạn.','Sơ đồ khái quát, không xác lập tuyến đường ống hoặc số liệu khai thác của Nga.',1)
place('geo11-b22',0,'fill-high-two-units','Trước khi vẽ số liệu dầu và khí của Nga, cần tách chỉ tiêu, đơn vị và thang đo.','Giải thích vì sao không cộng lượng dầu tính bằng tấn với khí tính bằng mét khối.','Toàn bộ giá trị A/B giả định; dùng bảng SGK cho số liệu Nga2000–2020.')
place('geo11-b25',0,'fill-high-trade-balance','Xuất và nhập khẩu là một phần của kinh tế đối ngoại. Hình giúp phân biệt cán cân với tổng kim ngạch trước khi tìm tư liệu Nhật Bản.','Tính tổng và hiệu của hai giá trị; phân biệt tiếp với FDI và ODA trong bài.','Giá trị giả định, không phải thương mại Nhật Bản; cán cân xuất, nhập khẩu khác cán cân thanh toán.')
place('geo11-b26',2,'fill-mid-density','Mật độ giúp xem xét mức tập trung dân trên diện tích; đối chiếu riêng sự khác biệt Đông–Tây ở Trung Quốc theo tư liệu trong bài.','Nêu thông tin cần có để so sánh mật độ của hai địa bàn.','Ô và số người là giả định, không phải bản đồ hoặc số liệu Trung Quốc.',0)
place('geo11-b27',1,'fill-mid-production-network','Công nghiệp Trung Quốc liên kết đầu vào, cơ sở sản xuất và thị trường; hạ tầng và dịch vụ hỗ trợ mạng liên kết.','Tìm một quan hệ cần kiểm tra bằng tư liệu phân bố công nghiệp của bài.','Bố trí là giả định, không phải bản đồ công nghiệp Trung Quốc.',1)
place('geo11-b28',1,'fill-mid-research-evidence','Để báo cáo duyên hải Trung Quốc, dữ liệu phải cùng phạm vi11địa phương, chỉ tiêu, đơn vị và mốc năm.','Chỉ ra thông tin nhận diện dữ liệu cần kiểm tra trước khi cộng các địa phương.','Hình minh hoạ phương pháp; không tự xác lập địa giới hoặc giải thích nguyên nhân tăng GDP.')
place('geo11-b30',2,'fill-mid-urban-network','Đô thị, dân cư và dịch vụ ở Nam Phi cần được xem xét cùng việc làm, nước, hạ tầng và cơ hội tiếp cận.','Tìm một dịch vụ thiết yếu và nêu vì sao chỉ tiêu bình quân chưa cho hoàn cảnh từng cộng đồng.','Không gian giả định, không phải bản đồ hoặc ảnh đô thị Nam Phi.')
place('geo11-b31',1,'fill-high-mineral-chain','Công nghiệp dựa vào khoáng sản ở Nam Phi cần liên kết tài nguyên với chế biến, năng lượng, hạ tầng và thị trường.','Nêu một điều kiện ngoài tài nguyên cần để phát triển chế biến.','Chuỗi khái quát, không phải mỏ hoặc cơ sở cụ thể ở Nam Phi.',1)

# Grade12 plan retained only after checking IDs/source links against the actual bank.
plan=json.loads((WORK/'grade12-plan.json').read_text());midmap={'fill-mid-age-structure':'fill-mid-population-age','fill-mid-labour-sectors':'fill-mid-labour','fill-mid-evidence':'fill-mid-research-evidence','fill-mid-supply-network':'fill-mid-production-network','fill-mid-industry-cluster':'fill-mid-production-network','fill-mid-post-telecom':'fill-mid-digital-postal','fill-high-urban-services':'fill-mid-urban-network'}
for p in plan:
 fig=p.get('proposedFigureId',p.get('existingFigureId'));fig=midmap.get(fig,fig)
 if p['lessonId']=='geo12-b14':fig='fill-high-farm-chain'
 if p['lessonId']=='geo12-b08':
  fig='fill-mid-labour';p.update(sectionId='geo12-b08-sgk2-t3',caption='Có việc, thất nghiệp và ngoài lực lượng lao động là những trạng thái khác nhau; thiếu việc làm là vấn đề của người đã có việc theo tiêu chí thống kê.',observation='Vì sao chưa có việc chưa đủ để kết luận một người thất nghiệp?',scientificNote='Sơ đồ giúp đọc khái niệm, không thể hiện số người hoặc tỉ lệ việc làm Việt Nam.');p.pop('subtopicIndex',None)
 if p['lessonId'] in ['geo12-b16','geo12-b18']:
  fig='fill-high-industry-zone';p['caption']='Các cơ sở công nghiệp và dịch vụ hỗ trợ có thể tập trung trong một ranh giới xác định, dùng chung đường và một phần hạ tầng.';p['observation']='Tìm các cơ sở, đường nội bộ và hệ thống xử lí; nêu một nhu cầu quản lí môi trường.';p['scientificNote']='Bố trí hoàn toàn giả định, không phải bản đồ hoặc hiện trạng một khu công nghiệp Việt Nam.'
 if p['lessonId']=='geo12-b26':
  fig='fill-high-coastal-economy';p.update(sectionId='geo12-b26-sgk2-t1',caption='Sơ đồ gợi các hoạt động để chọn đề tài kinh tế biển Đồng bằng sông Hồng: cảng–vận tải, du lịch hoặc thuỷ sản cùng cần phối hợp sử dụng không gian.',observation='Chọn một hoạt động và nêu tư liệu cần tìm để kiểm tra tiềm năng, thực trạng của vùng.',scientificNote='Không gian giả định, không phải bản đồ cảng, luồng tàu hoặc quy hoạch kinh tế biển Đồng bằng sông Hồng.');p.pop('subtopicIndex',None)
 if p['lessonId']=='geo12-b32':
  fig='root-mekong-delta';p.update(sectionId='geo12-b32-sgk2-t2',caption='Ảnh vệ tinh đồng bằng sông Cửu Long tháng2/2025 giúp nhận diện mạng sông, kênh và các cửa sông để đặt câu hỏi nghiên cứu về nước và sinh kế.',observation='Tìm mạng sông và cửa biển; cần thêm chuỗi quan trắc nào để đánh giá hạn, mặn hoặc ngập?',scientificNote='Một ảnh chỉ phản ánh cảnh quan tại một thời điểm; không tự chứng minh xu hướng biến đổi khí hậu, độ mặn hoặc nguyên nhân ngập.');p.pop('subtopicIndex',None)
 if p['lessonId']=='geo12-b33':
  fig='fill-high-coastal-economy';p.update(sectionId='geo12-b33-sgk2-t3',caption='Du lịch, thuỷ sản, cảng và vận tải cùng sử dụng không gian biển–ven bờ; khai thác tổng hợp cần phối hợp hạ tầng và bảo vệ sinh cảnh.',observation='Tìm hai hoạt động có thể hỗ trợ nhau và một xung đột sử dụng cần quản lí.',scientificNote='Không gian hoàn toàn giả định, không theo tỉ lệ; không phải bản đồ địa giới, quy hoạch hoặc đường phân định biển.');p.pop('subtopicIndex',None)
 if p['lessonId']=='geo12-b20':fig='fill-mid-services';p['caption']='Vận tải, trao đổi thông tin và các dịch vụ phục vụ đời sống có vai trò hỗ trợ sản xuất, đáp ứng nhu cầu xã hội.';p['observation']='Chọn một dịch vụ trong hình và nêu hoạt động sản xuất hoặc nhu cầu đời sống mà dịch vụ đó hỗ trợ.'
 # Plans may use a generic report-evidence figure; preserve clear limits and the chosen topical task.
 ti=next(i for i,t in enumerate(next(l for l in banks[12]['lessons'] if l['lessonId']==p['lessonId'])['topics']) if t['id']==p['sectionId'])
 place(p['lessonId'],ti,fig,p['caption'],p['observation'],p.get('scientificNote',''),p.get('subtopicIndex'))
missing={l['lessonId'] for l in json.loads((WORK.parent/'missing-lessons.json').read_text()) if l['grade'] in [11,12]}
assert {p['lessonId'] for p in placements}==missing,(missing-{p['lessonId'] for p in placements})
assert len(placements)==45
(WORK/'manifest.json').write_text(json.dumps({'figures':assets,'placements':placements},ensure_ascii=False,indent=2)+'\n')
(WORK/'rationales.json').write_text(json.dumps(rationales,ensure_ascii=False,indent=2)+'\n')
report=[]
for p in sorted(OUT.glob('high-*.svg')):
 b=p.read_bytes();report.append({'file':p.name,'bytes':len(b),'gzipBytes':len(gzip.compress(b,compresslevel=9,mtime=0)),'sha256':hashlib.sha256(b).hexdigest()})
rep={'figures':len(assets),'placements':len(placements),'assets':report,'totalBytes':sum(a['bytes'] for a in report),'totalGzipBytes':sum(a['gzipBytes'] for a in report),'sourceEvidence':'Actual topic/subtopic text and sourceIds in grade11/grade12 banks; B15/B19 numeric values independently matched to bank paragraphs.'}
assert rep['totalGzipBytes']<=25000,rep['totalGzipBytes']
(WORK/'asset-report.json').write_text(json.dumps(rep,ensure_ascii=False,indent=2)+'\n');print(json.dumps(rep,ensure_ascii=False)[:800])
