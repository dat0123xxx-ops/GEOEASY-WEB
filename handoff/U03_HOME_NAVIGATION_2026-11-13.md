# GEOEASY U03 — Trang chủ và điều hướng lớp học

Ngày: 13/11/2026, Asia/Bangkok. Nhánh: `codex/u03-home-navigation`, tiếp nối U02 ở Site v11 và commit hồ sơ `f9f10d9`. Phạm vi là bố cục trang chủ, header, chọn cấp/lớp và mở lại bài gần nhất. Bản dựng đã kiểm tra; kết quả phát hành sẽ được ghi sau khi Sites xác nhận.

## Thay đổi

- Đưa bộ chọn trực tiếp lớp 6–12 vào phần đầu trang chủ; nhóm THCS/THPT, có số mục thật từ danh mục và liên kết xem chương trình. Một điểm neo `#chon-lop` dùng chung cho các nút chọn lớp.
- Thẻ Học tiếp dẫn đến bài hợp lệ được mở gần nhất trên trình duyệt này. Đọc dữ liệu tiến độ hiện có; bỏ qua mã bài không còn tồn tại, dữ liệu hỏng và thời gian không hợp lệ. Khi chưa có dữ liệu, hướng dẫn chọn lớp. Thẻ không hứa khôi phục vị trí đọc hay hiển thị phần trăm chưa được tính.
- Header gộp điều hướng cấp/lớp vào nút Lớp học từ 1280 px. Màn hình hẹp có nhóm chọn lớp trong bảng điều hướng có cuộn. Các liên kết giữ URL hiện có; trang bài theo đường tắt cũng xác định được lớp đang học.
- Mã điều khiển đóng bảng khi chọn liên kết, đổi tuyến, bấm bên ngoài, Escape hoặc qua ngưỡng responsive; Escape trả tiêu điểm về nút mở. Dùng disclosure với liên kết thường, `aria-expanded`, `aria-controls`, và trạng thái lớp hiện tại. Các thao tác này còn cần thử trực tiếp bằng trình duyệt.
- Hai thẻ chương trình cấp học thu gọn để tránh lặp bộ chọn lớp. Phần minh họa khám phá chuyển xuống khu cách học. Giữ khu ôn tập, Atlat, 3D và ghi chú danh mục lớp 11–12 đang tinh chỉnh.
- CSS bố cục dùng biến giao diện U02, có kiểu xếp dọc cho màn hình hẹp; vùng chạm chọn lớp tối thiểu 58 px theo khai báo. Kích thước thực tế còn cần đo trong trình duyệt.

## File chính

`Header.tsx`, `HomePage.tsx`, `index.css`; thêm `ClassQuickLinks.tsx`, `ContinueLearning.tsx`, `homeLayout.css`, `studyNavigation.ts` và `studyNavigation.test.ts`.

Không sửa nội dung học thuật, mã bài, URL, schema hoặc khóa tiến độ, ThemeProvider, Earth Viewer, logo, tài nguyên, phụ thuộc hoặc cấu hình Site. Danh mục vẫn 196 mục; ngân hàng 340 câu và 56 cụm đúng–sai. Trạng thái duyệt nội dung giữ nguyên.

## Kiểm tra đã chạy

| Phép kiểm tra | Kết quả |
| --- | --- |
| `npm run typecheck` | Đạt |
| `npm test` | 121 đạt, 0 lỗi, 0 bỏ qua |
| `npm run build` | Đạt; giữ cảnh báo chunk lớn đã biết |
| `git diff --check` | Đạt |
| 4 kiểm thử hồi quy mới | Chọn bài gần nhất và tuyến chuẩn; dữ liệu hỏng/thời gian sai; xác định lớp và đường tắt; phân nhóm điều hướng không nhầm tiền tố |
| Render React/HTML tĩnh trang chủ | 3 trạng thái: chưa học, bài gần nhất hợp lệ, dữ liệu cũ/hỏng. Đủ 7 liên kết lớp, ID không trùng, chỉ một điểm neo chọn lớp, bộ chọn đứng trước minh họa |
| Render bộ chọn thu gọn | Đủ 7 lớp, chỉ một lớp đang chọn |
| Tính toàn vẹn bản dựng | 4 tham chiếu tài nguyên cục bộ của trang vào đều tồn tại; các đường dẫn nguồn cần giữ không đổi |

Bằng chứng ở `handoff/evidence/u03-*`. HTML tĩnh chỉ xác minh cấu trúc và liên kết; không xác nhận hình ảnh, cuộn, menu, bàn phím hoặc tương tác thực tế.

## Giới hạn nghiệm thu

Môi trường không cung cấp `cua_repl.js`. [Sites SKILL.md](skill://plugin_connector_1p_689987207de08191979cf68eca2941c6/sites/SKILL.md) quy định: “If `cua_repl.js` is unavailable, skip browser QA: do not start a preview server, install a browser, or improvise another browser-control path.” Vì vậy chưa nghiệm thu trực tiếp ở 375 px, máy tính, sáng/tối, bàn phím và giảm chuyển động. Khi có công cụ, thử các menu (đóng bằng liên kết, Escape, bấm ngoài, đổi kích thước), tiêu điểm, cuộn bảng menu và thẻ bài có tên dài.

Phát hành dùng đúng Site hiện có, giữ quyền riêng cho chủ sở hữu. Không tải mã hoặc tài liệu lên GitHub; việc chuyển giao đã bị automatic approval review từ chối ở lượt trước và chưa được người dùng cho phép.

## Bước tiếp theo

U04: bố cục trang bài học, mục lục, cột đọc và trình bày điện thoại. Animation mở rộng tiếp tục theo U07; phần camera/trục/zoom Earth Viewer giữ ở đợt tinh chỉnh cuối.
