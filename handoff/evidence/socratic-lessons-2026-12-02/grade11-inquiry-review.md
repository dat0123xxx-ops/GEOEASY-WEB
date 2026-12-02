> Hồ sơ biên tập trước tích hợp. Nội dung hiện hành ở bank tương ứng; kết quả toàn bộ xem inquiry-audit.json và tests.txt.

# Rà soát đề xuất dẫn dắt lớp 11 — 02/12/2026

Bản đề xuất biên tập, **chưa giáo viên duyệt**, chưa tích hợp hay phát hành web. Chỉ tạo `grade11-inquiry.json` và báo cáo này trong thư mục work; không sửa bank, mã nguồn, tài liệu dự án, tests hoặc trạng thái học thuật.

- Đủ **31/31 bài**, **93/93 đề mục chính**, đúng ID và thứ tự bank; không tạo gate riêng nhánh a/b/c hay vận dụng.
- **93 câu dẫn dắt**, **93 hint**, **93 explanation**; mỗi câu có bốn phương án và một đáp án. Tình huống cung cấp dữ kiện để so sánh, dự đoán hoặc suy luận, không buộc nhớ thống kê ẩn trước khi mở mục.
- **251 ý trọng tâm**, mỗi đề mục 2–4 ý. Các ý khái quát kiến thức và điều kiện của đề mục; không thay nội dung hay summary nhánh đã có.
- **31 ví dụ/31 bài**: 21 ví dụ có nhãn giả định, 10 ví dụ từ nội dung bank có mốc khi cần. Ví dụ số tự đặt đều ghi giả định.
- **136 câu ôn cuối**, đúng quy tắc dung lượng; `sectionIds` hợp lệ và hợp các liên kết phủ **93/93** mục chính. Câu liên hệ nhiều mục thực sự hỏi nhiệm vụ/cấu trúc hoặc mục tiêu/cơ chế liên quan.
- **229 ID và 229 prompt duy nhất**; 33 sourceIds khác nhau, tất cả tồn tại trong bank.
- Phân bố đáp án gate: A=24, B=27, C=22, D=20; ôn cuối: A=34, B=36, C=32, D=34.

Đã tự rà từng prompt, bốn lựa chọn, đáp án, hint, explanation, ý trọng tâm và ví dụ với nội dung đề mục/nhánh, summary và sourceIds đã gắn trong bank. Thay các nhiễu lệch khỏi vấn đề bằng nhầm lẫn về hệ giá, mẫu số, phạm vi, diễn biến, điều kiện hay năng lực thực hiện. Giải nghĩa các viết tắt nền tảng ở phần mở đầu và FDI/ODA trong bài liên quan. Hint định hướng thao tác suy luận, không nêu chữ đáp án hoặc chép nguyên phương án đúng; explanation là nội dung chỉ dành sau khi trả lời đúng theo brief. Không đánh giá mastery hay hiệu quả học tập.

Script Python kiểm JSON/schema tối thiểu, thứ tự bài/mục, ID, 4 lựa chọn khác nhau, đáp án hợp lệ, nguồn thực, 2–4 ý, ví dụ mỗi bài, review-count, coverage, prompt trùng và hint chép nguyên đáp án: **đạt, 0 lỗi**. Đây là kiểm dữ liệu, không phải test giao diện hay chứng nhận sư phạm. Các phép tính giả định và số dùng lại từ SGK đã đối chiếu công thức, đơn vị và mốc; các số về ODA, cơ cấu GDP, tỉ trọng/điểm phần trăm không bị đổi thước đo.

## Dung lượng và độ phủ

`words` = tổng `len(body.split())` của mọi topic và subtopic, không tính vận dụng. Dưới 600 từ: 3 câu; 600–999: 4 câu; từ 1000: 5 câu.

| Bài | words | Mục/gate | Ôn cuối | Phủ mục |
| --- | ---: | ---: | ---: | ---: |
| geo11-b01 | 667 | 2 | 4 | 2/2 |
| geo11-b02 | 846 | 2 | 4 | 2/2 |
| geo11-b03 | 382 | 3 | 3 | 3/3 |
| geo11-b04 | 1053 | 2 | 5 | 2/2 |
| geo11-b05 | 550 | 4 | 3 | 4/4 |
| geo11-b06 | 1291 | 3 | 5 | 3/3 |
| geo11-b07 | 759 | 2 | 4 | 2/2 |
| geo11-b08 | 472 | 4 | 3 | 4/4 |
| geo11-b09 | 1263 | 3 | 5 | 3/3 |
| geo11-b10 | 479 | 4 | 3 | 4/4 |
| geo11-b11 | 1295 | 3 | 5 | 3/3 |
| geo11-b12 | 821 | 2 | 4 | 2/2 |
| geo11-b13 | 1065 | 4 | 5 | 4/4 |
| geo11-b14 | 478 | 4 | 3 | 4/4 |
| geo11-b15 | 1052 | 3 | 5 | 3/3 |
| geo11-b16 | 735 | 2 | 4 | 2/2 |
| geo11-b17 | 556 | 4 | 3 | 4/4 |
| geo11-b18 | 1123 | 3 | 5 | 3/3 |
| geo11-b19 | 1030 | 3 | 5 | 3/3 |
| geo11-b20 | 2247 | 3 | 5 | 3/3 |
| geo11-b21 | 1828 | 2 | 5 | 2/2 |
| geo11-b22 | 959 | 3 | 4 | 3/3 |
| geo11-b23 | 2032 | 3 | 5 | 3/3 |
| geo11-b24 | 2019 | 3 | 5 | 3/3 |
| geo11-b25 | 1322 | 4 | 5 | 4/4 |
| geo11-b26 | 2293 | 3 | 5 | 3/3 |
| geo11-b27 | 1824 | 2 | 5 | 2/2 |
| geo11-b28 | 992 | 4 | 4 | 4/4 |
| geo11-b29 | 1145 | 4 | 5 | 4/4 |
| geo11-b30 | 1857 | 3 | 5 | 3/3 |
| geo11-b31 | 1400 | 2 | 5 | 2/2 |

## Điểm học thuật cần giữ

- ASEAN: phân biệt SGK 2021, đồng ý nguyên tắc 2022 và Timor-Leste gia nhập đầy đủ 26/10/2025 theo nguồn đang có; vai trò Việt Nam năm 2020 giữ đúng nhiệm kì. EU: ba trụ cột Ma-xtrích là sơ đồ lịch sử 1993; EU/euro/Schengen khác phạm vi và mốc.
- B20: nhãn năm bảng 20.3 không thống nhất vẫn là giới hạn nguồn, chỉ dùng nhận xét định tính, không tính tốc độ từ cặp năm chưa rõ. Không nhầm I-ê-nít-xây với U-ran, hay hai mẫu số tỉ lệ rừng.
- B21: đúng bốn vùng SGK lựa chọn: **Trung ương, Trung tâm đất đen, U-ran, Viễn Đông**.
- B25: vẫn chưa đủ thuyết minh thước đo FDI/ODA trong bảng. Không tự gán vào/ra, dòng/tích luỹ, đăng kí/thực hiện hay cam kết/giải ngân; tổng mười đối tác không đổi thành toàn thế giới. ODA giảm rồi tăng giữa các mốc, không gọi tăng liên tục.
- B29: giữ bản đồ năm **2020**, kí hiệu ô tô là dữ liệu lịch sử; chưa xác nhận hoạt động lắp ráp hiện tại. Tốc độ GDP in riêng 0,0% năm 2020 không bị thay bằng tỉ số GDP USD hiện hành. Cơ cấu giữ thuế sản phẩm trừ trợ cấp.
- GDP hiện hành/tăng thực, tổng/bình quân, tỉ trọng/điểm phần trăm, đầu vào/kết quả, doanh thu/lợi nhuận, trữ lượng/sản lượng và năm dữ liệu/năm công bố đều được phân biệt trong câu và lời giải.

Ba giới hạn cụ thể B20/B25/B29 cũng được ghi trong `issues` của JSON. Không phát hiện lỗi schema hoặc thiếu coverage còn mở. Rà soát dựa trên bank và thông tin nguồn đã gắn; không tuyên bố đã mở lại toàn bộ tài liệu gốc bên ngoài hay giáo viên đã nghiệm thu.

Bank đối chiếu: `src/content/grades/grade11.json`, SHA-256 `b31b4dde1b1f38d5fc86096c11b813b948bcafd0dd0f41d18affa3db6fa2d065`. Bản đề xuất không thay body, heading, summary, takeaway, mục tiêu, nguồn, studyGuide, mcq, caseStudies, examScopes hoặc baseline cũ.
