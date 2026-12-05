# Lời dẫn mở đầu 196 bài — C3.1

Đã hoàn thành bản đề xuất tại `lesson-intros.json`, dạng object `lessonId → overview`. `lesson-intros-final.txt` là bản đọc cùng nội dung; các file có tên `revised` hoặc `rest` là nháp, không dùng để tích hợp. Chỉ ghi file trong thư mục work, không sửa bank JSON, câu hỏi, nguồn hay trạng thái duyệt.

## Phạm vi đã đọc

- Đọc BRIEF.md, AGENTS.md, CONTENT_RULES.md và SOURCE_OF_TRUTH.md; đọc mốc công việc hiện hành ở START_HERE, CURRENT_STATE và ROADMAP.
- Đọc toàn bộ 196 overview cũ và tên các đề mục chính trong `intro-reading.txt`, cùng 90 lời dẫn nháp lớp 6–9 trong `lesson-intros.txt`.
- Đối chiếu đủ 196 `lessonId` của 7 bank live. Số mục theo lớp: 6: 31; 7: 21; 8: 14; 9: 24; 10: 40; 11: 31; 12: 35.
- Đợt này biên tập phần định hướng đầu bài. Không nhận là đã đọc lại toàn bộ body/nhánh hay đã kiểm chứng học thuật mọi kiến thức bên trong bài; việc rà thân bài do các agent được giao từng lớp thực hiện.

## Cách biên tập

Rà và sửa cả 90 nháp lớp 6–9, viết đủ 106 lời dẫn lớp 10–12. Các chuỗi nhiệm vụ cũ được chuyển thành câu hoàn chỉnh, có người học hoặc nội dung làm chủ thể. Lời dẫn cho biết bài sẽ giúp học sinh kết nối điều gì, dùng tư liệu nào hoặc nhìn lại hoạt động quen thuộc ra sao.

Theo chỉ dẫn bổ sung, phần lớn lời dẫn dùng câu khẳng định và định hướng đọc. Chỉ giữ 10 lời dẫn mở bằng câu hỏi cụ thể, chủ yếu ở lớp nhỏ và những thao tác đời sống quen thuộc. Không thêm định nghĩa, cơ chế hay kết luận khoa học để thay phần kiến thức sau gate; không thêm số liệu, mốc thời gian, nhận xét về hiện trạng hoặc lời tự nhận kinh nghiệm nghề nghiệp.

## Kiểm tra bản đề xuất

- Đủ 196 mã, không thiếu/thừa so với 7 bank live, không trùng lời dẫn nguyên văn.
- Mỗi lời dẫn có 1–2 câu hoàn chỉnh, dài 30–43 từ theo cách đếm tách khoảng trắng; không có mục ngoài khoảng yêu cầu 25–45 từ.
- 10 mục có câu hỏi; không có chữ số trong nội dung lời dẫn, không mở đầu đồng loạt bằng “Bài học này”.
- Kiểm tra máy lưu tại `intro-checks.json`. Chưa áp map vào source, chưa chạy kiểm thử ứng dụng vì chỉ tạo nội dung đề xuất trong work.

## Ba mẫu sau biên tập

**Lớp 6, Bài 7:** “Mỗi ngày, em đều trải qua buổi sáng và buổi tối. Em sẽ quan sát chuyển động tự quay của Trái Đất rồi tìm hiểu những hiện tượng gắn với chuyển động ấy.”

Lời dẫn bắt đầu bằng trải nghiệm quen thuộc, đặt nhiệm vụ quan sát và tìm hiểu; không trình bày sẵn cơ chế tạo ngày đêm hoặc các hệ quả.

**Lớp 9, Bài 13:** “Đồng bằng sông Hồng được tìm hiểu qua mối liên hệ giữa tự nhiên, con người và sản xuất. Phần học giúp em kết nối những yếu tố ấy với vai trò của Hà Nội.”

Thay đoạn cũ liệt kê thế mạnh, chuyển dịch và sức ép bằng định hướng kết nối nội dung, tránh đưa lý thuyết ra trước khi mở đề mục.

**Lớp 12, Bài 29:** “Em sẽ tìm bằng chứng về quan hệ giữa phát triển kinh tế, xã hội với quốc phòng, an ninh ở Duyên hải Nam Trung Bộ và Tây Nguyên. Báo cáo giúp em giải thích quan hệ hai chiều này.”

Nêu đúng đối tượng thực hành và cách tiếp cận bằng bằng chứng, không đưa sẵn nhận xét hay kết luận cho báo cáo.

**NGỪNG GHI.** Root có thể áp `lesson-intros.json` khi các bank đã ngừng ghi. Bản này là biên tập nội bộ, không thay nghiệm thu giáo viên, học sinh hoặc thiết bị.
