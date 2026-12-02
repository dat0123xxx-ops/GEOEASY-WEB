# Chuyển động giao diện Mono — 02/12/2026

Theo yêu cầu “tạo thêm animation cho web trở nên sinh động hơn”, đã phát hành **v79**, source `dd2db97f4a1656e23ed34e226428db71755f6e21`, giữ Site/quyền truy cập hiện hành. Dùng hướng dẫn motion của Mono Portfolio đã nạp, áp dụng vào giao diện đang có.

## Hiệu ứng

- Trang chủ: địa cầu trang trí xuất hiện như mực in từ trái sang phải trong850ms; thông tin và cụm nút vào nhẹ320ms, trễ tối đa180ms. Khối reveal hiện có tăng nhịp vào480ms nhưng giữ fallback/khả năng focus.
- Thẻ lớp: tranh poster phóng nhẹ1,025lần khi hover/focus, nằm trong khung; tên có đường gạch chân. Giữ poster2:3/geometry/text và nâng thẻ hiện có; thêm trạng thái nâng tương ứng khi dùng bàn phím.
- Thẻ bài học nâng3px khi hover/focus-within; ô công cụ nhấc2px/nghiêng5độ; liên kết điều hướng có đường mực chạy khi hover/focus. Hover chuyển động giới hạn vào thiết bị chuột mịn; chạm vẫn có phản hồi nhấn/ripple đã có.
- Khi trả lời đúng, biểu tượng xác nhận vào nhẹ280ms. Khối gợi ý và trạng thái hết giờ của đồng hồ hiện mềm180ms. Không rung khi sai, không di chuyển các dòng kiến thức hay thêm vòng lặp cạnh bài học.

## Giảm chuyển động và phạm vi

Bốn keyframe mới hữu hạn chỉ tác động transform/opacity/clip-path, tối đa850ms. Tôn trọng cả `geoeasy_reduce_motion` và prefers-reduced-motion của thiết bị. Zoom poster về1, góc nghiêng công cụ về0; các biến nâng/nhấn có sẵn về trạng thái tĩnh; duration/delay được giảm theo cơ chế hiện hành từ trước khi React hiển thị. Không đổi hình học của SVG, bản đồ hoặc mô hình3D; hero là tranh trang trí aria-hidden.

Chỉ hai stylesheet `motion.css` và `monoInterface.css` thay đổi. **396file ứng dụng/tài nguyên cũ khác giữ nguyên**, gồm toàn bộ JSX/runtime,196bài/revision,bảybank/câu hỏi, các ý ngắn v78, Storage và tiến độ học, hai đồng hồ, mô hình/animation3D/GLB/hiệu chuẩn/baseline. Không thêm dependency, moduleJS, listener hoặc timer mới. Các bộ đối chiếu/phiếu nội dung cũ giữ nguyên.

## Kiểm chứng

**467 kiểm thử, typecheck và build production đạt**, gồm kiểm preference, fallback/reveal/focus và lifecycle sẵn có. Không thêm test mô phỏng lại các khai báo CSS. Audit bằng PostCSS đã có trong dependency kiểm bốn keyframe/năm khai báo track mới hữu hạn, chỉ dùng ba thuộc tính cho phép; cả hai phạm vi giảm chuyển động có token đúng. Đọc lại **12CSSfile production**, đối chiếu hash và xác nhận keyframe cùng token/duration giảm chuyển động tồn tại.

Archive **102file**, toàn bộ hash khớp; SHA256 `10271b0a47f2f69d68d1c1141b7abe4233b958bca1da12ddfb4cac899734fef4`. Ba ngân sách mã artifact đạt: lớp6 125.678/135.000byte gzip9, Atlat171.716/200.000, địa cầu297.860/325.000. Đây là kiểm mã/CSS tĩnh và CPU, không là số đo tốc độ hiển thị, FPS hoặc thử hover/chạm trên browser thật. Không chạy lại ma trận784SSR của nội dung v78 khi chỉ đổi CSS; các phép SSR trong suite467tests vẫn chạy.

Chưa kiểm chuyển động thực tế trên desktop/điện thoại, theme hay browser-reader. Phiên không có công cụ điều khiển browser, không mở preview hoặc cài browser thay thế. Tiếp phần kiểm giao diện thực tế theo U109 bằng bằng chứng đúng phiên bản.

Đợt tinh chỉnh riêng, không gán U mới hoặc tăng tiến độ: U69accepted, U109/U11022/24=91,7% và48ca thiết bị/bằng chứng giáo viên–học sinh còn chờ. Giữ196in_review/calibrationunverified/V1pending/mốc03/12. Biên nhận ở `evidence/mono-motion-2026-12-02/`.
