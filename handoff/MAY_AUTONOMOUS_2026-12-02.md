# Mây đi dạo và hành vi tự chủ — 02/12/2026

Theo yêu cầu cho thú cưng di chuyển tự do ở dưới màn hình và thêm tương tác, đã phát hành **v82**, source `f044d4809981ea512d0b925de1f2effb7a9650f3`. Giữ cùng Site và quyền riêng cho chủ sở hữu. Công cụ trả về `pending` / `publishing`; không thăm dò trạng thái sau xuất bản.

## Trải nghiệm mới

Mây được chuyển từ ô hero trang chủ sang dải dưới viewport trong Layout, dùng trên các trang và giữ hành vi khi chuyển route. Bản cũ trong hero được gỡ, trả lại bố cục hai cột gốc. Giữ hình rồng giấy SVG, palette và nét mực Mono.

- Tự đi dạo, đổi hướng, tò mò với con trỏ, nghỉ khi năng lượng thấp rồi tiếp tục. Tất cả vị trí được giới hạn theo chiều rộng hiện tại; resize không đẩy thú ra ngoài.
- Bấm/chạm Mây để mở bảng tương tác. Nút **Lại đây**, **Chơi bóng**, **Nghỉ chút**, **Vuốt ve** và ô **Nói với Mây** dùng được bằng bàn phím. Thử các lệnh “lại đây”, “chơi bóng”, “nghỉ chút”, “chào Mây”. Hiểu biến thể có/không dấu và một số lệnh tiếng Anh; lệnh chưa hiểu nhận hướng dẫn, không dựng câu trả lời giả.
- Theo chuột ở dải gần đáy trong 14 giây, dừng lệch về một phía con trỏ. Chơi với bóng địa cầu khoảng 8,5 giây; nghỉ được yêu cầu trong 12 giây. Tự quyết định tiếp theo dựa vào năng lượng, vị trí, sự hiện diện của con trỏ và thời gian.
- Nhớ số lần chào/chơi và hành động gần nhất trong bộ nhớ của phiên đang gắn. Gợi ý ngắn theo trang lớp/Atlat/3D/ôn tập; không đọc đáp án hoặc vượt khóa bài. Đây là bộ hành vi tự chủ và nhận lệnh ngắn cục bộ, **không phải LLM hoặc AI hội thoại độc lập**.
- Bảng tương tác cố định riêng, có tên/nút đóng, trạng thái phản hồi polite, input có label và tối đa 160 ký tự. Escape đóng bảng, trả focus cho Mây. Không tự nói liên tục trong lúc học hoặc tự điều hướng. Đóng bảng không tắt animation hay xóa thú cưng.

## Vòng đời, hiệu năng và nhường thao tác

Mây có hit area 88×106px, stage trong suốt không giữ con trỏ hoặc chặn thao tác trên toàn dải. Chín điểm kiểm DOM dưới vị trí thú nhận biết control và đổi riêng actor sang pointer-events:none khi phát hiện; vẫn có kiểm lại khi đi dạo. Đây là cơ chế triển khai đã kiểm bằng fixture, chưa chứng nhận mọi tình huống chồng lấp thực tế. Trang có khoảng trống cuối để các nút cuối cuộn lên phía trên dải thú. Tôn trọng safe-area và chiều cao bảng theo viewport.

Tối đa một RAF đang chờ, cập nhật pose không dày hơn 32ms; không setState React theo mỗi vị trí. Khi đứng yên dùng timer 600ms; khi hover/focus actor không có RAF rỗi. Chuột/bút chỉ gom tọa độ mới nhất, không pointer capture/preventDefault; touch dùng nút. Không thêm thư viện, lưu tọa độ, transcript hay gọi mạng/API cho thú.

Tab ẩn, mất focus, dialog/modal hoặc fullscreen hủy lịch, tạm ẩn dải và pause CSS; trở lại không mô phỏng bù quãng thời gian vắng. Nhập vào editable bên ngoài bảng thú dừng đi bộ. Kiểm reduced motion của thiết bị giữ pose tĩnh, vẫn dùng được nút/lời chào; không thêm công tắc tắt trên web. Cleanup dọn listener, observer, timer, RAF; generation guard ngăn callback hủy tới trễ làm mất handle lịch mới. Lỗi tải/render linh thú được cô lập, không làm sập bài học.

## Kiểm chứng và giới hạn

**480 kiểm thử, TypeScript và build đạt**. Bảy test mới kiểm hàng nghìn bước trong viewport hẹp/resize/giá trị không hữu hạn; hành động và hết hạn, giới hạn bước khi đồng hồ nhảy; lệnh/ghi nhớ/ngữ cảnh; burst 200 sự kiện; blur/hidden/dialog/fullscreen/cleanup/callback trễ; nhường control/reduced motion/nhập liệu; React nút/form/Escape/focus. Sau chỉnh hit-test và nhịp bước, chạy lại **13 kiểm thử liên quan**, gồm guard cascade từ build production mới, và typecheck. Đồng hồ/DOM/React là fixture CPU, không phải browser hoặc thiết bị thật.

Build đúng commit sạch; gói **103 file**, toàn bộ hash cục bộ khớp. Module tự tải của thú thêm **5.635 byte gzip9**; ngân sách **tính cả module thú**: lớp6 130.937/135.000, Atlat177.114/200.000, địa cầu303.113/325.000. Đây là phân tích mã build, không phải đo mạng/FPS. Biên nhận ghi riêng SHA256 gzip cục bộ và content hash tar Sites; nguồn/metadata được đối chiếu, chưa đối chiếu hash từng file phía Sites.

**400 file ứng dụng/tài nguyên cũ khác**, bảy bank, 196 revision, khóa học/tiến độ/ôn tập/đồng hồ/3D/GLB/baseline giữ nguyên. Không có dependency mới. Chưa thử layout, chuột/chạm/bàn phím native, screenreader hoặc FPS trên trình duyệt/điện thoại thật vì không có công cụ browser control trong phiên.

Đây là tinh chỉnh thú cưng theo yêu cầu, không tự tăng tiến độ lộ trình. Giữ U69 đã nghiệm thu, mở rộng22/24=91,7%, 48 ca thiết bị và bằng chứng giáo viên/học sinh còn chờ;196 in_review/calibration unverified/V1 chưa chốt và mốc03/12. Các hồ sơ trước giữ nguyên. Xem `evidence/may-autonomous-2026-12-02/`.
