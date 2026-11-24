# Tạm dừng, phát tiếp và tự quay đồng thời

25/11/2026, Asia/Bangkok. Theo yêu cầu mới, dùng một nút **Tạm dừng / Phát tiếp** cho cả chuyển động quanh Mặt Trời và tự quay. Nút nằm trong thanh điều khiển riêng ngay trên mô hình, có biểu tượng và trạng thái đọc được. Phát tiếp giữ góc quỹ đạo, giờ quan sát, vĩ độ và độ nghiêng hiện tại; không đặt lại hoặc cộng bù thời gian đã dừng. Nút Đặt lại vẫn là thao tác riêng.

Khi phát, quỹ đạo và giờ Mặt Trời cùng tiến, vì vậy hình học bề mặt/điểm A quay quanh trục khi Trái Đất di chuyển quanh Mặt Trời. Dùng 15° quỹ đạo/giây hiển thị và 4 giờ Mặt Trời/giây hiển thị để thấy hai chuyển động. Không giữ tỉ lệ ngày–năm thực tế; giao diện ghi rõ giới hạn này. Hình học chiếu sáng, hướng trục và nguồn khoa học không thay đổi. Hai chế độ đọc vẫn chọn bước đơn phù hợp: giờ hoặc quỹ đạo; thanh thông số cho phép quan sát cố định khi đã dừng.

Giữ không tự chạy khi bật giảm chuyển động, dừng khi ẩn tab, tạm ngừng ngoài viewport, dừng trước khi đổi thông số/chọn mẫu thử hoặc khi 3D lỗi. Trạng thái không phát khi giảm chuyển động có giải thích ngay cạnh nút. Mức zoom và camera theo Trái Đất của v64 giữ nguyên.

398 kiểm thử toàn dự án, 14 ca đích và typecheck đạt. Hai kiểm mới xác nhận dừng/phát tiếp giữ cả hai thông số qua thời gian chờ dài và qua vòng 360°/24 giờ. Kiểm cũ được cập nhật theo yêu cầu gộp hai chuyển động; vẫn kiểm giảm chuyển động, lifecycle, mẫu thử, fallback, giới hạn zoom và nhất quán hình học Three.js. Đây là kiểm CPU/React với renderer/OrbitControls fixture, chưa có browser/GPU/chạm thật. Chứng cứ ở `evidence/solar-pause-resume-spin-2026-11-25/validation.json`; build và metadata phát hành được bổ sung khi Sites xác nhận.

Thay `SolarLearningPage.tsx`, CSS thuộc phạm vi mô hình và test tương tác. Không đổi bài, bank, Storage, Mono tokens, khoa học hình học, camera, GLB hoặc địa cầu cũ. Không mở U92 hoặc tăng tiến độ lộ trình 5/24 bước. Nghiệm thu V1 và các ca browser/thiết bị vẫn theo dõi riêng; giữ mốc 03/12.
