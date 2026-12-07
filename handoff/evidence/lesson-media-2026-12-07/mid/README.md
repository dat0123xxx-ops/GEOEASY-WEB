# Minh họa bổ sung lớp 9–10

Đã chuẩn bị 19 SVG gốc và 39 vị trí chính xác cho toàn bộ bài lớp9–10 còn thiếu hình trong danh sách đầu đợt. `manifest.json` để root nhập registry; không sửa bank, component, test, hoặc tài nguyên cũ.

- 19 SVG: 20.516 byte gzip9 tổng, trong ngân sách22KB. Vẽ bằng hình học gốc, credit GEOEASY; không sao chép ảnh hoặc khung hình bên ngoài.
- Nhãn tiếng Việt, alt, caption, quan sát và giới hạn; ít nhất20px ở kích thước gốc1000×700. Kiến thức hỗ trợ bởi sourceIds của đề mục SGK thực. Không coi sơ đồ là bản sao nguyên trang sách.
- Dữ liệu mật độ, dòng chảy, hai thanh100%, biểu đồ tròn và bảng nguồn đều ghi rõ giả định. Bán kính biểu đồ tròn đúng căn tỉ số tổng, không nhân bán kính trực tiếp theo tổng.
- Các nguồn tái dùng giữ đúng địa điểm: mỏ ởChi-lê không gọi làViệtNam; ảnh lúa tạiViệtNam không tự gán cho một châu thổ; ảnhSentinel2 tháng2/2025 không được dùng chứng minh xu thế khí hậu.
- Bản hành chính hiện hành hỗ trợ đối chiếu tên tỉnh/thành cho9B09, không có vị trí khu công nghiệp; caption nhắc riêng mốcSGK2024 và map06/12/2026.
- Vùng tiếp giáp12–24hải lí được vẽ nằm trên cùng phần nước trongEEZ; EEZ ngoài lãnh hải và giới hạn tối đa200hải lí tính từ đường cơ sở. Không vẽ đường phân định biển.
- Các biểu tượng lao động không đủ làm căn cứ tự xác định trạng thái; cần đúng tiêu chí tìm/sẵn sàng làm, thiếu giờ làm. Nhóm tuổi thống kê không đồng nhất tuổi lao động/nghỉ hưu.

`build_mid.py` tái lập19asset vàmanifest, `render_mid.py` dùnglibrsvg/cairo tạo19PNG native, `validate_mid.py` kiểmXML/security/font/bounds/placement/budget vàcácđiềukiệnnhấtquán. Đã xem contact sheet19hình và bản gốc vùng biển/vòng nước, sửa các nhãn va đường. Bản dữ liệu mới tự chứa; không yêu cầu trình duyệt tải ảnh ngoài.

Ba phụ thuộc mới từ nhóm low: `fill-low-day-night`, `fill-low-climate-chart`, `fill-low-climate-altitude`. Nhóm low/high có thể dùng lại hình dân số, đô thị, cơ cấu, lao động và phương pháp đọc số liệu của nhóm mid; chỉ thêm placement với nguồn đúng bài, không nhân đôi entryfigure.

QA ảnh tĩnh không thay nghiệm thu trên trình duyệt/điện thoại hoặc duyệt giáo viên. Các hình vẫn `in_review`.
