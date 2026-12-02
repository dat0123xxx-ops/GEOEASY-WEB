> Hồ sơ biên tập trước tích hợp. Nội dung hiện hành ở bank tương ứng; kết quả toàn bộ xem inquiry-audit.json và tests.txt.

# Rà soát đề xuất dẫn dắt lớp 8 — 02/12/2026

Đã hoàn tất `grade8-inquiry.json`: **14/14 bài, 37/37 topic chính**, đúng ID và thứ tự bank. Có **37 câu dẫn dắt, 37 hint, 49 câu ôn, 86 lời giải, 128 ý trọng tâm và 14 ví dụ**. Mỗi section có 2–4 ý, mỗi bài có ít nhất một ví dụ. Không thêm gate cho nhánh con hay vận dụng.

Đây là đề xuất biên tập, **chưa được giáo viên duyệt**; không thay trạng thái học thuật, cấu trúc SGK hoặc ứng dụng. Chỉ ghi hai sản phẩm lớp 8 trong work, không sửa src/docs/tests/Git hoặc gọi Sites.

## Căn cứ và phạm vi rà

Đã đọc brief, AGENTS, chuẩn nội dung và toàn bộ body/nhánh/nguồn của bank lớp 8, cùng `grade8OpeningReview.test.ts` và `grade8WaterEnvironmentReview.test.ts`. Đối chiếu theo nội dung và hồ sơ nguồn đã có trong bank, không nhận đã mở lại toàn bộ SGK hoặc nguồn ngoài. Nguồn cấu trúc/nội dung SGK là `g8-sgk-student`; không dùng sách giáo viên thay SGK học sinh.

Đã tự rà toàn bộ 86 prompt, bốn lựa chọn, đáp án, lời giải, 37 hint, 128 ý trọng tâm và 14 ví dụ với body. Câu dẫn dắt có dữ kiện để suy luận trước khi mở mục; sử dụng so sánh, dự đoán, mâu thuẫn hoặc chọn cách kiểm tra. Không hỏi nhớ số thống kê ẩn. Tình huống, kí hiệu và số tự đặt có nhãn giả định; câu ôn đổi prompt/tình huống so với câu dẫn dắt.

## Số câu và độ phủ

`n` là tổng `len(body.split())` của mọi topic và subtopic, bỏ vận dụng; n<600 có 3 câu, 600≤n<1.000 có 4, n≥1.000 có 5. Cả 14 bài khớp rule. Hợp `sectionIds` của câu ôn phủ **37/37 topic**, mọi ID gắn câu đều hợp lệ và liên quan nội dung được hỏi.

| Bài | n (từ) | Topic/câu dẫn dắt | Câu ôn | Ý trọng tâm | Ví dụ |
|---|---:|---:|---:|---:|---:|
| geo8-b01 | 419 | 3 | 3 | 10 | 1 |
| geo8-b02 | 900 | 3 | 4 | 12 | 1 |
| geo8-b03 | 360 | 3 | 3 | 9 | 1 |
| geo8-b04 | 666 | 2 | 4 | 8 | 1 |
| geo8-b05 | 233 | 1 | 3 | 4 | 1 |
| geo8-b06 | 603 | 3 | 4 | 10 | 1 |
| geo8-b07 | 399 | 3 | 3 | 9 | 1 |
| geo8-b08 | 587 | 3 | 3 | 10 | 1 |
| geo8-b09 | 619 | 3 | 4 | 10 | 1 |
| geo8-b10 | 315 | 2 | 3 | 6 | 1 |
| geo8-b11 | 620 | 3 | 4 | 11 | 1 |
| geo8-b12 | 364 | 2 | 3 | 7 | 1 |
| geo8-chude-64 | 725 | 3 | 4 | 11 | 1 |
| geo8-chude-65 | 880 | 3 | 4 | 11 | 1 |

## Kết quả kiểm tra

Script Python chỉ đọc bank và kiểm sản phẩm work: schema, số bài/topic, thứ tự/ID, A–D riêng biệt, một answer hợp lệ, explanation/sourceIds thật, 2–4 ý, ví dụ mỗi bài, hint không chép phương án đúng hoặc nêu chữ đáp án, số câu theo n, coverage, ID/prompt trùng kể cả chuẩn hoá dấu câu. **Tất cả đạt; không có lỗi còn mở trong `issues`.** Prompt cũng không trùng bộ đề xuất lớp 7.

Phân bố đáp án sau xáo trộn: A=22, B=22, C=21, D=21; không dùng chu kì cố định. Có 12 source ID thật trong bank. Đã tính lại chênh kim loại, trục mưa, biên độ, trữ hồ, nhu cầu nước độc lập, số loài, rác thu gom và so cự li trên sơ đồ.

## Guard học thuật đã kiểm

- **Pháp lí biển:** nội thuỷ/lãnh hải gắn chủ quyền, vùng đặc quyền kinh tế và thềm lục địa có các quyền theo quy định, không đồng nhất chủ quyền đầy đủ hoặc vùng trời trên toàn vùng đặc quyền kinh tế. Lãnh hải 12 hải lí từ đường cơ sở, tiếp giáp 12 từ ranh ngoài lãnh hải, giới hạn 200 tính từ đường cơ sở, không cộng thành 212. Thềm pháp lí là đáy và lòng đất, khác thềm địa hình và khối nước.
- Sơ đồ P=8, Q=40 hải lí ghi rõ **giả định không chồng lấn**, chỉ luyện so với 12, không xác lập phân định thực tế. Đường cơ sở khác đường phân định; vịnh Bắc Bộ gắn Hiệp định kí 25/12/2000. Biển Đông khác vùng biển một quốc gia; màu bản đồ hoặc tiềm năng tài nguyên không thay căn cứ pháp luật, điều ước.
- **Mốc 2025:** 34 tỉnh, thành phố là bảng SGK năm 2025; không tự ghi hiện hành hoặc cập nhật hằng năm. Địa giới không được dùng làm nguyên nhân khí hậu.
- **Khí hậu:** trung bình năm trên 20°C có ngoại lệ núi cao, không là từng ngày; mưa 1.500–2.000 mm/năm khác độ ẩm trên 80%, không là mọi điểm. Phân biệt gió mùa Đông Bắc với Tín phong cùng hướng; mùa hạ, phơn và mưa thu–đông miền Trung giữ điều kiện. Đai độ cao là mốc khái quát theo miền, không cố định mọi sườn.
- Biểu đồ SGK Láng/Tân Sơn Hoà/Móng Cái/Điện Biên và bộ GEOEASY giả định giữ riêng; so đúng trục, đơn vị, số ước đọc. Ví dụ hai trục đã ghi bắt đầu từ 0. Không tự gán thời kì cho hình SGK chưa ghi rõ. Biên độ dùng nhiệt độ **trung bình tháng** cao nhất–thấp nhất; tổng mưa cộng đủ 12 tháng.
- Ví dụ khí hậu 1958–2018 giữ là lịch sử; một ngày/năm hoặc hai mốc ngắn không xác định xu thế dài hạn. Xu thế tăng vẫn có dao động; không lấy trung bình giản đơn các trung bình giai đoạn dài ngắn khác nhau. Giảm nhẹ khác thích ứng; tiết kiệm nước chưa tự chứng minh giảm phát thải.
- **Nước:** hệ thống sông khác lưu vực, ranh lưu vực không buộc trùng tỉnh. Hồng/Thu Bồn/Cửu Long có lịch lũ khái quát khác, không là dự báo hoặc vận hành hiện tại. Nước tới khác trữ; cân bằng có trữ đầu và dòng vào–ra, đơn vị nghìn m³ cùng kì. Nhu cầu độc lập mới cộng; nước phát điện dùng nối tiếp ở hạ lưu không tính hai lần như nước lấy mất. Nước ngầm không tự sạch/vô hạn.
- **Địa hình, khoáng sản:** 3/4 là diện tích đất liền, không số đỉnh hoặc độ cao. Chênh cao không cho độ dốc khi thiếu khoảng ngang, địa hình không cho trữ lượng mỏ hoặc tự đủ xây thuỷ điện. Kim loại dùng được khác quặng; vật liệu thu hồi đã dùng được, không trùng, chưa đổi sang quặng khi thiếu hàm lượng/hiệu suất. Chiến lược 2023 là định hướng, không là kết quả đã đạt.
- **Đất, sinh vật:** đất do nhiều nhân tố, mốc đất mùn/feralit 1.600–1.700 m không đồng nhất đai khí hậu. Màu đất chưa đủ xác định ô nhiễm; phù sa khác ngọt–phèn–mặn. Đếm loài chưa đo đủ gen/cá thể; rừng trồng chưa thay đủ rừng tự nhiên, ngoại lai không đồng nghĩa mọi loài đều xâm hại. Bảo tồn gắn sinh cảnh và quản lí phù hợp.
- **Biển đảo, môi trường:** độ muối 32–33‰ không là %, hướng dòng theo đầu mũi tên khác cách gọi gió; triều khác nơi/mùa. Rác thu gom giảm chưa chứng minh rác phát sinh giảm. Tài nguyên có giới hạn, các ngành chia sẻ không gian và cần bảo vệ sinh cảnh.
- **Nhánh lịch sử:** giữ mạch Hồng thời Lý–Trần, Lê–Nguyễn/Nguyễn Công Trứ và Cửu Long Phù Nam–Óc Eo, từ khoảng XVII, Vĩnh Tế đầu XIX. Chủ đề biển đảo giữ đủ bốn nhánh từ tiền sử, VII TCN–X, X–XV, XVI–XIX và phần nối **1802–1884, 1884–1945, từ 1945** trong nhánh cuối. Không biến khảo cổ/đánh bắt đơn lẻ thành ranh giới pháp lí hiện nay; tách chủ thể, thời kì, lịch sử xác lập, hiện trạng kiểm soát và giải quyết tranh chấp.

## Điều chỉnh qua tự rà và giới hạn

Đã thay các nhiễu kiểu tên hồ, xem ảnh hoặc đổi tên bằng nhầm lẫn địa lí/phương pháp có ý nghĩa; sửa cách diễn đạt “ít hơn” kim loại để rõ so với P; bổ sung điều kiện vật liệu thu hồi đã dùng được và không trùng, trục bắt đầu từ 0, nhiệt độ trung bình tháng, đơn vị nghìn m³, nguồn phương pháp và câu ôn phủ cả nước–đất–sinh vật.

Chưa thử học sinh hoặc chuẩn hoá độ khó, chưa có giáo viên phê duyệt. Chưa triển khai khoá/mở hoặc đo hiệu quả; hint và explanation được tách theo brief để khi tích hợp sai chỉ hiện hint, đúng mới mở và hiện lời giải. Không chạy build/kiểm thử ứng dụng vì không sửa ứng dụng. Body, summary, takeaways, đề mục/nhánh, mục tiêu, nguồn cũ, studyGuide, mcq/caseStudies/examScopes giữ ngoài phạm vi tác vụ.

SHA-256 bank đã đọc: `a23df8b5971a41d6d344d7c853f9c2d6c23cc45fe9b2c5fde66f613648c1aa8c`.
SHA-256 JSON bàn giao: `90bce82456bea32a2b1785af4024ae802d18275c5fd9097fbfa1bb48e9c83e9c`.
