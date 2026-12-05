# Biên tập lớp 12 C3.1 — 04/12/2026

Đã đọc toàn bộ bản học lớp 12: 35 bài, 102 đề mục chính, 136 nhánh (238 node). Giữ những câu đã rõ; sửa nội dung body ở 113 node và cập nhật summary tương ứng, keyIdeas của 102 đề mục luôn đồng nhất với body.

Đã thêm 147 nhóm đọc tại 71 node có ít nhất bốn ý và có các cụm nghĩa khác nhau. Phần ngắn giữ nguyên luồng đọc, không thêm nhãn. Các nhóm theo nội dung thực: “Vị trí trong khu vực”, “Giới hạn phần đất liền”, “Nền nhiệt và độ ẩm”, “Gió trong mùa đông”, “Cơ cấu theo tuổi”, “Trình độ học vấn”, “Hai nhiệm vụ thực hành”, “Số liệu và giới hạn sử dụng”, “Quy mô và năng suất lúa”...

## Thay đổi văn phong

- Thay các chuỗi từ khoá, dấu mũi tên và nhãn thiếu chủ thể bằng câu có quan hệ rõ. Không còn dấu mũi tên trong body.
- Trước: “Nội chí tuyến → nhận nhiều bức xạ, tạo nền nhiệt cao.” Sau: “Nằm trong vùng nội chí tuyến giúp nước ta nhận nhiều bức xạ Mặt Trời, tạo nền nhiệt cao.”
- Trước: “MW khác kWh.” Sau: “MW đo công suất, còn kWh đo lượng điện sản xuất hoặc tiêu thụ trong một khoảng thời gian.”
- Trước: “Thành thị 38,1%.” Sau: “Theo cùng mốc 2024, dân thành thị chiếm 38,1% dân số vùng.”
- Trước: “Điều kiện và tiềm năng.” Sau: “Tiếp theo, em nêu những điều kiện và tiềm năng giúp hoạt động hoặc sản phẩm phát triển.”
- Các bảng so hai mốc được viết “tăng từ… lên…”, “giảm từ… xuống…”; giữ số, đơn vị, phạm vi và năm. Giữ riêng cơ cấu giá trị sản xuất, GDP/GRDP, sản lượng, công suất, diện tích và chỉ tiêu vận tải.
- Làm rõ lượng tài nguyên trong mỏ với lượng khai thác theo kì; điểm phần trăm, mẫu số và giới hạn suy luận đã có trong nội dung được giữ.
- Nội dung biển giữ chủ quyền khác quyền chủ quyền/tài phán, giới hạn từ đường cơ sở, điều kiện thềm lục địa mở rộng và phân định vùng chồng lấn.

## Kiểm tra đã thực hiện

- JSON đọc/ghi hợp lệ; git diff --check đạt cho grade12.json.
- Nội dung mọi câu hỏi, lựa chọn, đáp án, lời giải, hint, preparation và các field nguồn/ID/SGKoutline không đổi theo so sánh đối tượng sau khi chỉ loại các field lý thuyết được phép.
- Giữ toàn bộ mcq/caseStudies/examScopes/source metadata, application/studyGuide, overview/objectives/takeaways.
- Mỗi mainbody đúng keyIdeas.join('\n\n'); thứ tự điểm của mọi readingGroups đúng toàn bộ body.
- Mọi nhóm có 2 điểm trở lên, tiêu đề 2–9 từ, không rỗng.
- Ý dài nhất hiện 35 từ; không áp việc cắt câu cứng để đạt mốc này.
- So toàn bộ các số trong body trước/sau theo node: không mất số liệu kiến thức. Chỉ mất chữ số đánh số “Nội dung 1/2” ở hai bài thực hành vì đã viết “nhiệm vụ thứ nhất/thứ hai”.
- Các mốc địa giới SGK 2026, tham chiếu số liệu 2024, mốc 2025 và đơn vị, điều kiện khoa học được giữ.

Đây là rà soát biên tập và kiểm tính toàn vẹn bằng mã, không phải nghiệm thu của giáo viên/học sinh, xác nhận mới từ SGK gốc hoặc kiểm tra trên thiết bị thật. Không nâng trạng thái duyệt học thuật. Root thực hiện kiểm thử chung, UI/âm thanh và phát hành.

NGỪNG GHI: grade12.json đã bàn giao, không còn script hay tiến trình đang ghi.
