import json, re, subprocess
from pathlib import Path

root=Path('/workspace/sites/geoeasy')
work=Path('/workspace/work/gentle-entry-20261202')
baseline='39fdb52fc6f95d876e6776dea503336c466a5c65'
banks={g:json.loads(subprocess.check_output(['git','show',f'{baseline}:src/content/grades/grade{g}.json'],cwd=root,text=True)) for g in range(6,13)}
questions={s['question']['id']:s['question'] for b in banks.values() for l in b['lessons'] for s in l['inquiryPath']['sections']}
before=json.loads((work/'all-before.json').read_text())
assert len(questions)==543

# Keep the authored situation and its supported explanation visible before the
# question. Students read the needed facts instead of recalling unseen theory.
split_count=0
for q in questions.values():
    parts=re.split(r'(?<=[.!?])\s+',q['prompt'])
    q['preparation']=' '.join([*parts[:-1],q['explanation']])
    q['prompt']=parts[-1]
    split_count+=len(parts)>1

revised=[]
def gentle(id,foundation,prompt,correct=None,wrong=None,hint=None):
    q=questions[id]
    q['preparation']=foundation
    q['prompt']=prompt
    if correct is not None:
        assert wrong is not None and len(wrong)==3
        others=iter(wrong)
        q['options']=[{'id':o['id'],'text':correct if o['id']==q['answer'] else next(others)} for o in q['options']]
        q['explanation']=foundation
    q['hint']=hint or 'Đọc lại gợi mở và tìm lựa chọn diễn đạt cùng ý. Em chưa cần nhớ kiến thức ở ngoài câu hỏi.'
    revised.append(id)

gentle('geo6-mo-dau-sgk-1-entry-v1','Số liệu lượng mưa cần ghi rõ nơi đo, thời gian và đơn vị. Muốn so hai số liệu, em xem các thông tin này trước.','Trước khi so hai số liệu lượng mưa, em nên xem gì?', 'Nơi đo, thời gian và đơn vị.', ['Màu chữ của bản tin.','Tên người đọc bản tin.','Ảnh nào có nhiều màu hơn.'])
gentle('geo6-mo-dau-sgk-2-entry-v1','Môn Địa lí tìm hiểu thiên nhiên và đời sống con người. Khi muốn biết vì sao hai sườn núi có mưa khác nhau, em có thể quan sát hướng gió.','Thông tin nào giúp tìm hiểu mưa khác nhau ở hai sườn núi?', 'Hướng gió tới hai sườn núi.', ['Màu bút dùng để ghi bài.','Số trang của vở học.','Tên của người vẽ sơ đồ.'])
gentle('geo6-mo-dau-sgk-3-entry-v1','Trước một buổi đi chơi ngoài trời, dự báo thời tiết cho đúng nơi và đúng ngày giúp em chuẩn bị.','Đi tham quan ngày mai, em nên xem thông tin nào?', 'Dự báo thời tiết ngày mai tại nơi đến.', ['Thời tiết của năm ngoái.','Một bức ảnh không ghi ngày.','Nhiệt độ ở một nơi rất xa.'])
gentle('geo6-b01-sgk-1-entry-v1','Xích đạo là đường tròn chia Trái Đất thành hai nửa: bán cầu Bắc và bán cầu Nam.','Xích đạo chia Trái Đất thành hai nửa nào?')
gentle('geo6-b01-sgk-2-entry-v1','Quy ước ghi vĩ độ trước, kinh độ sau. B là Bắc, T là Tây: vĩ độ Bắc ở phía bắc Xích đạo, kinh độ Tây ở phía tây kinh tuyến gốc.','Điểm ghi 15°B, 40°T nằm ở phía nào?',hint='Ghép hai chữ chỉ hướng: B là Bắc và T là Tây.')
gentle('geo6-b02-sgk-1-entry-v1','Quả địa cầu có mặt cong; tờ giấy có mặt phẳng. Chuyển hình trên mặt cong sang giấy sẽ làm một số hình dạng hoặc kích thước thay đổi.','Vẽ toàn bộ mặt cầu lên giấy gặp khó khăn gì?')
gentle('geo6-b02-sgk-2-entry-v1','Phép chiếu là cách đưa bề mặt cong lên bản đồ phẳng. Các cách chiếu có thể làm cùng một đảo trông to nhỏ khác nhau.','Muốn so diện tích đảo, em nên kiểm tra gì?')
gentle('geo6-b02-sgk-3-entry-v1','Khi mũi tên Bắc chỉ lên trên trang, Đông ở bên phải, Tây ở bên trái và Nam ở phía dưới.','Trên bản đồ này, bên phải trang là hướng nào?', 'Đông.', ['Tây.','Bắc.','Nam.'])
gentle('geo6-b03-sgk-1-entry-v1','Với hai bản đồ cùng khổ giấy, bản đồ tỉ lệ 1:10 000 thường thể hiện chi tiết hơn bản đồ 1:100 000.','Muốn xem rõ ngõ nhỏ, em nên chọn bản đồ nào?')
gentle('geo6-b03-sgk-2-entry-v1','Ví dụ giả định: trên bản đồ này, 1 cm tương ứng 1 km ngoài thực tế; đoạn dài 3 cm tương ứng 3 km.','Đoạn 3 cm trong ví dụ tương ứng bao nhiêu ki-lô-mét?',hint='Gợi mở đã cho sẵn kết quả của đoạn 3 cm. Em tìm đúng đơn vị km.')
gentle('geo6-b05-sgk-1-entry-v1','Lược đồ trí nhớ là hình vẽ dựa vào những nơi và đường đi em nhớ. Hai người có thể nhớ các mốc khác nhau.','Vì sao hai bạn có thể vẽ lược đồ trí nhớ khác nhau?', 'Mỗi bạn có trải nghiệm và mốc ghi nhớ riêng.', ['Chỉ một người được phép nhớ đường.','Mọi người phải nhớ cùng một mốc.','Lược đồ trí nhớ luôn giống bản đồ in.'])
gentle('geo6-b06-sgk-1-entry-v1','Từ Mặt Trời ra ngoài, bốn hành tinh đầu là Thủy tinh, Kim tinh, Trái Đất, Hỏa tinh. Sơ đồ thứ tự không nhất thiết vẽ đúng khoảng cách.','Trái Đất đứng thứ mấy trong thứ tự trên?', 'Thứ ba từ Mặt Trời.', ['Thứ nhất từ Mặt Trời.','Thứ hai từ Mặt Trời.','Thứ tư từ Mặt Trời.'])
gentle('geo6-b06-sgk-2-entry-v1','Đường kính đi qua tâm, dài bằng hai bán kính. Quả cầu trong ví dụ có bán kính 6 cm, đường kính 12 cm.','Đường kính quả cầu trong ví dụ dài bao nhiêu?',hint='Em chỉ cần đọc số đo đường kính đã cho trong gợi mở.')
gentle('geo6-b07-sgk-1-entry-v1','Phần Trái Đất được Mặt Trời chiếu sáng có ban ngày; phần khuất sáng có ban đêm. Trái Đất tự quay làm một nơi lần lượt qua hai phần này.','Khi Trái Đất tự quay, một nơi thay đổi thế nào?')
gentle('geo6-b07-sgk-2-entry-v1','Ví dụ giả định: nơi UTC+7 đi trước nơi UTC+2 là 5 giờ. Khi nơi UTC+2 là 10 giờ, nơi UTC+7 là 15 giờ cùng ngày.','Trong ví dụ, nơi UTC+7 đang là mấy giờ?',hint='Tìm giờ của đúng nơi UTC+7 trong gợi mở; em không cần tự tính múi giờ.')
gentle('geo6-b08-sgk-1-entry-v1','Trục Trái Đất nghiêng và giữ hướng nghiêng khi đi quanh Mặt Trời. Điều này làm góc chiếu sáng và thời gian ban ngày thay đổi trong năm.','Đặc điểm nào giúp giải thích sự thay đổi các mùa?', 'Trục nghiêng làm cách nhận ánh sáng thay đổi trong năm.', ['Trái Đất ngừng tự quay vào mùa đông.','Mặt Trời tắt sáng vào mùa đông.','Trái Đất đổi hình dạng sau mỗi mùa.'])
gentle('geo6-b08-sgk-2-entry-v1','Ở ôn đới Bắc bán cầu, mùa đông thường nhận ánh sáng xiên hơn và có ban ngày ngắn hơn mùa hạ.','Ánh sáng xiên hơn và ngày ngắn hơn gợi đến mùa nào?')
gentle('geo6-b10-sgk-1-entry-v1','Bên trong Trái Đất không phải toàn chất lỏng: man-ti chủ yếu rắn, nhân ngoài lỏng và nhân trong rắn.','Mô hình cần thể hiện các lớp bên trong như thế nào?', 'Man-ti chủ yếu rắn, nhân ngoài lỏng, nhân trong rắn.', ['Tất cả các lớp đều lỏng.','Tất cả các lớp đều là khí.','Chỉ có một lớp giống nhau từ ngoài vào trong.'])
gentle('geo6-b13-sgk-1-entry-v1','Đồng bằng và cao nguyên đều có nơi khá bằng phẳng. Khi phân biệt, em còn cần xem độ cao so với mực nước biển.','Ngoài bề mặt bằng phẳng, cần xem thêm điều gì?', 'Độ cao so với mực nước biển.', ['Màu bút trên bản vẽ.','Tên người chụp ảnh.','Số người đang đứng trên đó.'])
gentle('geo6-b14-sgk-1-entry-v1','Đường đồng mức nối các điểm cùng độ cao. Trên cùng bản đồ, nơi các đường này sát nhau hơn thường có sườn dốc hơn. Giả định X có đường sát nhau hơn Y.','Sườn X hay Y dốc hơn?')
gentle('geo6-b15-sgk-1-entry-v1','Không khí khô là không khí được xét sau khi loại hơi nước. Vì vậy biểu đồ thành phần không khí khô không cho tỉ lệ hơi nước.','Biểu đồ không khí khô có cho biết tỉ lệ hơi nước không?', 'Không, hơi nước được xét riêng.', ['Có, hơi nước luôn bằng ni-tơ.','Có, hơi nước luôn chiếm toàn bộ.','Có, hơi nước luôn bằng ô-xy.'])
gentle('geo6-b19-sgk-1-entry-v1','Một tỉ lệ luôn nói về một phần so với một tổng. Với nước trên Trái Đất, tổng nước và riêng nước ngọt là hai tổng khác nhau.','Trước khi đọc tỉ lệ băng, cần xác định điều gì?')
gentle('geo6-b29-sgk-1-entry-v1','Phát triển bền vững là quan tâm đời sống hôm nay và giữ điều kiện sống cho ngày mai, cùng xem kinh tế, xã hội và môi trường.','Cách cân nhắc nào phù hợp phát triển bền vững?')
gentle('geo6-b29-sgk-2-entry-v1','Ví dụ giả định đã tính sẵn: cơ sở ban đầu dùng tổng 1 000 lít nước; sau khi sản xuất nhiều hơn dùng 1 600 lít, dù mỗi sản phẩm dùng ít nước hơn.','Tổng nước trong ví dụ tăng hay giảm?', 'Tăng từ 1 000 lên 1 600 lít.', ['Giảm xuống 600 lít.','Giữ nguyên 1 000 lít.','Giảm xuống 8 lít.'])
gentle('geo6-b30-sgk-2-entry-v1','Muốn so hai lần đếm rác, em cần xét cùng diện tích, thời gian và cách đếm. Đếm ở nửa sân trong ít thời gian hơn chưa chứng minh sân sạch hơn.','Trước khi so số rác của hai lần đếm, cần xem gì?', 'Diện tích, thời gian và cách đếm.', ['Chỉ xem lần nào có số nhỏ hơn.','Chỉ xem tên người đếm.','Chỉ xem màu của túi rác.'])

gentle('geo7-b02-sgk-2-entry-v1','Ví dụ giả định: 100 người có 75 người ở đô thị, tức 75%. Tỉ lệ này nói về người sống ở đô thị, không phải diện tích đô thị.','Con số 75% trong ví dụ nói về điều gì?')
gentle('geo7-b04-sgk-2-entry-v1','GDP là giá trị hàng hóa, dịch vụ cuối cùng tạo ra trong một lãnh thổ, một thời kì. GDP bình quân đầu người được tính bằng GDP chia dân số.','Muốn có GDP bình quân đầu người, em cần làm gì?', 'Lấy GDP chia cho dân số.', ['Lấy GDP nhân dân số.','Chỉ nhìn diện tích lãnh thổ.','Chỉ nhìn tổng GDP, bỏ qua dân số.'])
gentle('geo7-b06-sgk-2-entry-v1','Mật độ dân số cho biết số người trên một đơn vị diện tích. Ví dụ giả định đã tính sẵn: P có 20 người/km², Q có 30 người/km².','Vùng nào có mật độ dân số cao hơn?', 'Q, với 30 người/km².', ['P, với 20 người/km².','Hai vùng có mật độ bằng nhau.','Không thể so hai số cùng đơn vị này.'])
gentle('geo7-b08-sgk-1-entry-v1','Một chỉ tiêu kinh tế có thể được tính theo những cách khác nhau. Muốn so qua các năm, cần số liệu cùng cách tính và cùng đơn vị phù hợp.','Trước khi so hai số liệu kinh tế, cần kiểm tra gì?', 'Cách tính và đơn vị có phù hợp để so không.', ['Chỉ xem số nào có nhiều chữ số.','Chỉ xem màu của hai cột.','Chỉ xem tên người đọc bảng.'])
gentle('geo8-b01-sgk-2-entry-v1','Luật biển phân biệt chủ quyền với quyền chủ quyền và quyền tài phán. Các cách gọi này có phạm vi quyền khác nhau; không dùng thay nhau.','Khi đọc các loại quyền trên biển, em nên làm gì?', 'Phân biệt đúng tên và phạm vi từng loại quyền.', ['Gọi mọi loại quyền là giống hệt nhau.','Bỏ hết tên loại quyền khỏi bản đồ.','Chỉ dựa vào màu nước biển.'])
gentle('geo8-b03-sgk-3-entry-v1','Tái chế giúp dùng lại vật liệu. Ví dụ giả định: cùng làm ra 100 đơn vị kim loại dùng được, P dùng 100 đơn vị mới, Q dùng 70 mới và 30 tái chế.','Cách nào dùng ít kim loại mới hơn?', 'Q, dùng 70 đơn vị kim loại mới.', ['P, dùng 100 đơn vị kim loại mới.','Hai cách dùng lượng kim loại mới như nhau.','Q không dùng vật liệu nào.'])
gentle('geo8-b07-sgk-3-entry-v1','Trong mô hình giản lược, nước qua tua-bin phát điện rồi tiếp tục đến ruộng. Đây có thể là cùng một lượng nước được dùng nối tiếp.','Có nên tính lượng nước ấy thành hai lần bị lấy mất không?', 'Không, như vậy có thể tính trùng cùng một lượng nước.', ['Có, cứ hai mục đích là hai lượng nước khác nhau.','Có, nước biến mất hết khi qua tua-bin.','Không cần quan tâm nước chảy đi đâu.'])
gentle('geo8-b11-sgk-2-entry-v1','Trong sơ đồ giả định không chồng lấn, lãnh hải rộng 12 hải lí từ đường cơ sở. P cách 8 hải lí nên nằm trong; Q cách 40 hải lí nên nằm ngoài lãnh hải.','Điểm nào nằm trong lãnh hải theo sơ đồ giả định?', 'P, cách đường cơ sở 8 hải lí.', ['Q, cách đường cơ sở 40 hải lí.','Cả P và Q đều trong lãnh hải.','Không điểm nào trong lãnh hải.'])
gentle('geo8-b12-sgk-1-entry-v1','Ví dụ giả định: cân rác thu gom được 80 kg rồi 60 kg. Chỉ biết thu gom ít hơn; chưa biết rác thực sự phát sinh hay điều kiện thu gom có đổi không.','Từ hai lần cân, nhận xét nào chắc chắn hơn?', 'Lượng rác thu gom giảm từ 80 xuống 60 kg.', ['Mọi nơi trên biển đã sạch hơn.','Rác phát sinh chắc chắn đã hết.','Khách du lịch chắc chắn không còn đến.'])

gentle('geo9-b04-sgk-3-entry-v1','Ví dụ giả định: thu nhập tăng từ 4 lên 6 triệu đồng mỗi người mỗi tháng. Nhưng nếu giá hàng tăng, số hàng mua được chưa chắc tăng tương ứng.','Muốn biết mua được nhiều hàng hơn không, cần xem thêm gì?', 'Giá hàng hóa thay đổi thế nào.', ['Màu của tờ tiền.','Tên người ghi bảng thu nhập.','Chỉ số 6, không cần giá hàng.'])
gentle('geo9-b08-sgk-3-entry-v1','Ví dụ giả định đã tính sẵn: xưởng dùng 1 000 kWh rồi 1 200 kWh điện. Mỗi sản phẩm dùng ít điện hơn, nhưng sản xuất nhiều hơn làm tổng điện tăng.','Tổng điện dùng trong ví dụ thay đổi thế nào?', 'Tăng từ 1 000 lên 1 200 kWh.', ['Giảm từ 1 200 xuống 1 000 kWh.','Giữ nguyên 1 000 kWh.','Giảm về 0 kWh.'])
gentle('geo9-b10-sgk-2-entry-v1','Lượng luân chuyển xét cả khối lượng hàng và quãng đường. Ví dụ giả định đã tính sẵn: P đạt 12 000 tấn.km; Q đạt 16 000 tấn.km.','Lô nào có lượng luân chuyển lớn hơn?', 'Q, đạt 16 000 tấn.km.', ['P, đạt 12 000 tấn.km.','Hai lô bằng nhau.','Chỉ cần xem tên lô hàng.'])
gentle('geo9-b11-sgk-2-entry-v1','Mục tiêu là điều muốn đạt; kết quả thực hiện là điều đã đạt. Một người có thể đến nhiều lần, nên lượt khách khác số người riêng biệt.','Số lượt khách có luôn bằng số người khác nhau không?', 'Không, một người có thể được tính trong nhiều lượt.', ['Có, mỗi người chỉ được đi du lịch một lần.','Có, lượt và người luôn là một đơn vị giống nhau.','Không, lượt khách chỉ đo diện tích.'])
gentle('geo9-b13-sgk-5-entry-v1','Quy mô là giá trị của ngành; tỉ trọng là phần của ngành trong tổng. Ví dụ giả định đã tính sẵn: giá trị ngành từ 30 lên 37,5, dù tỉ trọng giảm.','Giá trị ngành trong ví dụ tăng hay giảm?', 'Tăng từ 30 lên 37,5.', ['Giảm từ 37,5 xuống 30.','Giữ nguyên 30.','Giảm về 0.'])
gentle('geo9-b17-sgk-4-entry-v1','Tỉ trọng so một phần với tổng. Ví dụ giả định đã tính sẵn: diện tích vùng giảm, nhưng tổng cả nước giảm mạnh hơn nên tỉ trọng vùng từ 50% lên 60%.','Vì sao tỉ trọng vùng vẫn có thể tăng?', 'Vì tổng cả nước giảm mạnh hơn phần của vùng.', ['Vì tỉ trọng chỉ phụ thuộc tên vùng.','Vì tổng cả nước không liên quan đến tỉ trọng.','Vì diện tích vùng chắc chắn phải tăng.'])
gentle('geo9-b18-sgk-4-entry-v1','Liên kết giao thông giúp nối nơi sản xuất với thị trường. Ví dụ giả định: tuyến mới làm thời gian vận chuyển giảm từ 8 giờ xuống 6 giờ.','Lợi ích trực tiếp nào xuất hiện trong ví dụ?', 'Vận chuyển mất ít thời gian hơn.', ['Vận chuyển mất nhiều thời gian hơn.','Không còn cần chở hàng.','Mọi chi phí ở mọi khâu đều bằng không.'])
gentle('geo9-chude-do-thi-sgk-2-entry-v1','Số dân thành thị là số người; tỉ lệ dân thành thị là phần của họ trong tổng dân số. Một nơi có nhiều dân thành thị hơn vẫn có thể có tỉ lệ thấp hơn.','Hai chỉ tiêu số dân và tỉ lệ dân thành thị có giống nhau không?', 'Không, một chỉ tiêu là số người, một chỉ tiêu là tỉ lệ.', ['Có, luôn cho cùng một thứ hạng.','Có, đều chỉ đo diện tích đô thị.','Không, vì không chỉ tiêu nào nói về dân số.'])

gentle('geo10-b02-sgk-4-entry-v1','Trên bản đồ chấm giả định, mỗi chấm đại diện 200 người. Vùng A có 15 chấm; kết quả đã tính sẵn là 3 000 người.','Vùng A trong ví dụ có bao nhiêu người theo quy ước?',hint='Đọc kết quả đã tính sẵn trong gợi mở; chưa cần làm phép nhân.')
gentle('geo10-b03-sgk-1-entry-v1','Khoảng cách theo đường đi khác khoảng cách thẳng nối hai đầu. Ví dụ giả định đã đổi ra thực tế: tuyến đường dài 3 km; đường thẳng dài 2 km.','Nếu hỏi chiều dài tuyến đường, em chọn số nào?',hint='Tìm số gắn với “tuyến đường”, không chọn số gắn với “đường thẳng”.')
gentle('geo10-b09-sgk-2-entry-v1','Trong bài toán giả định này, chân núi 28°C; lên đỉnh giảm 6°C, còn 22°C. Đây là số của mô hình, không phải dự báo thời tiết mọi ngày.','Đỉnh núi trong bài toán giả định có nhiệt độ bao nhiêu?',hint='Gợi mở đã cho nhiệt độ đỉnh núi sau khi giảm. Em chỉ cần đọc số đó.')
gentle('geo10-b10-sgk-2-entry-v1','Biểu đồ khí hậu thường có nhiệt độ dùng °C và lượng mưa dùng mm. Hai đại lượng có đơn vị riêng, cần đọc đúng trục.','Lượng mưa trên biểu đồ này dùng đơn vị nào?', 'Mi-li-mét (mm).', ['Độ C (°C).','Ki-lô-mét (km).','Người trên ki-lô-mét vuông.'])
gentle('geo10-b12-sgk-2-entry-v1','Biên độ thủy triều là chênh lệch giữa mực nước lớn và nước ròng. Ví dụ giả định đã tính sẵn: ngày A là 2 m, ngày B là 1 m.','Ngày nào có biên độ thủy triều lớn hơn?', 'Ngày A, có biên độ 2 m.', ['Ngày B, có biên độ 1 m.','Hai ngày có biên độ bằng nhau.','Ngày A có biên độ bằng 0.'])
gentle('geo10-b19-sgk-3-entry-v1','Tỉ lệ nam so số nam với tổng dân số. Tỉ số giới tính so số nam với số nữ. Hai chỉ tiêu dùng nhóm người để so khác nhau.','Khi tính tỉ lệ nam trong tổng dân số, cần so số nam với ai?', 'Tổng dân số gồm cả nam và nữ.', ['Chỉ số nữ.','Chỉ số nam.','Diện tích lãnh thổ.'])
gentle('geo10-b21-sgk-2-entry-v1','Nguồn lực là những điều kiện có thể dùng để phát triển kinh tế. Vốn từ bên ngoài lãnh thổ đang xét được gọi là ngoại lực.','Vốn đầu tư từ nước ngoài là loại nguồn lực nào theo phạm vi lãnh thổ?', 'Ngoại lực.', ['Nội lực của chính lãnh thổ đang xét.','Một loại địa hình.','Một loại khí hậu.'])
gentle('geo10-b22-sgk-2-entry-v1','GDP phản ánh giá trị tạo ra trong lãnh thổ. GNI còn xét thu nhập sơ cấp nhận từ và trả ra nước ngoài. Đây là hai chỉ tiêu khác nhau.','Khi đọc một bảng kinh tế, em cần phân biệt điều gì?', 'Bảng đang ghi GDP hay GNI.', ['Chỉ màu của hàng tiêu đề.','Chỉ tên người mở bảng.','Chỉ cỡ chữ của các số.'])
gentle('geo10-b24-sgk-1-entry-v1','Sản lượng là tổng lượng thu hoạch. Ví dụ giả định đã tính sẵn: vụ A thu 500 tấn, vụ B thu 540 tấn, dù diện tích vụ B nhỏ hơn.','Sản lượng từ vụ A sang vụ B thay đổi thế nào?', 'Tăng từ 500 lên 540 tấn.', ['Giảm từ 540 xuống 500 tấn.','Giữ nguyên 500 tấn.','Chỉ biết diện tích, không có số sản lượng.'])
gentle('geo10-b26-sgk-2-entry-v1','Dùng ít nước cho mỗi tấn nông sản chưa chắc làm tổng nước giảm. Nếu sản xuất nhiều hơn, cần xem thêm tổng lượng nước đã dùng.','Muốn biết cơ sở có giảm tổng nước không, cần xem gì?', 'Tổng lượng nước sử dụng.', ['Chỉ nước cho một tấn, bỏ qua sản lượng.','Chỉ tên cây trồng.','Chỉ màu bao bì.'])
gentle('geo10-b27-sgk-2-entry-v1','Khi vẽ hai biểu đồ tròn cùng quy ước, hình có diện tích lớn hơn thể hiện tổng quy mô lớn hơn. Không cần tính bán kính ở câu khởi động.','Biểu đồ tròn có diện tích lớn hơn biểu hiện điều gì?', 'Tổng quy mô lớn hơn theo quy ước.', ['Tổng quy mô nhỏ hơn theo quy ước.','Mọi thành phần đều có tỉ trọng lớn hơn.','Tất cả các tỉ trọng đều bằng nhau.'])
gentle('geo10-b27-sgk-3-entry-v1','Tỉ trọng là phần của một nhóm trong tổng. Ví dụ giả định đã tính sẵn: sản lượng nhóm từ 20 lên 25 triệu tấn, nhưng phần trong tổng giảm.','Sản lượng nhóm trong ví dụ tăng hay giảm?', 'Tăng từ 20 lên 25 triệu tấn.', ['Giảm từ 25 xuống 20 triệu tấn.','Giữ nguyên 20 triệu tấn.','Giảm về 0 triệu tấn.'])
gentle('geo10-b29-sgk-2-entry-v1','Công suất và điện năng không phải một chỉ tiêu. Ví dụ giả định đã tính sẵn: nhà máy A tạo 20 MWh, B tạo 16 MWh trong thời gian được xét.','Nhà máy nào tạo nhiều điện năng hơn trong ví dụ?', 'A, với 20 MWh.', ['B, với 16 MWh.','Hai nhà máy tạo điện năng bằng nhau.','Chỉ nhìn tên nhà máy là biết.'])
gentle('geo10-b30-sgk-2-entry-v1','Khu công nghiệp có ranh giới xác định, tập trung cơ sở công nghiệp và dùng hạ tầng chung. Hạ tầng gồm những công trình như đường, điện, nước.','Khu có ranh giới và hạ tầng sản xuất chung được gọi là gì?')
gentle('geo10-b34-sgk-1-entry-v1','Khối lượng vận chuyển cho biết hàng nặng bao nhiêu; lượng luân chuyển còn tính cả quãng đường. Lượng luân chuyển thường dùng đơn vị tấn.km.','Đơn vị nào dùng cho lượng luân chuyển hàng hóa?', 'Tấn.km.', ['Chỉ tấn.','Chỉ ki-lô-mét.','Chỉ số hành khách.'])
gentle('geo10-b36-sgk-3-entry-v1','Ví dụ giả định đã tính sẵn: tổng nước phục vụ khách từ 100 lên 135 đơn vị. Mỗi lượt khách dùng ít hơn nhưng số lượt tăng nhiều.','Tổng nước trong ví dụ thay đổi thế nào?', 'Tăng từ 100 lên 135 đơn vị.', ['Giảm từ 135 xuống 100 đơn vị.','Giữ nguyên 100 đơn vị.','Giảm về 0 đơn vị.'])
gentle('geo10-b37-sgk-1-entry-v1','Xuất khẩu là bán hàng ra nước ngoài; nhập khẩu là mua hàng từ nước ngoài. Trong cùng phạm vi, giá trị xuất lớn hơn nhập gọi là xuất siêu.','Khi giá trị xuất khẩu lớn hơn nhập khẩu, gọi là gì?', 'Xuất siêu.', ['Nhập siêu.','Không có hoạt động thương mại.','Hai giá trị luôn bằng nhau.'])
gentle('geo10-b39-sgk-2-entry-v1','Tài nguyên có thể tái tạo vẫn suy giảm nếu lấy đi nhiều hơn phần được bổ sung. Ví dụ giả định: rừng mọc thêm ít hơn lượng gỗ bị khai thác.','Nguồn rừng trong ví dụ có nguy cơ thế nào?', 'Suy giảm vì khai thác vượt phần bổ sung.', ['Luôn tăng dù khai thác bao nhiêu.','Không thay đổi trong mọi trường hợp.','Không cần theo dõi lượng khai thác.'])
gentle('geo10-b40-sgk-2-entry-v1','Ví dụ giả định đã tính sẵn: tổng điện từ 100 xuống 90 đơn vị. Cần xem tổng điện bên cạnh điện cho mỗi sản phẩm để đánh giá tiết kiệm.','Tổng điện trong ví dụ tăng hay giảm?', 'Giảm từ 100 xuống 90 đơn vị.', ['Tăng từ 90 lên 100 đơn vị.','Giữ nguyên 100 đơn vị.','Tăng lên 190 đơn vị.'])

gentle('geo11-b01-sgk2-t1-entry-v1','Chỉ số phát triển con người (HDI) xem ba mặt: sức khỏe, giáo dục và thu nhập. Nhờ vậy, ta không chỉ nhìn vào tiền.','Nhóm nào gồm đúng ba mặt của HDI?', 'Sức khỏe, giáo dục và thu nhập.', ['Chỉ diện tích và đường bờ biển.','Chỉ số nhà máy.','Chỉ tiền, bỏ qua sức khỏe và giáo dục.'])
gentle('geo11-b01-sgk2-t2-entry-v1','Quy mô kinh tế là tổng giá trị; bình quân đầu người còn xét dân số. Tổng lớn hơn chưa có nghĩa mỗi người đều có mức sống cao hơn.','Chỉ nhìn tổng giá trị kinh tế đã biết mức sống mỗi người chưa?', 'Chưa, còn cần dân số và các điều kiện sống.', ['Rồi, tổng lớn luôn làm mọi người giàu như nhau.','Rồi, không cần biết dân số.','Rồi, không cần xem y tế hay giáo dục.'])
gentle('geo11-b17-sgk2-t4-entry-v1','Xuất khẩu dầu là lượng bán ra nước ngoài; khai thác dầu là lượng lấy từ mỏ. Ví dụ giả định ghi riêng 60 triệu tấn xuất khẩu và 100 triệu tấn khai thác.','Con số 60 triệu tấn trong ví dụ chỉ điều gì?', 'Khối lượng dầu xuất khẩu.', ['Khối lượng dầu còn dưới đất.','Doanh thu bằng tiền.','Số lao động trong ngành dầu.'])
gentle('geo11-b25-sgk2-t1-entry-v1','Đầu tư trực tiếp nước ngoài (FDI) và hỗ trợ phát triển chính thức (ODA) là hai hình thức khác nhau. Khi báo cáo, cần ghi rõ loại vốn đang nói đến.','Vì sao cần ghi riêng hai loại vốn này?', 'Vì khác hình thức và mục đích, không gộp thành một khái niệm.', ['Vì chúng luôn là một loại tiền giống nhau.','Vì chỉ màu chữ quyết định loại vốn.','Vì không cần biết tiền dùng làm gì.'])
gentle('geo11-b25-sgk2-t2-entry-v1','Số vốn có thể ghi cho một năm hoặc cộng dồn nhiều năm. Cùng đơn vị tiền không có nghĩa cùng thời gian tính.','Trước khi đọc số vốn, em nên xem điều gì?', 'Số vốn tính trong một năm hay cộng dồn nhiều năm.', ['Chỉ cỡ chữ của số tiền.','Chỉ màu của bảng.','Tự coi mọi số vốn là vốn của một năm.'])
gentle('geo11-b27-sgk2-t1-entry-v1','Quy mô ngành là giá trị của ngành; tỉ trọng là phần trong toàn nền kinh tế. Ví dụ giả định đã tính sẵn: giá trị ngành tăng nhưng tỉ trọng giảm.','Quy mô tăng có luôn làm tỉ trọng tăng không?', 'Không, tổng nền kinh tế có thể tăng nhanh hơn.', ['Có, hai chỉ tiêu luôn giống nhau.','Có, không cần xét tổng nền kinh tế.','Có, chỉ cần đổi đơn vị tiền.'])
gentle('geo11-b28-sgk2-t3-entry-v1','Ví dụ giả định đã tính sẵn: một giá trị tăng từ 50 lên 75, tức tăng thêm 25 đơn vị. Tăng thêm là phần chênh so với ban đầu.','Trong ví dụ, giá trị tăng thêm bao nhiêu đơn vị?', '25 đơn vị.', ['50 đơn vị.','75 đơn vị.','125 đơn vị.'])
gentle('geo11-b28-sgk2-t4-entry-v1','Mức tăng tuyệt đối là phần thêm bằng số đơn vị; mức tăng theo tỉ lệ so phần thêm với ban đầu. Hai cách so có thể cho thứ hạng khác nhau.','Khi so hai vùng tăng trưởng, cần đọc rõ điều gì?', 'Đang so phần tăng bằng đơn vị hay phần tăng theo tỉ lệ.', ['Chỉ so số chữ trong tên vùng.','Coi mọi cách tính là giống nhau.','Chỉ chọn vùng có màu đậm hơn.'])
gentle('geo11-b30-sgk2-t3-entry-v1','Ví dụ giả định đã tính sẵn: số trẻ em từ 3 lên 4 triệu, dù tỉ lệ trẻ em giảm vì tổng dân số tăng. Tỉ lệ và số người là hai chỉ tiêu khác nhau.','Số trẻ em trong ví dụ tăng hay giảm?', 'Tăng từ 3 lên 4 triệu.', ['Giảm từ 4 xuống 3 triệu.','Giữ nguyên 3 triệu.','Giảm về 0 triệu.'])
gentle('geo12-b08-sgk2-t2-entry-v1','Lao động có thể chia theo ngành làm việc hoặc theo thành phần kinh tế. Một người có thể xuất hiện trong cả hai cách chia, nên không cộng hai bảng làm một.','Vì sao không cộng hai bảng phân loại này?', 'Vì có thể tính trùng cùng một người lao động.', ['Vì không ai có việc làm.','Vì mọi người chỉ làm nông nghiệp.','Vì hai bảng đều không nói về lao động.'])
gentle('geo12-b11-sgk2-t2-entry-v1','Tỉ trọng là phần của ngành trong tổng. Ví dụ giả định đã tính sẵn: giá trị ngành tăng nhưng tổng nền kinh tế tăng nhanh hơn, nên tỉ trọng ngành giảm.','Giá trị ngành tăng có luôn làm tỉ trọng ngành tăng không?', 'Không, còn phụ thuộc mức tăng của tổng.', ['Có, hai chỉ tiêu luôn giống nhau.','Có, không cần xét tổng.','Có, chỉ cần đổi tên ngành.'])
gentle('geo12-b15-sgk2-t2-entry-v1','Ví dụ giả định đã tính sẵn: giá trị ngành từ 30 lên 45 đơn vị, nhưng phần đóng góp trong tổng giảm. Quy mô và tỉ trọng cần đọc riêng.','Giá trị ngành trong ví dụ tăng hay giảm?', 'Tăng từ 30 lên 45 đơn vị.', ['Giảm từ 45 xuống 30 đơn vị.','Giữ nguyên 30 đơn vị.','Giảm về 0 đơn vị.'])
gentle('geo12-b16-sgk2-t1-entry-v1','Ví dụ giả định đã tính sẵn: giá trị ngành A tăng từ 80 lên 90, nhưng tỉ trọng của ngành giảm vì tổng tăng nhanh hơn.','Nhận xét nào đúng với ví dụ?', 'Giá trị ngành A tăng nhưng tỉ trọng giảm.', ['Giá trị ngành A giảm.','Giá trị ngành A giữ nguyên.','Tỉ trọng và giá trị luôn tăng giống nhau.'])
gentle('geo12-b16-sgk2-t2-entry-v1','Thành phần kinh tế phân biệt các nhóm như Nhà nước, ngoài Nhà nước và có vốn đầu tư nước ngoài. Bảng theo thành phần cho thấy đóng góp của từng nhóm.','Bảng theo thành phần kinh tế cho em biết điều gì?', 'Đóng góp của từng nhóm thành phần kinh tế.', ['Chỉ nhiệt độ từng tháng.','Chỉ các kiểu đất.','Chỉ độ cao địa hình.'])
gentle('geo12-b19-sgk2-t2-entry-v1','Ví dụ giả định đã tính sẵn: lấy năm đầu là 100, năm sau là 150 thì phần tăng thêm là 50 so với mức đầu. Không nhầm toàn bộ giá trị với phần tăng thêm.','Trong ví dụ, phần tăng thêm so với mức 100 là bao nhiêu?', '50.', ['100.','150.','250.'])
gentle('geo12-b33-sgk2-t1-entry-v1','Luật quy định các vùng biển có chế độ quyền khác nhau. Ví dụ, chủ quyền ở lãnh hải khác quyền chủ quyền, quyền tài phán ở vùng đặc quyền kinh tế.','Khi giới thiệu một vùng biển, cần đọc rõ thông tin nào?', 'Loại quyền được pháp luật quy định cho vùng đó.', ['Chỉ đọc tên biển, bỏ qua loại quyền.','Chỉ đọc diện tích, bỏ qua quy định pháp luật.','Gọi mọi vùng là có quyền giống hệt nhau.'])

# Distractors target a nearby misconception rather than unrelated decoration.
nearby_distractors={
 'geo6-mo-dau-sgk-1-entry-v1':['Chỉ chọn số lượng mưa lớn nhất.','Cộng hai số ngay, bỏ qua thời gian đo.','Chỉ xem nơi đo, bỏ qua đơn vị.'],
 'geo6-mo-dau-sgk-2-entry-v1':['Chỉ diện tích hai sườn, không biết hướng gió.','Chỉ tên hai sườn, không biết hướng gió.','Chỉ số ngày quan sát, không ghi hướng gió.'],
 'geo6-b13-sgk-1-entry-v1':['Chỉ độ bằng phẳng của bề mặt.','Chỉ bề rộng của vùng đất.','Chỉ tên gọi địa phương.'],
 'geo6-b30-sgk-2-entry-v1':['Chỉ chọn lần có số rác nhỏ hơn.','Bỏ qua diện tích nếu cùng đếm rác.','Bỏ qua thời gian nếu cùng một sân.'],
 'geo7-b08-sgk-1-entry-v1':['Chỉ chọn năm có số lớn hơn.','Cộng ngay hai số khác cách tính.','Coi cùng đơn vị tiền là cùng cách tính.'],
 'geo8-b01-sgk-2-entry-v1':['Gọi mọi loại quyền là giống hệt nhau.','Bỏ tên loại quyền vì đều là vùng biển.','Chỉ đọc tên biển, bỏ qua chế độ quyền.'],
 'geo9-b04-sgk-3-entry-v1':['Chỉ xem thu nhập, bỏ qua giá hàng.','Chỉ xem thu nhập ban đầu.','Chỉ xem phần tiền tăng thêm.'],
 'geo10-b22-sgk-2-entry-v1':['Tự coi GDP và GNI là cùng một chỉ tiêu.','Chỉ đọc số tiền, bỏ qua tên chỉ tiêu.','Cộng GDP và GNI thành một chỉ tiêu mới.'],
 'geo10-b26-sgk-2-entry-v1':['Chỉ nước cho một tấn, bỏ qua sản lượng.','Chỉ sản lượng, bỏ qua lượng nước sử dụng.','Coi tổng luôn giảm nếu mỗi tấn dùng ít nước hơn.'],
 'geo11-b25-sgk2-t1-entry-v1':['Vì cứ cùng đơn vị tiền là cùng loại vốn.','Vì mọi khoản đầu tư đều là hỗ trợ phát triển.','Vì không cần phân biệt mục đích sử dụng vốn.'],
 'geo11-b25-sgk2-t2-entry-v1':['Chỉ xem số tiền lớn hay nhỏ.','Coi cùng đơn vị tiền là cùng thời gian tính.','Tự coi mọi số vốn là vốn của một năm.'],
 'geo11-b28-sgk2-t4-entry-v1':['Chỉ chọn vùng có giá trị ban đầu lớn hơn.','Coi mọi cách tính mức tăng là giống nhau.','Chỉ chọn vùng có giá trị cuối kì lớn hơn.'],
}
for id,choices in nearby_distractors.items():
    q=questions[id]; wrong=iter(choices)
    for option in q['options']:
        if option['id']!=q['answer']:option['text']=next(wrong)

for b in banks.values():
    for lesson in b['lessons']:
        for s in lesson['inquiryPath']['sections']:
            q=s['question']
            assert q['preparation'].strip() and q['prompt'].endswith('?'),q['id']
            assert len(q['prompt'].split())<=30,(q['id'],q['prompt'])
            assert len(q['preparation'].split())<=85,(q['id'],len(q['preparation'].split()))
            assert len({o['text'].strip().lower() for o in q['options']})==4,q['id']
    (root/f"src/content/grades/grade{b['grade']}.json").write_text(json.dumps(b,ensure_ascii=False,indent=2)+'\n')
changes=[]
old={q['id']:q for q in before}
for id,q in questions.items():
    changes.append({'id':id,'promptChanged':q['prompt']!=old[id]['prompt'],'optionsChanged':q['options']!=old[id]['options'],'preparationWords':len(q['preparation'].split()),'promptWords':len(q['prompt'].split()),'revisedBeyondSentenceSplit':id in revised})
result={'entryQuestions':len(changes),'preparations':len(changes),'situationSplitFromQuestion':split_count,'manuallyRewritten':len(revised),'promptChanges':sum(q['promptChanged'] for q in changes),'optionChanges':sum(q['optionsChanged'] for q in changes),'maxPromptWords':max(q['promptWords'] for q in changes),'maxPreparationWords':max(q['preparationWords'] for q in changes),'questions':changes}
(work/'editorial-changes.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in result.items() if k!='questions'}))
