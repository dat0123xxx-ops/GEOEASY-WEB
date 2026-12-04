# Biên tập lớp 10 theo mẫu hành văn — 04/12/2026

Đã sửa duy nhất `src/content/grades/grade10.json`. Không commit, push, triển khai hoặc sửa tài liệu/baseline dự án.

- Phạm vi: 40 bài, 102 đề mục chính, 114 nhánh, 337 ý chính; giữ 136 câu ôn, 3–5 câu/bài, bốn lựa chọn.
- Đã đọc tám mẫu lớp 10 (Bài 2, 3, 4, 5, 6, 7, 9, 11). Học cách chia Khái niệm/Đặc điểm/Nguyên nhân–hệ quả, mỗi dòng một ý. Không nhập hình hoặc chép nguyên mẫu; không coi mẫu là bằng chứng xác nhận mới.
- Nội dung chính và nhánh giảm từ 24.099 xuống 12.187 từ (49,4%); từng ý có tối đa 35 từ. Đây là độ gọn văn bản, không phải phần trăm nghiệm thu học thuật.
- Toàn bộ `topic.body` thống nhất với `inquiryPath.sections.keyIdeas.join('\n\n')`; `summary` cùng kiến thức. Mỗi nhánh được viết lại thành các ý ngắn, giữ định nghĩa, quá trình, ví dụ, đơn vị và các điều kiện cần thiết.
- Rút 40 vận dụng thành các bước ngắn, không bỏ mốc/năm, tên bảng cần dùng hoặc điều kiện dữ kiện giả định.
- Rà 136 câu ôn theo kiến thức mới; viết lại năm câu ở Bài 4, 8, 9, 15, 36 để hỏi thẳng kiến thức hoặc quan hệ, giảm kiểm tra lắt léo về nguồn/“kết luận chưa có căn cứ”. Giữ ID, nguồn, sectionIds và chữ đáp án đúng; cập nhật câu dẫn, bốn phương án, lời giải cùng nhau.
- Giữ các phân biệt quan trọng: elip gần tròn; 66°33′ với mặt phẳng quỹ đạo/23°27′ với vuông góc; khoảng 24 giờ/365 ngày6giờ; manti/quyển mềm chủ yếu rắn; 35‰ = gần35g/kg; lưu lượng khác thể tích; điểm phần trăm khác phần trăm; GDP/GNI, đơn vị thường trú; công suất khác điện năng; nguồn lực trong–ngoài theo phạm vi.
- Không sao chép các điểm quá tuyệt đối trong mẫu về ngày đêm, mùa, mưa, khí áp hoặc “3 quá trình” ngoại lực (thực tế bài xét phong hoá, bóc mòn, vận chuyển, bồi tụ).

Kiểm tra cục bộ bằng Python: JSON hợp lệ; giữ grade/sources/mcq/caseStudies/examScopes; giữ toàn bộ lessonId, ID, tên/thứ tự đề mục, tên/thứ tự nhánh, sourceIds và textbookAlignment; giữ nguyên câu hỏi mở đầu (root sẽ thay chung); mainbody khớp keyIdeas; tất cả ý body/nhánh và ý vận dụng≤35 từ; câu dẫn ôn≤30 từ, bốn phương án phân biệt và sourceIds/sectionIds/answer giữ nguyên. Không chạy bộ test chung khi các agent còn sửa.

Chờ root tích hợp giao diện một chế độ học, các câu mở đầu mới, kiểm thử chung, xử lí fixture lịch sử và phát hành. Chưa có giáo viên duyệt hoặc học sinh thử đọc; không nâng approval, thiết bị, hiệu chuẩn hay tiến độ nghiệm thu.
