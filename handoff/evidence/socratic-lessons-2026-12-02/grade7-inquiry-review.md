> Hồ sơ biên tập trước tích hợp. Nội dung hiện hành ở bank tương ứng; kết quả toàn bộ xem inquiry-audit.json và tests.txt.

# Rà soát đề xuất dẫn dắt lớp 7 — 02/12/2026

Đã hoàn tất bản đề xuất trong `grade7-inquiry.json`: **21/21 bài, 58/58 topic chính**, đúng ID và thứ tự bank. Có **58 câu dẫn dắt, 58 hint, 83 câu ôn, 141 lời giải, 192 ý trọng tâm và 21 ví dụ**. Mỗi section có 2–4 ý; mỗi bài có ít nhất một ví dụ. Không tạo gate cho nhánh con hoặc phần vận dụng.

Đây là đề xuất biên tập, **chưa được giáo viên duyệt**. Không thay trạng thái học thuật hoặc dữ liệu ứng dụng. Chỉ ghi hai file đề xuất lớp 7 trong work; không sửa src/docs/tests/Git hoặc gọi Sites.

## Căn cứ và cách rà

Đã đọc `EDITORIAL_BRIEF.md`, `AGENTS.md`, `START_HERE.md`, trạng thái/lộ trình, `handoff/CONTENT_RULES.md`, toàn bộ body và nhánh con của `src/content/grades/grade7.json`, cùng các guard lớp 7 về châu Âu, Á/khu vực Á, Phi/thực hành, Bắc–Nam Mỹ, Đại Dương–Nam Cực và chủ đề chung. Nguồn đối chiếu trong lượt này là body và hồ sơ nguồn đã gắn trong bank; không nhận đã mở lại toàn bộ trang SGK/primary source bên ngoài. Mã SGK đang dùng là bản h26 theo hồ sơ nguồn `g7-reader-h26`.

Đã tự rà toàn bộ 141 prompt, các lựa chọn, đáp án, lời giải, 58 hint, 192 ý và 21 ví dụ. Tình huống dẫn dắt dùng so sánh, dự đoán, mâu thuẫn, nguyên nhân hoặc chọn phương pháp; không đòi nhớ số thống kê đang bị khoá. Các phép tính, ngày tự đặt hoặc mô hình P/Q đều được ghi giả định. Câu ôn đổi prompt hoặc tình huống so với câu dẫn dắt.

## Số câu và độ phủ

`n` được tính đúng bằng tổng `len(body.split())` của mọi topic và subtopic, không tính vận dụng: dưới 600 từ là 3 câu, 600–999 từ là 4, từ 1.000 là 5. Mọi `reviewQuestions.sectionIds` hợp lệ; hợp các ID ôn phủ đủ 58/58 topic, các câu liên hệ thực sự hỏi nội dung của các mục gắn.

| Bài | n (từ) | Topic/câu dẫn dắt | Câu ôn | Ý trọng tâm | Ví dụ |
|---|---:|---:|---:|---:|---:|
| geo7-b01 | 595 | 2 | 3 | 7 | 1 |
| geo7-b02 | 388 | 3 | 3 | 9 | 1 |
| geo7-b03 | 462 | 3 | 3 | 9 | 1 |
| geo7-b04 | 252 | 2 | 3 | 6 | 1 |
| geo7-b05 | 910 | 2 | 4 | 7 | 1 |
| geo7-b06 | 556 | 2 | 3 | 6 | 1 |
| geo7-b07 | 993 | 2 | 4 | 7 | 1 |
| geo7-b08 | 744 | 3 | 4 | 9 | 1 |
| geo7-b09 | 1052 | 3 | 5 | 10 | 1 |
| geo7-b10 | 732 | 2 | 4 | 7 | 1 |
| geo7-b11 | 708 | 4 | 4 | 12 | 1 |
| geo7-b12 | 734 | 3 | 4 | 9 | 1 |
| geo7-b13 | 388 | 2 | 3 | 6 | 1 |
| geo7-b14 | 624 | 4 | 4 | 12 | 1 |
| geo7-b15 | 1004 | 3 | 5 | 11 | 1 |
| geo7-b16 | 787 | 3 | 4 | 10 | 1 |
| geo7-b17 | 1050 | 2 | 5 | 8 | 1 |
| geo7-b18 | 1138 | 4 | 5 | 15 | 1 |
| geo7-b19 | 921 | 4 | 4 | 14 | 1 |
| geo7-chude-51 | 871 | 3 | 4 | 10 | 1 |
| geo7-chude-do-thi | 1039 | 2 | 5 | 8 | 1 |

## Kết quả kiểm tra

Script Python chỉ đọc bank và kiểm hai sản phẩm đề xuất: JSON/schema, đủ bài/topic, thứ tự và ID; mỗi câu có A–D riêng, một đáp án hợp lệ, lời giải và sourceIds thật; 2–4 ý/topic; hint không chép phương án đúng hoặc nêu chữ đáp án; số ôn đúng rule, coverage đủ; không trùng ID hoặc prompt kể cả chuẩn hoá dấu câu. **Tất cả đạt, không có lỗi còn mở trong `issues`.**

Phân bố đáp án: A=36, B=35, C=35, D=35; đã xáo trộn để tránh chu kì cố định. Dùng 72 source ID có thật trong bank. Đã tính lại các ví dụ mật độ, GDP/người, mức tăng, ‰→%, vĩ độ, biến động rừng và cân đối nước; đơn vị và mẫu số khớp.

## Guard học thuật đã đối chiếu

- Số liệu lịch sử giữ năm, phạm vi và đơn vị: cơ cấu tuổi Âu 1990/2020, GDP EU 2020, dân Á 2020 loại Nga, Phi 2020 và tỉ lệ 2015–2020, đô thị Bắc Mỹ/Trung–Nam Mỹ/Ô-xtrây-li-a 2020. Không chuyển tỉ lệ một năm thành tốc độ hoặc bình quân thành thu nhập từng người.
- Mật độ Á loại cả dân và diện tích Nga; không ghép mẫu số 44,4 triệu km². Sáu khu vực SGK h26 giữ Xi-bia ở Bắc Á, I-ran ở Nam Á; không suy chủ quyền từ màu tô.
- Châu Mỹ: 72°B–54°N là phần đất liền theo SGK, B=Bắc/N=Nam; 126° là góc vĩ độ, không là km. Châu Phi giữ thứ ba sau Á và châu Mĩ theo hệ chia SGK. Phân biệt eo đất với kênh.
- Cư dân bản địa có trước 1492; Cô-lôm-bô tới Ca-ri-bê, không tới Ấn Độ hoặc là người Âu đầu tiên từng tới châu Mỹ. Nêu rõ cưỡng bức di chuyển, lao động nô lệ, xâm chiếm, dịch bệnh; không gộp thành di cư tự nguyện hoặc gán năng lực theo nguồn gốc.
- Rừng A-ma-dôn 4,0→3,39 triệu km² là phạm vi Bra-xin năm 1970→2019, giảm chung 610.000 km² cả khoảng. Hai mốc chưa cho từng chuyển đổi, nguyên nhân, mức mất hằng năm hay chất lượng phục hồi; không gán tỉ lệ ôxy cố định.
- Đại Dương: tách lục địa Ô-xtrây-li-a với vùng đảo; Can-bê-ra nội địa, thú mỏ vịt đẻ trứng, các cộng đồng bản địa có trước châu Âu. Tưới tiết kiệm mỗi ruộng chưa chứng minh tổng lấy nước giảm khi diện tích tăng.
- Nam Cực: kí Hiệp ước 1959 khác hiệu lực 1961; Nghị định thư 1991/1998 và Điều 7 cấm hoạt động khoáng sản trừ nghiên cứu, không có suy diễn tự hết hạn 2048. Tách băng biển–băng lục địa, diện tích–extent–thể tích; không đổi diện tích thành dâng biển hoặc hai mốc thành xu thế dài hạn. Kịch bản giữ điều kiện, phạm vi, bất định.
- Lịch sử Nam Phi tách cộng hoà 1961, bầu cử tháng 4/1994 và nhậm chức 10/5/1994; ngày sự kiện khác ngày viết nguồn. Thành lập cộng hoà chưa chấm dứt A-pác-thai, bước chuyển chính trị chưa xoá ngay mọi bất bình đẳng.
- Chủ đề chung: Cô-lôm-bô có nhiều chuyến 1492–1502; Ma-gien-lăng mất 1521, Ê-ca-nô và Victoria tiếp tục qua Ấn Độ Dương về 1522; thành tựu thuộc đoàn. Đô thị cổ/trung đại giữ cả tự nhiên, sản xuất, tổ chức, vai trò thương nhân; không dùng hiện trạng để suy nguyên vẹn quá khứ.

## Điểm đã sửa khi tự rà và giới hạn

Đã thay 32 phương án nhiễu kiểu đếm tên, đổi màu hoặc hiệu ứng bằng các nhầm lẫn về phạm vi, mẫu số, thời điểm, nguồn và quan hệ địa lí. Đã bổ sung dữ kiện cơ chế tảo–ôxy cho câu dẫn dắt về nước hồ để học sinh suy luận trước khi mở mục; đánh dấu năm viết trang giả định trong bài thực hành Nam Phi; bổ sung nguồn mở rộng về Mê-rô-ê, Samba de Roda, thú mỏ vịt và Điều 7.

Chưa thử với học sinh, chưa chuẩn hoá độ khó hay đo hiệu quả. Chưa triển khai hành vi khoá/mở: đề xuất giữ tách hint và explanation để tích hợp theo yêu cầu chỉ đúng mới mở, sai chỉ hiện hint. Không chạy kiểm thử ứng dụng/build vì không sửa ứng dụng. Không thay body, summary, takeaways, headings/subtopics, mục tiêu, ngân hàng cũ, studyGuide, caseStudies hoặc examScopes.

SHA-256 bank đã đọc: `694ecbd74b184c0b7598525d9bd50e2e77128dc3f2c7bc445430dc833221e3fc`.
SHA-256 JSON bàn giao: `4c6e16b9c01184c06640f817b3b1d9745943ed70534b69a4bf8e848b87c8b165`.
