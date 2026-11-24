# U86 — phản hồi lưu hiệu chỉnh và toàn màn hình, 25/11/2026

Tiếp tục hồi quy V1 sau phản hồi nghiệm thu của người dùng. Phạm vi sửa nằm trong `EarthViewer.tsx`: thông báo khi lưu hiệu chỉnh bị từ chối hoặc API toàn màn hình thiếu/từ chối vẫn dùng dấu tích xanh như lưu thành công. Văn bản báo lỗi đã có; ký hiệu và màu phản hồi chưa thể hiện đúng kết quả.

Thông báo giờ phân biệt ba loại: lưu thành công dùng dấu tích và token success; lưu thất bại/toàn màn hình không đổi được dùng biểu tượng cảnh báo và token warning; thiết lập giảm chuyển động dùng biểu tượng thông tin. Nền, chữ và viền dùng token giao diện chung, chữ 14 px và biểu tượng không bị co khi thông báo xuống dòng. Giữ thời gian thông báo, cơ chế lưu, thông số hiệu chỉnh, engine, GLB, nội dung và phong cách Mono.

Áp dụng Ponytail Full cho bản sửa nhỏ trong luồng đã có. Bổ sung bốn kiểm thử tương tác; mở rộng kiểm toàn màn hình hiện có. Các ca lưu chạy `EarthViewer`, `CalibrationPanel`, `ModalDialog` và hàm Storage thật với Storage fixture: lưu thành công mở lại viewer giữ thông số; lưu bị từ chối giữ preset cũ, giữ thay đổi trong viewer đang mở và báo chưa lưu; callback cancel của bốn modal đóng/trả focus cho trigger còn kết nối; thông báo giảm chuyển động không nhận là thao tác xoay thành công.

Trước sửa: tám kiểm thử đích có **6 đạt/2 lỗi**, tái hiện dấu tích sai khi toàn màn hình và khi ghi Storage bị từ chối. Sau sửa: **9/9 đạt**, gồm một ca thông tin được thêm sau lần tái hiện. Toàn bộ **381/381 kiểm thử** và typecheck đạt. CSS production guard chạy trong bộ test. Log và kiểm kê ở `evidence/u86-globe-feedback-2026-11-25/`.

Kiểm kê nguồn: 303 file ứng dụng/tài nguyên/phụ thuộc/hosting còn lại khớp commit trước sửa `1bbd98273a7acffc4df3b579942957abba732e99`; chỉ một file UI và một file test đổi. Worksheet nghiệm thu không đổi: ba luồng cơ bản được người dùng xác nhận trước đó vẫn gắn bằng chứng v61, Q28 đang kiểm, 32 case khác chưa bắt đầu và sáu ca đo thiết bị U72 chờ. Nghiệm thu U69 giữ 69/69 = 100%; calibration `unverified`, 196 mục `in_review` giữ nguyên.

Kiểm thử dùng React test renderer với runtime/DOM/timer fixture, không chạy trình duyệt, focus loop native, phím Esc thật hoặc WebGL. Cancel callback và lời gọi focus đạt trong fixture; nghiệm thu bàn phím trên thiết bị vẫn chờ. Lưu thành công không xác minh độ chính xác tọa độ. Chưa có phản hồi mới cho các câu hỏi browser, Tab/Shift+Tab/Esc và Lưu và đóng; không hỏi lặp hoặc tự điền đạt.

Build, artifact, source và phiên bản phát hành được bổ sung sau khi hoàn thành. Helper Sites không có trong filesystem hoặc resource skill của môi trường này; dùng luồng Git có credential mới qua stdin ẩn, header chỉ trong môi trường subprocess, kiểm remote/ancestor/clean tree. Gói phát hành chỉ chứa manifest và output build từ commit sạch; không lưu credential vào file hoặc gửi sang GitHub.

Giữ lịch đo thiết bị 28/11, đóng băng 30/11, nghiệm thu 01–02/12 và bàn giao 03/12. Tiếp Q28 còn thiếu và các luồng nghiệm thu V1, sửa lỗi có bằng chứng; U78–U85 sau V1.
