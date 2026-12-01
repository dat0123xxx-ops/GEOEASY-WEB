> Hồ sơ đề xuất trước tích hợp. Nội dung cuối đã được áp dụng trong `src/content/grades/grade10.json`; kết quả hồi quy chung nằm tại `tests.txt` và `core-audit.json` cùng thư mục.

# Rà soát cốt lõi lớp 10 — hoàn tất 01/12/2026

Đã đọc toàn bộ body, topic, subtopic, mục tiêu và vận dụng của **40/40 bài** trong `src/content/grades/grade10.json`, đối chiếu AGENTS.md, CONTENT_RULES.md và các kiểm thử nội dung liên quan. Đề xuất gồm **102 topic, 114 subtopic, 216 summary, 126 ý ghi nhớ**; mỗi bài có 3–5 ý. Đây là biên tập và tự rà nội bộ theo nội dung, nguồn đã gắn trong file; không phải xác nhận duyệt giáo viên hoặc kiểm chứng lại mọi nguồn ngoài.

File bàn giao: `grade10-proposal.json`. Chỉ có các trường lessonId/takeaways/topic id/summary/subtopic title/summary theo schema được giao; thứ tự và tên nhánh trùng dữ liệu gốc. Không sửa source, tài liệu dự án, test, ngân hàng câu hỏi, studyGuide hoặc trạng thái duyệt; không gọi Sites/Git.

Đã rà từng mệnh đề với body: ưu tiên định nghĩa, nguyên nhân, đặc điểm và kĩ năng; bỏ lời nhắc chung lặp, giữ điều kiện có thể/nhìn chung khi quá trình không tất định. B28 và B30 đã viết rõ chủ ngữ theo góp ý. Summary còn **30,109 ký tự**, từ 39,790, giảm **24.3%**; tổng summary + takeaways giảm từ 50,684 xuống 41,242 ký tự, khoảng **18.6%**. Số ký tự là thước đo độ dài văn bản, không phải thước đo kết quả học tập.

Các điểm đã giữ khi rút gọn:

- B4–9: giả thuyết hình thành Trái Đất; vỏ khác thạch quyển; manti chủ yếu rắn, biến dạng dẻo; trượt ngang là mở rộng; mùa và ngày đêm được giải thích bằng trục nghiêng, chuyển động và hình học chiếu sáng. Hướng gió, nhiệt giảm 0,6°C/100 m là mô tả khái quát, không biến thành dự báo thời tiết.
- B10–16: trục °C/mm; dữ liệu SGK không ghi kỳ thống kê; lưu lượng m³/s khác thể tích; nước ngầm và bổ cập; độ muối 35‰ gần 35 g/kg; đai cao thuộc sườn tây Cáp-ca. B13 giữ ngưỡng khoảng 3 263,6 m³/s, lũ 6–10, cạn 11–5 nối qua năm, khác cảnh báo lũ.
- B19–29: mẫu số, ‰/% và cơ cấu dân số; GNI theo đơn vị thường trú, thu nhập sơ cấp, khác quốc tịch/mọi chuyển tiền; giá trị bình quân, cơ sở giá; sản lượng khác diện tích/năng suất; B27 đủ bốn nhóm kể cả cây lương thực khác, diện tích hình tròn khác bán kính; MW khác MWh.
- B31–40: tổng tác động khác cường độ trên sản phẩm; lượt khách khác số người, doanh thu khác lợi nhuận/GDP; tấn khác tấn.km và cự li bình quân có trọng số; cán cân khác tỉ lệ xuất/nhập; tài nguyên tái tạo phục hồi có điều kiện. B8/10/13/16/27/32/38 giữ yêu cầu đọc dữ liệu, xử lí, sản phẩm, nguồn và giới hạn phù hợp của bài thực hành.

Đã chạy kiểm tra Python chỉ đọc nguồn, ghép thử trong bộ nhớ: schema; 40 bài/216 summary; ID, thứ tự, tên nhánh; 3–5 ý; độ dài tối thiểu theo test; mọi trường bảo vệ trùng sâu sau khi bỏ đúng takeaways/summary. Bốn regex hiện có đều đạt: `giả thuyết`, quy tắc chuyển ngày, `mở rộng`, `thường trú`. Kiểm lại phép tính ngưỡng B13, tỉ số bán kính 1,2223 và tăng tổng 49,4% ở B27. Không sửa hoặc làm yếu kiểm thử; chưa chạy bộ ứng dụng vì chưa tích hợp nguồn.

Không phát hiện vấn đề nội dung nghiêm trọng còn mở trong phạm vi đối chiếu body của lượt này; `issues` để rỗng. Giới hạn thời gian/phạm vi của dữ liệu SGK, nguồn gốc nhánh mở rộng và trạng thái chờ duyệt tiếp tục có hiệu lực. Bước tiếp theo là tích hợp chỉ takeaways/summary rồi chạy các kiểm tra hiện có; bản đề xuất không tạo căn cứ thay đổi baseline học thuật.

Nguồn SHA-256: `b7d845d915d0f1a2df8ac8bdf5f96b283545f3ccbb9a9bac2ad7e2232e9c63e6`.
Đề xuất SHA-256: `0554a172fa777caada4ee05351facd318b5c11b1655f91937c328aeba515ffa2`.
