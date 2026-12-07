import json,math,gzip,hashlib,html,re
from pathlib import Path
R=Path('/workspace/sites/geoeasy');W=Path('/workspace/work/illustrations-completion-20261206/mid');O=R/'public/assets/geoeasy/lessons/completion'
W.mkdir(parents=True,exist_ok=True);O.mkdir(parents=True,exist_ok=True)
def clean(s):
 s=str(s);s=re.sub(r'(?<=[A-Za-zÀ-ỹ])(?=\d)|(?<=\d)(?=[A-Za-zÀ-ỹ])',' ',s);return re.sub(r',(?=[^\s])',', ',s)
INK='#202723';G='#87a58c';B='#89aaba';Y='#c9ae65';P='#a4a0b8';RED='#c58572';PAPER='#f4f3ed'
def t(x,y,s,size=24,anchor='middle',weight=400,fill=INK):return f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" font-weight="{weight}" fill="{fill}">{html.escape(clean(s))}</text>'
def ml(x,y,ss,size=23,gap=30):return ''.join(t(x,y+i*gap,s,size) for i,s in enumerate(ss.split('|')))
def path(d,fill='none',stroke=INK,sw=3,extra=''):return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>'
def rect(x,y,w,h,fill='none',stroke=INK,rx=0):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
def circle(x,y,r,fill='none',stroke=INK):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
def arrow(x1,y1,x2,y2,color=INK,dash=False):
 a=math.atan2(y2-y1,x2-x1);r=12
 return path(f'M{x1},{y1}L{x2},{y2}',stroke=color,extra='stroke-dasharray="8 6"' if dash else '')+path(f'M{x2-r*math.cos(a-.5):.1f},{y2-r*math.sin(a-.5):.1f}L{x2},{y2}L{x2-r*math.cos(a+.5):.1f},{y2-r*math.sin(a+.5):.1f}',stroke=color)
def person(x,y,scale=1,color=INK):return f'<g transform="translate({x} {y}) scale({scale})">'+circle(0,0,9,color,color)+path('M-14,20Q0,8 14,20L19,47H-19Z',color,color)+path('M-9,47L-9,70M9,47L9,70',stroke=color,sw=6)+'</g>'
def house(x,y,s=1,color=Y):return f'<g transform="translate({x} {y}) scale({s})">'+rect(-35,0,70,55,color)+path('M-48,0L0,-42L48,0Z',color)+rect(-7,25,15,30,PAPER)+rect(-24,12,12,12,PAPER)+'</g>'
def factory(x,y,s=1,color=B):return f'<g transform="translate({x} {y}) scale({s})">'+path('M-50,45V-5L-17,-25V-5L15,-25V-5H47V45Z',color)+rect(28,-60,13,55,color)+''.join(rect(xx,15,12,15,PAPER) for xx in [-35,-10,15])+'</g>'
def tree(x,y,s=1):return f'<g transform="translate({x} {y}) scale({s})">'+path('M0,0V65',stroke=INK,sw=8)+circle(0,-10,36,G)+circle(-24,8,23,G)+circle(24,8,23,G)+'</g>'
def book(x,y,s=1):return f'<g transform="translate({x} {y}) scale({s})">'+path('M0,-20Q-20,-40 -55,-25V35Q-20,20 0,35Q20,20 55,35V-25Q20,-40 0,-20Z',Y)+path('M0,-20V35')+'</g>'
def phone(x,y,s=1):return f'<g transform="translate({x} {y}) scale({s})">'+rect(-27,-55,54,105,B,rx=8)+rect(-19,-39,38,65,PAPER)+circle(0,39,4,INK)+'</g>'
def cloud(x,y,s=1):return f'<g transform="translate({x} {y}) scale({s})">'+path('M-55,20Q-75,-10 -45,-23Q-38,-56 -6,-47Q22,-65 39,-32Q75,-28 60,15Z',B)+'</g>'
ALTS={
'population-age':'Ba hình biểu tượng minh họa nhóm 0–14, 15–64 và từ 65 tuổi; kích thước hình không biểu thị tỉ trọng dân số.',
'density':'Hai khu giả định cùng 100 km², lần lượt có 4.000 và 8.000 người; mật độ tương ứng 40 và 80 người/km².',
'labour':'Ba cụm biểu tượng phân biệt có việc, thất nghiệp và ngoài lực lượng lao động; người có việc vẫn có thể thiếu giờ làm.',
'research-evidence':'Tư liệu ghi cơ quan, năm, chỉ tiêu, đơn vị và địa bàn được chuyển thành bảng giả định A bằng 20, B bằng 40 rồi thành hai cột.',
'disaster-risk':'Mặt cắt giả định có mưa, dòng nước và hai ngôi nhà ở nền thấp và nền cao, minh họa mức phơi bày khác nhau.',
'urban-network':'Các điểm dân cư, dịch vụ, giáo dục và sản xuất được nối bằng đường cùng mũi tên chỉ trao đổi.',
'maritime-rights':'Đường cơ sở, lãnh hải 12 hải lí, vùng tiếp giáp đến 24 hải lí và giới hạn tối đa 200 hải lí của vùng đặc quyền kinh tế.',
'cartographic-key':'Một phạm vi giả định có điểm dân cư hình tròn, mỏ hình tam giác và nhà máy hình vuông, kèm chú giải tương ứng.',
'tectonic-edges':'Ba khung minh họa tách giãn, một trường hợp hội tụ có hút chìm và trượt bằng với mũi tên hướng chuyển động tương đối.',
'annual-river-flow':'Biểu đồ đường với 12 tháng và trục lưu lượng 0–120 m³/s; số liệu giả định cao nhất ở tháng 7.',
'systems-cycle':'Các mũi tên nối mưa từ không khí xuống đất, nước trong đất tới rễ cây và thoát hơi trở lại không khí.',
'economic-sectors':'Hai thanh 100% giả định A gồm 25%, 35%, 40%; B gồm 15%, 35%, 50%, chia theo ba nhóm ngành có màu riêng.',
'proportional-pies':'Hai hình tròn có tổng giả định 100 và 200; bán kính hình sau bằng căn bậc hai của 2 lần hình trước, mỗi hình chia ba nhóm.',
'production-network':'Một cơ sở sản xuất nhận nguyên liệu, lao động, tri thức và thông tin, rồi chuyển sản phẩm tới thị trường.',
'industry-sites':'Ba cụm hình minh họa một điểm công nghiệp, khu có phạm vi và hạ tầng chung, trung tâm gắn với đô thị cùng các liên kết.',
'services':'Xe hàng, điện thoại, sách và cơ sở y tế minh họa vận tải, thông tin, giáo dục và y tế.',
'digital-postal':'Hai khung đối chiếu bưu gửi được vận chuyển tới người nhận với thông tin trao đổi giữa hai điện thoại.',
'capital-flows':'Người gửi, ngân hàng và người sản xuất liên hệ qua các hoạt động tiết kiệm, vay vốn và thanh toán.',
'sustainability':'Tài nguyên vào cơ sở sản xuất và trở thành sản phẩm; một phần vật chất quay lại qua thu gom, xử lí và tái sử dụng, còn phần thải cần quản lí.'}

def frame(key,title,desc,body,foot):
 s=f'<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700" viewBox="0 0 1000 700" role="img" aria-labelledby="title desc"><title id="title">{html.escape(clean(title))}</title><desc id="desc">{html.escape(clean(desc))}</desc><style>text{{font-family:DejaVu Sans,Arial,sans-serif}}path{{stroke-linejoin:round;stroke-linecap:round}}</style>'+rect(0,0,1000,700,PAPER,PAPER)+t(42,44,'GEOEASY · SƠ ĐỒ HỌC TẬP',20,'start')+t(42,92,title,32,'start',700)+body+path('M42,621H958',stroke='#afb6ae',sw=1)+ml(500,652,foot,20,26)+'</svg>'
 p=O/f'mid-{key}.svg';p.write_text(s);return p
F=[]
def add(key,title,alt,caption,obs,note,body,foot='Sơ đồ khái quát; không theo tỉ lệ.'):
 alt=ALTS[key]
 p=frame(key,title,alt,body,foot)
 F.append({'id':'fill-mid-'+key,'title':title,'src':'/assets/geoeasy/lessons/completion/'+p.name,'width':1000,'height':700,'kind':'diagram','reviewStatus':'in_review','alt':alt,'caption':caption,'observation':obs,'scientificNote':note,'credit':{'author':'GEOEASY','label':'Sơ đồ học tập GEOEASY','url':'','license':'Minh họa gốc GEOEASY','licenseUrl':'','changes':'Đồ họa gốc, biên soạn theo kiến thức và nguồn ở đề mục được gắn.'}})
# Age groups: no equal-width population implication, and no legal working-age claim.
b=''
for x,c,age,label in [(190,Y,'0–14 tuổi','Trẻ em'),(500,B,'15–64 tuổi','Nhóm tuổi giữa'),(810,P,'Từ 65 tuổi','Người cao tuổi')]:
 b+=circle(x,295,90,c)+person(x,255,1.05)+t(x,445,age,30,weight=700)+t(x,488,label,24)
b+=t(500,565,'Cùng một dân số có thể chia theo các nhóm tuổi thống kê.',24)
add('population-age','Nhận diện các nhóm tuổi','Ba nhóm tuổi thống kê 0–14,15–64 và từ65 tuổi; hình không thể hiện tỉ trọng.', 'Ba nhóm tuổi giúp đọc cơ cấu dân số. Cần dùng số liệu và năm thống kê để biết tỉ trọng từng nhóm.','Phân biệt tên nhóm tuổi với số lượng người trong mỗi nhóm.','Đây là cách chia nhóm tuổi thống kê; không đồng nhất nhóm15–64 với lực lượng lao động hoặc tuổi nghỉ hưu. Diện tích các hình không biểu thị số dân.',b,'Phân nhóm khái niệm, không biểu thị tỉ trọng hay dân số thực.')
# Same area, explicit marker units.
b=''
for x,count,den,name in [(90,4,40,'A'),(550,8,80,'B')]:
 b+=rect(x,180,360,285,'#e5e9de')+t(x+180,160,f'Khu {name}: 100 km²',27,weight=700)
 for i in range(count):b+=person(x+65+(i%4)*75,235+(i//4)*100,.65)
 b+=t(x+180,520,f'{count} 000 người ÷ 100 km²',24)+t(x+180,563,f'= {den} người/km²',29,weight=700)
add('density','Cùng diện tích, mật độ khác nhau','Hai khu giả định cùng100km² có4000 và8000người; mỗi biểu tượng bằng1000người.','Ví dụ giả định: hai khu có diện tích bằng nhau nhưng số dân khác nhau, nên mật độ dân số khác nhau.','Đối chiếu số dân, diện tích và kết quả tính của từng khu.','Số liệu giả định; mỗi biểu tượng đại diện1000 người. Mật độ là giá trị bình quân, không mô tả mọi điểm dân cư trong khu.',b,'Ví dụ giả định · mỗi biểu tượng = 1 000 người · không phải địa bàn thật.')
# Employment criteria visible, without asserting age/legal categories.
b=person(195,250,1.25)+factory(195,420,.85)+ml(195,520,'Có việc|Có thể thiếu giờ làm',24)+person(500,250,1.25)+circle(527,380,27,B)+path('M547,400L580,433',sw=7)+ml(500,520,'Thất nghiệp|Đang tìm và sẵn sàng làm',23)+person(810,250,1.25)+book(810,410,.8)+ml(810,520,'Ngoài lực lượng lao động|Theo tiêu chí thống kê',23)
b+=path('M85,165H310M85,165V190M310,165V190',sw=2)+t(195,145,'Có việc làm',26,weight=700)+t(500,145,'Chưa có việc',26,weight=700)+t(810,145,'Phân loại cần dữ kiện',26,weight=700)
add('labour','Đọc đúng trạng thái lao động','Ba nhóm hoạt động minh họa có việc, thất nghiệp và ngoài lực lượng lao động; có việc có thể thiếu giờ làm.','Trạng thái lao động cần được xác định bằng tiêu chí thống kê, không thể suy chỉ từ hình ảnh hoặc nghề nghiệp.','Vì sao chưa có việc chưa đủ để kết luận một người thất nghiệp?','Sơ đồ giản lược; thất nghiệp còn đòi hỏi đang tìm và sẵn sàng làm việc. Thiếu việc làm là trạng thái của người đã có việc theo tiêu chí về giờ và nhu cầu làm thêm.',b,'Phân nhóm khái niệm; hình không biểu thị quy mô hoặc tỉ lệ.')
# Actual evidence-to-visual transformation, not merely step boxes.
b=rect(80,190,190,290,'#fff')+t(175,232,'Nguồn tư liệu',24,weight=700)+ml(175,285,'Cơ quan · năm|Chỉ tiêu · đơn vị|Địa bàn · phạm vi',20)+path('M108,390H240M108,418H220',sw=2)
b+=arrow(290,330,345,330)+rect(365,240,190,180,'#fff')+path('M365,295H555M365,355H555M455,240V420',sw=2)+t(410,280,'A',22)+t(505,280,'20',22)+t(410,337,'B',22)+t(505,337,'40',22)+t(460,465,'Bảng giả định',24)
b+=arrow(575,330,630,330)+path('M675,460V190M675,460H920',sw=3)+rect(715,340,60,120,B)+rect(825,220,60,240,G)+t(745,320,'20',22)+t(855,200,'40',22)+t(745,493,'A',22)+t(855,493,'B',22)+t(797,550,'Nhận xét từ bằng chứng',23)+t(500,582,'Giữ cùng chỉ tiêu, thời điểm, đơn vị và phạm vi khi so sánh.',22)
add('research-evidence','Từ nguồn đến bảng và biểu đồ','Một trang nguồn có cơ quan,năm,đơn vị,địa bàn; bảng giả địnhA20B40 chuyển thành hai cột đúng chiều cao.','Nguồn được kiểm tra rồi mới chuyển thành bảng, hình và nhận xét. Những bước này giúp người đọc kiểm tra được kết luận.','Vì sao phải giữ đơn vị và phạm vi khi chuyển số liệu sang biểu đồ?','Các giá trị20 và40 hoàn toàn giả định, cùng một đơn vị quy ước. Hình minh họa thao tác xử lí tư liệu, không phải kết quả của một địa phương.',b,'Ví dụ dữ liệu giả định A = 20, B = 40; cùng một đơn vị quy ước.')
# Flood exposure + altitude rather than dramatic disaster photo.
b=cloud(240,195,1.1)+''.join(arrow(x,245,x-15,300,B) for x in [180,240,300])+path('M55,500L370,500L600,315L945,315L945,580H55Z','#ddcfaa')+path('M55,425Q150,405 245,425T435,425',stroke=B,sw=35)+house(270,445,1.0,RED)+house(770,262,1.0,G)+path('M60,425H940',stroke=B,sw=2,extra='stroke-dasharray="7 7"')+ml(300,535,'Nơi thấp, gần dòng chảy|Cần xét nguy cơ ngập',23)+ml(775,490,'Vị trí và điều kiện khác nhau|Mức phơi bày khác nhau',23)
add('disaster-risk','Vị trí làm thay đổi mức phơi bày','Mưa trên một mặt cắt giản lược; nhà ở vùng thấp cạnh dòng nước và nhà trên nền cao có điều kiện phơi bày khác nhau.','Thiệt hại thiên tai không chỉ phụ thuộc hiện tượng tự nhiên mà còn liên quan nơi ở, hạ tầng và khả năng chuẩn bị.','Cùng một trận mưa, vì sao các vị trí có thể chịu tác động khác nhau?','Sơ đồ giả định về vị trí và dòng nước, không dự báo độ ngập hoặc tuyến sơ tán. Đánh giá nguy cơ thực tế cần dữ liệu địa hình, mưa, công trình và hướng dẫn chuyên môn.',b,'Mặt cắt giả định; không phải bản đồ nguy cơ hay hướng dẫn sơ tán.')
# Urban networks pictorial nodes.
b=path('M120,465Q350,470 480,335T870,340',stroke='#8a8f88',sw=18)+path('M480,335L680,170',stroke='#8a8f88',sw=12)
for x,y,name in [(160,395,'Khu dân cư'),(490,260,'Dịch vụ trung tâm'),(840,275,'Sản xuất')]:
 b+=house(x,y,.8)+house(x+70,y+15,.55)+t(x+30,y+115,name,24)
b+=book(680,165,.6)+t(690,260,'Giáo dục',23)+arrow(250,475,385,398,B)+arrow(610,355,735,355,B)+t(500,560,'Người · hàng hóa · thông tin liên hệ giữa các điểm dân cư',24)
add('urban-network','Đô thị trong mạng lưới liên kết','Các khu dân cư, dịch vụ, giáo dục và sản xuất được nối bằng đường; mũi tên minh họa trao đổi.','Đô thị tập trung nhiều chức năng và liên hệ với các điểm dân cư xung quanh thông qua giao thông cùng các dòng trao đổi.','Nhận diện chức năng và mối liên hệ thay vì chỉ đếm nhà cao tầng.','Mạng lưới giả định, không phải bản đồ đô thị cụ thể; kích thước biểu tượng không thể hiện số dân hay cấp đô thị.',b,'Mạng lưới giả định; mũi tên chỉ liên hệ, không đo lưu lượng hay cự li.')
# Legal maritime bands overlap accurately; no territorial boundary map.
b=rect(65,235,105,260,Y)+path('M170,235Q145,340 170,495',stroke=INK,sw=3)+rect(170,235,40,260,B)+rect(210,235,180,260,'#afd1dc')+rect(390,235,530,260,'#d3e1e4')+path('M210,190V515',stroke=INK,sw=4)+t(210,170,'Đường cơ sở',24)+ml(95,350,'Vùng|đất',22)+ml(300,325,'Lãnh hải|Chủ quyền',25)+ml(680,315,'Vùng đặc quyền kinh tế|Quyền chủ quyền, quyền tài phán',24)+rect(390,375,125,120,'none',INK)+t(452,410,'Tiếp giáp',20)+t(452,438,'lãnh hải',20)
for x,n in [(210,'0'),(390,'12'),(515,'24'),(920,'Tối đa 200')]:b+=path(f'M{x},495V525',sw=2)+t(x,555,n,22,weight=700)
b+=t(750,590,'Khoảng cách tính từ đường cơ sở (hải lí)',22)+path('M180,235L100,205',sw=2)+t(90,195,'Nội thuỷ',22)
add('maritime-rights','Vùng nước và chế độ pháp lí','Sơ đồ đường cơ sở, lãnh hải 12 hải lí, vùng tiếp giáp đến 24 và giới hạn EEZ tối đa 200; vùng tiếp giáp chồng lên phần đầuEEZ.','Chế độ pháp lí các vùng biển khác nhau. Khoảng cách được tính từ đường cơ sở; vùng tiếp giáp và vùng đặc quyền kinh tế có thể chồng lên cùng một phần nước.','Phân biệt chủ quyền ở lãnh hải với quyền chủ quyền và quyền tài phán ở vùng đặc quyền kinh tế.','Sơ đồ giản lược, không theo tỉ lệ và không là bản đồ phân định biển. 200 hải lí là giới hạn ngoài tối đa của vùng đặc quyền kinh tế; vùng chồng lấn cần phân định. Không thể hiện giới hạn thềm lục địa.',b,'Sơ đồ pháp lí khái quát, không theo tỉ lệ; không xác lập đường phân định biển.')
# Cartographic symbol key.
b=path('M75,210L400,165L565,280L510,495L165,520Z','#e5eadf',sw=2)+path('M100,420Q270,265 520,350',stroke=B,sw=7)
for x,y,r in [(180,275,8),(355,385,14),(470,250,20)]:b+=circle(x,y,r,RED)
for x,y in [(280,250),(405,450)]:b+=path(f'M{x},{y-14}L{x-15},{y+12}H{x+15}Z',Y)
b+=rect(220,430,25,25,P)+t(775,190,'Chú giải giả định',27,weight=700)+circle(670,265,14,RED)+t(790,274,'Điểm dân cư',24)+path('M670,330L655,356H685Z',Y)+t(795,355,'Mỏ khoáng sản',24)+rect(658,414,25,25,P)+t(795,435,'Nhà máy',24)+ml(775,515,'Hình dạng · màu sắc|Kích thước theo chú giải',22)
add('cartographic-key','Đọc kí hiệu theo chú giải','Một sơ đồ giả định có điểm dân cư hình tròn,mỏ hình tam giác,nhà máy hình vuông và chú giải tương ứng.','Kí hiệu giúp tìm vị trí và phân biệt đối tượng. Hình dạng, màu hoặc kích thước chỉ được giải nghĩa theo chú giải của bản đồ đang đọc.','Đối chiếu ba loại kí hiệu trong hình với chú giải.','Phạm vi và đối tượng đều giả định, không phải bản đồ hành chính. Chú giải này là ví dụ, không quy định kí hiệu cho mọi bản đồ. Chưa có quy ước giá trị theo kích thước chấm nên không suy ra số dân.',b,'Sơ đồ và quy ước kí hiệu giả định; không đo khoảng cách hoặc diện tích.')
# Plate edges: each panel explicitly different.
b=''
# Divergent, oceanic conceptual section
b+=t(170,175,'Tách giãn',28,weight=700)+rect(55,315,105,75,B)+rect(180,315,105,75,B)+path('M160,390L170,340L180,390Z',RED)+arrow(135,275,80,275)+arrow(205,275,260,275)+arrow(170,465,170,390,RED)+t(170,525,'Vật chất đi lên',22)
# Convergent with subduction
b+=t(505,175,'Hội tụ: một trường hợp',25,weight=700)+path('M360,315H470L625,435L600,470L455,375H360Z',B)+path('M490,305H645V360H555L490,330Z',Y)+arrow(385,265,445,265)+arrow(615,265,555,265)+t(505,525,'Hút chìm',22)
# transform plan view
b+=t(820,175,'Trượt bằng',28,weight=700)+rect(710,300,90,145,G)+rect(812,300,90,145,Y)+path('M806,285V463',extra='stroke-dasharray="8 6"')+arrow(750,420,750,325)+arrow(858,325,858,420)+t(820,525,'Trượt ngang tương đối',22)
b+=t(500,584,'Mũi tên chỉ hướng chuyển động tương đối của các mảng.',23)
add('tectonic-edges','Ba kiểu tiếp xúc giữa các mảng','Ba khung minh họa tách giãn, hội tụ có hút chìm và trượt bằng với mũi tên hướng tương đối.','Các mảng có thể tách xa, tiến lại hoặc trượt ngang tương đối. Hút chìm là một trường hợp hội tụ, không phải mọi nơi hội tụ đều có cùng cấu hình.','So sánh hướng hai mũi tên ở từng khung.','Sơ đồ giản lược, không theo tỉ lệ kích thước hay tốc độ; hai khung đầu là mặt cắt, trượt bằng là nhìn từ trên. Không dùng hình để xác định vị trí động đất hoặc núi lửa cụ thể.',b,'Hai khung đầu: mặt cắt; trượt bằng: nhìn từ trên. Không theo tỉ lệ.')
# Monthly discharge.
vals=[20,18,15,12,30,80,100,90,70,50,30,25];pts=[];b=t(110,160,'m³/s',23)
for val in [0,40,80,120]:
 y=530-val*2.7;b+=path(f'M110,{y}H920',stroke='#bdc6be',sw=1)+t(85,y+7,str(val),21)
b+=path('M110,190V530H930',sw=3)
for i,v in enumerate(vals):
 x=130+i*69;pts.append((x,530-v*2.7));b+=t(x,563,str(i+1),21)
b+=path('M'+'L'.join(f'{x},{y:.1f}' for x,y in pts),stroke=B,sw=5)+''.join(circle(x,round(y,1),4,B) for x,y in pts)+t(515,600,'Tháng',23)
add('annual-river-flow','Đọc lưu lượng nước theo tháng','Biểu đồ đường12tháng có trục lưu lượngm³/s từ0đến120;số liệu hoàn toàn giả định, cao nhất tháng7.','Biểu đồ đường nối các giá trị theo tháng giúp nhận xét mức cao, thấp và sự thay đổi trong năm.','Đọc tháng có lưu lượng lớn nhất, nhỏ nhất rồi đối chiếu đơn vị của trục đứng.','Số liệu giả định, không đại diện một con sông hoặc năm thực tế. Dùng đúng dữ liệu SGK khi tính mùa lũ, mùa cạn hoặc lưu lượng trung bình.',b,'Ví dụ giả định; trục tung: m³/s; trục hoành: tháng1–12.')
# Nature-water link.
b=cloud(235,210,1.1)+tree(760,360,1.6)+path('M90,515Q330,490 520,520T930,515V575H90Z',Y)+path('M760,460L700,550M760,460L820,550M760,460L750,565',stroke=INK,sw=4)+arrow(250,270,250,510,B)+arrow(320,535,680,535,B)+arrow(785,300,785,190,B)+arrow(705,175,340,175,B)+t(185,350,'Mưa',24)+t(485,560,'Nước trong đất',24)+t(865,250,'Thoát hơi',24)+t(515,150,'Không khí',24)+t(500,600,'Đất và sinh vật liên hệ với nước, không khí.',24)
add('systems-cycle','Theo đường đi của nước qua các thành phần','Mưa xuống đất, nước trong đất được rễ cây hấp thu và một phần trở lại không khí do thoát hơi.','Nước, đất, không khí và sinh vật có quan hệ trao đổi. Thay đổi ở một thành phần có thể tác động tới các thành phần khác.','Theo các mũi tên để giải thích một mối liên hệ, không chỉ liệt kê tên thành phần.','Sơ đồ khái quát một số đường trao đổi nước, không mô tả đầy đủ vòng tuần hoàn hoặc toàn bộ vật chất và năng lượng trong vỏ địa lí.',b)
# Sector percentages all fictional and indicator not predetermined.
b=t(500,155,'Ví dụ giả định về tỉ trọng các nhóm ngành',24)
for y,vals,name in [(230,[25,35,40],'A'),(360,[15,35,50],'B')]:
 x=120;b+=t(75,y+57,name,30,weight=700)
 for c,v in zip([G,B,Y],vals):b+=rect(x,y,v*8,85,c)+t(x+v*4,y+55,f'{v}%',26,weight=700);x+=v*8
for x,c,lab in [(60,G,'Nông, lâm, thuỷ sản'),(400,B,'CN và xây dựng'),(750,Y,'Dịch vụ')]:b+=rect(x,495,22,22,c)+t(x+35,515,lab,22,anchor='start')
b+=t(500,575,'Mỗi thanh = 100%; cần ghi rõ chỉ tiêu được chia cơ cấu.',23)
add('economic-sectors','So sánh cơ cấu theo nhóm ngành','Hai thanh100% giả định:A25–35–40 vàB15–35–50; nônglâmthuỷsản,côngnghiệpxâydựng,dịchvụ có màu riêng.','Biểu đồ cơ cấu cho biết phần của từng nhóm trong một tổng. Khi tỉ trọng một nhóm tăng, chưa đủ kết luận giá trị tuyệt đối của nhóm đó tăng.','Tìm nhóm tăng tỉ trọng và giải thích vì sao cần biết thêm quy mô tổng.','Các tỉ trọng hoàn toàn giả định, không phải thống kê GDP hoặc lao động của nước nào. Khi áp dụng cần xác định chỉ tiêu, năm, phạm vi và mẫu số.',b,'Số liệu giả định: A25/35/40%; B15/35/50%; mỗi thanh100%.')
# Pie charts true proportional areas.
def pie(cx,cy,r,vs):
 s='';ang=-90
 for v,c in zip(vs,[G,B,Y]):
  end=ang+v*3.6;x1=cx+r*math.cos(math.radians(ang));y1=cy+r*math.sin(math.radians(ang));x2=cx+r*math.cos(math.radians(end));y2=cy+r*math.sin(math.radians(end));s+=path(f'M{cx},{cy}L{x1:.2f},{y1:.2f}A{r:.2f},{r:.2f} 0 {int(v>50)} 1 {x2:.2f},{y2:.2f}Z',c,sw=2);mid=math.radians((ang+end)/2);s+=t(round(cx+.62*r*math.cos(mid),1),round(cy+.62*r*math.sin(mid)+8,1),f'{v}%',23);ang=end
 return s
b=pie(275,350,95,[50,30,20])+pie(705,350,95*math.sqrt(2),[30,40,30])+t(275,520,'Tổng A = 100',27,weight=700)+t(705,520,'Tổng B = 200',27,weight=700)+t(500,165,'Diện tích hình tròn tỉ lệ với quy mô tổng',25)+t(500,584,'Tổng gấp2 → bán kính gấp√2, không gấp2.',25)
add('proportional-pies','Biểu đồ tròn: quy mô và cơ cấu','Hai biểu đồ tròn giả định tổng100 và200; bán kính hình sau bằngcăn2lần hình trước, ba thành phần có tỉ trọng được ghi.','Diện tích hình tròn biểu hiện quy mô tổng; các phần trong mỗi hình biểu hiện cơ cấu. Bán kính phải được tính từ căn bậc hai của tỉ số tổng.','Phân biệt thay đổi bán kính, diện tích và tỉ trọng các phần.','Hai tổng và tỉ trọng là dữ kiện giả định với cùng đơn vị, không phải Bảng27 SGK. Không nhân bán kính theo đúng tỉ số của tổng.',b,'Ví dụ giả định, cùng đơn vị; các màu chỉ ba nhóm sản phẩm.')
# Production relationships.
b=factory(500,335,1.4)+tree(170,235,.8)+person(180,430,.9)+book(470,170,.65)+phone(705,185,.7)+house(855,390,.9)
b+=arrow(220,260,405,335,G)+arrow(225,435,405,375)+arrow(500,210,500,260,Y)+arrow(690,240,600,300,B,True)+arrow(600,365,790,400,RED)+ml(160,160,'Tài nguyên,|nguyên liệu',23)+t(175,550,'Lao động',24)+t(495,455,'Cơ sở sản xuất',26,weight=700)+t(780,150,'Công nghệ, thông tin',22)+t(850,520,'Thị trường',24)
add('production-network','Sản xuất cần nhiều mối liên hệ','Cơ sở sản xuất nhận nguyên liệu, lao động, tri thức và thông tin rồi đưa sản phẩm tới thị trường.','Một cơ sở sản xuất cần nhiều đầu vào và nơi tiêu thụ; các điều kiện được kết nối qua hạ tầng, tổ chức và trao đổi thông tin.','Theo các mũi tên để phân biệt đầu vào với thị trường tiêu thụ.','Mạng lưới giả định để giải thích quan hệ, không đo khối lượng, giá trị hoặc cự li. Tầm quan trọng của từng nguồn lực thay đổi theo ngành và địa bàn.',b,'Mũi tên minh họa quan hệ; không biểu thị lượng hay hướng trên bản đồ.')
# Three industrial territorial forms.
b=''
for x,title in [(170,'Điểm công nghiệp'),(500,'Khu công nghiệp'),(825,'Trung tâm công nghiệp')]:b+=t(x,180,title,24,weight=700)
b+=factory(165,360,1.1)+ml(170,535,'Cơ sở riêng lẻ|Gắn một địa điểm',23)+rect(375,245,250,230,'#e4e7df',rx=8)+factory(440,330,.7)+factory(555,390,.7)+path('M390,430H610M500,260V455',stroke='#75867f',sw=8)+ml(500,535,'Phạm vi quy hoạch|Hạ tầng dùng chung',23)+factory(760,295,.65)+factory(885,315,.65)+house(825,415,.65)+path('M755,345L805,405L885,360M805,405L920,445',stroke='#75867f',sw=6)+ml(825,535,'Đô thị và dịch vụ|Nhiều mối liên kết',23)
add('industry-sites','Phân biệt tổ chức không gian công nghiệp','Ba cụm biểu tượng phân biệt điểm công nghiệp, khu có phạm vi hạ tầng chung và trung tâm gắn với đô thị cùng liên kết.','Các hình thức tổ chức công nghiệp khác nhau về chức năng, quản lí, hạ tầng và mối liên kết trong không gian.','Vì sao không thể phân biệt các hình thức chỉ bằng số nhà máy?','Sơ đồ khái quát theo các hình thức trong bài, không theo tỉ lệ và không thể hiện một khu hoặc trung tâm thật. Số biểu tượng không là tiêu chí pháp lí phân loại.',b)
# Services diversity with recognizable icons.
b=path('M110,400H340V310H535V400H900',stroke='#89988d',sw=10)+rect(100,300,105,60,B)+rect(205,325,50,35,B)+circle(125,372,17,INK)+circle(222,372,17,INK)+phone(455,295,.9)+book(705,295,1)+rect(840,270,80,105,P)+rect(869,290,22,65,PAPER)+rect(848,312,65,22,PAPER)+t(175,500,'Vận tải',27,weight=700)+t(455,500,'Thông tin',27,weight=700)+t(705,500,'Giáo dục',27,weight=700)+t(880,500,'Y tế',27,weight=700)+t(500,575,'Nhiều hoạt động đáp ứng nhu cầu sản xuất và đời sống.',24)
add('services','Dịch vụ đáp ứng nhiều loại nhu cầu','Biểu tượng xe hàng,điện thoại,sách và cơ sở y tế minh họa vận tải,thông tin,giáo dục,y tế.','Các dịch vụ phục vụ những nhu cầu khác nhau và có thể liên hệ với nhau trong sản xuất, đời sống.','Mỗi hoạt động trong hình đáp ứng nhu cầu nào?','Sơ đồ khái quát một số hoạt động, không liệt kê toàn bộ ngành dịch vụ và không xác định sở hữu công hay tư của từng cơ sở.',b)
# Physical package vs digital information.
b=rect(70,190,390,365,'#e8e5db')+rect(540,190,390,365,'#e1e9e9')+t(265,230,'Bưu chính',29,weight=700)+t(735,230,'Viễn thông',29,weight=700)+rect(110,300,80,65,Y)+path('M110,300L150,335L190,300M150,335V365',sw=2)+arrow(210,335,300,335)+house(380,345,.7)+phone(610,340,.8)+phone(860,340,.8)+arrow(660,300,805,300,B)+arrow(805,380,660,380,B)+ml(265,490,'Bưu gửi được vận chuyển|tới người nhận',24)+ml(735,490,'Thông tin được truyền,|nhận và xử lí',24)
add('digital-postal','Phân biệt bưu gửi và thông tin','Hai khung minh họa gói hàng tới nhà người nhận và hai điện thoại trao đổi thông tin.','Bưu chính chuyển bưu gửi; viễn thông truyền, nhận, xử lí thông tin. Hai hoạt động có thể phối hợp công nghệ số nhưng đối tượng được chuyển khác nhau.','Theo đường đi của gói hàng và đường truyền thông tin trong hai khung.','Sơ đồ giản lược, không mô tả toàn bộ mạng lưới hay thời gian vận chuyển. Mũi tên không biểu thị tốc độ hoặc cự li.',b)
# Banking functions, no money-creation or one-to-one deposit-to-loan assertion.
b=path('M420,280L500,225L580,280Z',Y)+rect(425,280,150,150,'#e2e7df')+''.join(rect(x,305,17,100,PAPER) for x in [445,490,535])+t(500,470,'Ngân hàng',27,weight=700)+person(150,300,1.1)+factory(850,365,1.1)+arrow(215,300,390,300,B)+arrow(605,300,780,300,RED)+arrow(770,520,250,520,G)+t(305,260,'Gửi tiết kiệm',24)+t(695,260,'Vay vốn',24)+t(500,575,'Thanh toán qua dịch vụ ngân hàng',25)+t(150,435,'Người gửi',24)+t(850,490,'Người sản xuất',24)
add('capital-flows','Ba hoạt động tài chính quen thuộc','Người gửi tiết kiệm,ngân hàng và người sản xuất liên hệ bằng gửi tiền,vay vốn và thanh toán.','Tiết kiệm, tín dụng và thanh toán là những hoạt động khác nhau giúp tổ chức sử dụng vốn và trao đổi trong nền kinh tế.','Phân biệt hành động gửi tiền, vay vốn và thanh toán.','Sơ đồ khái quát chức năng, không mô tả cơ chế tạo tiền hoặc khẳng định một khoản gửi được chuyển nguyên vẹn thành một khoản vay. Không có dữ kiện lãi suất hoặc rủi ro.',b)
# Resource efficiency, real material pathways plus remaining waste.
b=tree(160,310,1.0)+factory(500,330,1.25)+house(835,335,.9)+arrow(230,330,395,330,G)+arrow(610,330,775,330,B)+t(310,280,'Đầu vào',24)+t(700,280,'Sản phẩm',24)+path('M810,430Q600,600 355,465Q300,405 390,390',stroke=G,sw=5)+path('M390,390L365,390M390,390L380,410',stroke=G,sw=5)+t(535,555,'Thu gom, xử lí, tái sử dụng phù hợp',23)+arrow(515,430,515,485,RED)+t(650,460,'Phần thải còn lại',22)+t(500,165,'Cùng giá trị tạo ra: giảm tiêu hao và tác động môi trường',23)
add('sustainability','Sử dụng tài nguyên hiệu quả hơn','Tài nguyên vào cơ sở sản xuất,tạo sản phẩm;một phần vật chất được thu gom,xử lí,tái sử dụng nhưng vẫn còn chất thải.','Cải thiện công nghệ và tổ chức có thể giảm đầu vào, giảm chất thải cho cùng giá trị tạo ra. Việc thu gom, xử lí và tái sử dụng cần điều kiện phù hợp.','Tìm phần được sử dụng lại và phần vẫn phải tiếp tục quản lí.','Sơ đồ giả định về một số dòng vật chất, không khẳng định tái chế được toàn bộ chất thải hoặc tự động đạt phát triển bền vững. Còn phải xét kinh tế, xã hội và tác động dài hạn.',b)
# Exact placements: existing assets are reused only in a compatible content/location context.
M={
'geo9-b01':(1,'fill-mid-population-age'), 'geo9-b02':(0,'fill-mid-density'), 'geo9-b03':(1,'fill-mid-labour'), 'geo9-b04':(1,'fill-mid-research-evidence'),
'geo9-b09':(1,'map-vn-admin34'), 'geo9-b10':(1,'fill-mid-digital-postal'), 'geo9-b11':(1,'fill-mid-research-evidence'), 'geo9-b15':(2,'fill-mid-disaster-risk'),
'geo9-b18':(2,'fill-mid-production-network'), 'geo9-b20':(0,'root-mekong-delta'), 'geo9-chude-do-thi':(0,'fill-mid-urban-network'), 'geo9-chude-87':(0,'human-rice'), 'geo9-chude-88':(0,'fill-mid-maritime-rights'),
'geo10-b01':(0,'map-world-continents'),'geo10-b02':(0,'fill-mid-cartographic-key'),'geo10-b05':(0,'fill-low-day-night'),'geo10-b06':(1,'fill-mid-tectonic-edges'),'geo10-b08':(1,'fill-mid-tectonic-edges'),'geo10-b09':(3,'diagram-cloud-rain'),'geo10-b10':(1,'fill-low-climate-chart'),'geo10-b12':(1,'diagram-ocean-motions'),'geo10-b13':(0,'fill-mid-annual-river-flow'),'geo10-b15':(1,'diagram-forest-structure'),'geo10-b17':(0,'fill-mid-systems-cycle'),'geo10-b18':(1,'fill-low-climate-altitude'),'geo10-b19':(2,'fill-mid-population-age'),'geo10-b21':(2,'fill-mid-production-network'),'geo10-b22':(0,'fill-mid-economic-sectors'),'geo10-b26':(1,'diagram-circular-livestock'),'geo10-b27':(1,'fill-mid-proportional-pies'),'geo10-b28':(0,'fill-mid-production-network'),'geo10-b30':(1,'fill-mid-industry-sites'),'geo10-b32':(1,'fill-mid-research-evidence'),'geo10-b33':(1,'fill-mid-services'),'geo10-b35':(0,'fill-mid-digital-postal'),'geo10-b37':(1,'fill-mid-capital-flows'),'geo10-b38':(1,'fill-mid-research-evidence'),'geo10-b39':(1,'human-mine'),'geo10-b40':(1,'fill-mid-sustainability')}
L={l['lessonId']:l for l in json.loads((W.parent/'missing-lessons.json').read_text())};positions=[]
for lid,(index,fid) in M.items():
 node=L[lid]['topics'][index];p={'lessonId':lid,'sectionId':node['id'],'figureId':fid,'sourceIds':node['sourceIds']}
 if lid=='geo9-b09':p.update(caption='Bản đồ đối chiếu tên và địa giới cấp tỉnh tới06/12/2026. Dùng cùng bản đồ công nghiệp SGK2024 để ghi rõ tên địa phương theo từng thời điểm.',observation='Đọc mã và tên cấp tỉnh hiện hành; khi ghi địa điểm khu công nghiệp, kiểm tra riêng nguồn và năm của vị trí.',scientificNote='Bản này không có vị trí khu công nghiệp hoặc khu công nghệ cao; không tự suy vị trí cơ sở từ tên tỉnh và không sửa số liệu2024 theo địa giới mới.')
 if lid=='geo9-b20':p.update(caption='Ảnh Sentinel-2 về đồng bằng sông Cửu Long tháng2/2025 giúp nhận diện mạng nước, vùng canh tác và cửa sông trước khi đọc tư liệu tác động khí hậu.',observation='Tìm mạng sông và vùng cửa sông; nêu dữ liệu nhiều năm cần bổ sung khi xét thay đổi.',scientificNote='Một ảnh tại một thời điểm không chứng minh xu thế khí hậu, mức xâm nhập mặn hay nguyên nhân thiệt hại. Giữ mốc2/2025 của ảnh.')
 if lid=='geo9-chude-87':p.update(caption='Ruộng lúa nước tại Việt Nam minh họa mối gắn bó giữa môi trường sông nước và hoạt động canh tác, một cơ sở để tìm hiểu văn hóa châu thổ.',observation='Quan sát mặt ruộng và hoạt động canh tác; liên hệ việc dùng nước, lao động và đời sống.',scientificNote='Nguồn ảnh không xác định địa phương cụ thể; ảnh không đại diện toàn bộ văn hóa hoặc chứng minh mọi đặc điểm của cả hai châu thổ.')
 if lid=='geo10-b01':p.update(caption='Bản đồ là một công cụ của môn Địa lí, giúp xác định vị trí và đặt câu hỏi về các mối liên hệ trong không gian.',observation='Tìm Việt Nam và một châu lục; nêu câu hỏi có thể dùng bản đồ để trả lời.',scientificNote='Lược đồ chỉ hỗ trợ định vị; không thể thay việc thu thập số liệu hoặc giải thích đầy đủ các quan hệ tự nhiên, kinh tế và xã hội.')
 if lid=='geo10-b39':p.update(caption='Mỏ đồng Chuquicamata ở Chi-lê minh họa việc khai thác một loại tài nguyên khoáng sản và sự thay đổi bề mặt tại nơi khai thác.',observation='Nhận diện các tầng khai thác và đường vận chuyển; liên hệ cách sử dụng, giới hạn phục hồi tài nguyên.',scientificNote='Ảnh tại một địa điểm không đo được trữ lượng, hiệu quả kinh tế hoặc toàn bộ tác động môi trường; không phải hình địa phương Việt Nam.')
 positions.append(p)

for f in F:
 f['alt']=ALTS[f['id'].removeprefix('fill-mid-')]
 for key in ['title','alt','caption','observation','scientificNote']:f[key]=clean(f[key]).replace('EEZ','vùng đặc quyền kinh tế')
for p in positions:
 for key in ['caption','observation','scientificNote']:
  if key in p:p[key]=clean(p[key])
assert len(positions)==39
assert set(M)=={l['lessonId'] for l in L.values() if l['grade'] in [9,10]}
(W/'manifest.json').write_text(json.dumps({'figures':F,'placements':positions},ensure_ascii=False,indent=2)+'\n')
report=[{'file':p.name,'bytes':p.stat().st_size,'gzipBytes':len(gzip.compress(p.read_bytes(),compresslevel=9,mtime=0)),'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in sorted(O.glob('mid-*.svg'))]
(W/'asset-report.json').write_text(json.dumps({'assets':report,'totalBytes':sum(r['bytes'] for r in report),'totalGzipBytes':sum(r['gzipBytes'] for r in report)},ensure_ascii=False,indent=2)+'\n')
print('figures',len(F),'placements',len(positions),'gzip',sum(r['gzipBytes'] for r in report))
