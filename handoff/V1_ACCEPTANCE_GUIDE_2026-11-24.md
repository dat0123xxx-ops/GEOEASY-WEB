# Dùng bản web để nghiệm thu V1 — 24/11/2026

Mở https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site bằng tài khoản chủ sở hữu. Mốc đối chiếu hiện tại **v62/U86** (cập nhật 25/11); ghi phiên bản được thử trong bằng chứng. Có thể dùng Chrome/Cốc Cốc đang có, không cần Codex Desktop.

Ghi kết quả trong `QA_CHECKLIST_V1_2026-12-03.csv`: người thử, browser/phiên bản, ngày giờ UTC+7, viewport, theme, kết quả thực tế, trạng thái và bằng chứng/lỗi. Dùng ảnh hoặc mô tả bước tái hiện để phân biệt lỗi UI với lỗi mạng. Hiện Q28 Đang kiểm, 32 case Chưa chạy; ba luồng hộp thoại cơ bản được người dùng xác nhận trên v61, chưa có ca được chốt toàn bộ; các bước dưới bổ sung chi tiết cho checklist, không là kết quả đã đạt.

## Thứ tự thử đề xuất

| Nhóm | Case | Việc chính |
| --- | --- | --- |
| Trang chủ/menu | Q01–Q06 | Desktop1440×900 và375×812, sáng/tối; skip link/menu/focus; đọc hero và thẻ |
| Bài học/tiến độ | Q07–Q11 | Tìm bài, hai chế độ, mục lục/nhánh/bảng/nguồn, hoạt động và tải lại tiến độ |
| Ôn tập | Q12–Q19 | Phạm vi/chấm/false/đảo đáp án, đổi lớp, khôi phục, deadline/tab nền, lịch sử/lưu lỗi/cross-tab |
| Atlat | Q20–Q24 | B1/B5/B9 lớp7, tìm/chọn/layer/legend, quay về bài, fullscreen/resize/tile thật |
| Địa cầu/mô-đun | Q25–Q29 | Tải/đóng/mở/lỗi, ghim/lưới/tọa độ, phím/chạm, modal, mô-đun và backlink |
| Chuyển động/phục hồi/bản phát hành | Q30–Q33 | Thiết lập hệ thống/cá nhân, route recovery, số đo có thiết bị và deep link production |

Các ca Storage lỗi/cross-tab/deadline nên dùng profile thử tách biệt; không xóa hoặc gây lỗi dữ liệu học thật. Không cần thao tác console trên tài khoản đang học chỉ để điền checklist.

## Kiểm lại các sửa U73–U77

- **Q03/Q04/Q07:** đọc tên/chủ đề/số mục ở thẻ lớp; nhập một từ khóa dài trong danh mục, thử cả ba nút xóa. Danh sách phải phục hồi và focus về input; không bị mất nút trên màn hình hẹp.
- **Q08/Q09:** mở mục lục mobile, Tab từ trong panel sang nội dung; panel phải đóng. Esc trả về summary, chọn đề mục tới đúng vùng. Mở nguồn/nhánh trong bài dài, cuộn bảng trong vùng riêng và thử phím mũi tên khi bảng nhận focus.
- **Q23:** gõ “Sông Nin”, bấm/chạm một kết quả. Tên địa danh được giữ và danh sách đóng; focus trở về input. Thử Esc→mũi tên→Enter, xóa từ khóa, mở lớp/chú giải, thay một layer rồi đóng/mở. Giữ từ khóa/layer đã chọn; khi đóng, nút gọi phải ở vùng nhìn. Thử đổi panel nhanh.
- **Q20–Q22:** mở từ bài7B1/B5/B9 lần lượt tới châu Âu/châu Á/châu Phi; đổi preset rồi quay về đúng bài gốc. `/atlat` và `/atlat/g01` đều là route G01, không cần đổi URL cũ chỉ vì khác alias.
- **Q27/Q28:** mở Hướng dẫn trên375px. Hộp thoại phải đọc/Tab/ShiftTab/cuộn được và giữ nguyên đến khi đóng; Esc/Đóng trả focus về nút. Chọn điểm mốc hoặc vị trí rồi đóng tọa độ, focus về địa cầu. Kiểm chú giải/thông tin/hiệu chỉnh. Vào/ra fullscreen và xem phản hồi nếu browser từ chối; thông tin nguồn CC BY4.0 và trạng thái chờ nghiệm thu vẫn còn.
- **Q30:** khi bật giảm chuyển động ở hệ thống hoặc website, nội dung và thao tác vẫn dùng được. Tab tới thẻ đang vào màn hình; đổi route/panel/trạng thái nhanh, không để callback cũ làm ẩn nội dung hoặc giành focus.

## Đo thiết bị và hiệu chuẩn

Sáu dòng D01–D06 nằm trong `U72_DEVICE_MEASUREMENTS_2026-11-24.csv`: tải lạnh, mở lại trong cùng SPA, rời khi đang tải, tab nền, lỗi/thử lại và375px/thiết bị yếu. Ghi tên thiết bị/GPU/browser/viewport/mạng/cache, thời gian và số lần tải GLB; chỉ điền FPS/GPU nếu thực sự đo được. Tệp cache trên browser và cache dùng chung trong SPA là hai tình huống khác nhau.

Đối chiếu ghim/lưới/bề mặt ở Hà Nội, London, New York và Sydney trong renderer thật. Lưu hiệu chỉnh cá nhân không tự xác minh mô hình. Giữ `unverified` đến khi có bằng chứng nghiệm thu địa lý phù hợp; không dùng kết quả unit/SSR thay ảnh/thao tác thật.

## Ghi lỗi và chốt kết quả

Với mỗi lỗi, ghi case, URL, bước thực hiện, mong đợi, thực tế, thiết bị/theme/viewport và bằng chứng. Lỗi chặn luồng/mất dữ liệu/chấm sai ưu tiên trước chỉnh trang trí. Sau sửa, thử lại case bị lỗi và các luồng liên quan.

U69 đã được chủ sở hữu nghiệm thu; checklist này là hồi quy V1 sau các sửa tiếp theo, không yêu cầu chốt lại U69. 69/69=100% là chuỗi cũ, không là xác nhận V1 đã bàn giao. Giữ đóng băng30/11, nghiệm thu01–02/12 và bàn giao03/12 với kết quả thực tế/giới hạn còn lại.

Cập nhật 25/11 cho v62: thử “Lưu và đóng” bằng thông số giữ nguyên. Thành công dùng dấu tích; nếu trình duyệt tự từ chối lưu, thông báo phải nói chưa lưu và dùng biểu tượng cảnh báo. Không cần chủ động gây lỗi hoặc sửa Storage của dữ liệu học thật để thử. Fullscreen thiếu/từ chối cũng dùng cảnh báo; thông tin giảm chuyển động dùng biểu tượng thông tin. Các kiểm tự động mới không thay quan sát trực tiếp này.
