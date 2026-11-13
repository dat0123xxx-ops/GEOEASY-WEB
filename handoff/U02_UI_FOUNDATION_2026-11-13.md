# GEOEASY U02 — Chuẩn hóa nền giao diện

Ngày: 13/11/2026, Asia/Saigon. Nhánh: `codex/u02-ui-foundation`, tiếp nối commit nội dung lớp 7 `c6da97bb033c00fe251429991a17a41c92fd3c53`. U02 đã phát hành thành Site phiên bản 11; commit nguồn phát hành là `1a1096f4fb94dfb9283df85a5413b24e60225199`. Thông tin cập nhật hồ sơ sau phát hành không thay đổi mã ứng dụng đã build.

## Kết quả phát hành

Sites trả trạng thái `succeeded`, deployment `appgdep_6af6b4e947888191ad585d988344a153`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_3652a722f96081919d82dcdf0b1a4fc9`. Đã đọc lại phiên bản đã lưu: số 11 và SHA nguồn khớp chính xác. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Quyền riêng cho chủ sở hữu được giữ nguyên; có thể cần Continue with ChatGPT.

Archive triển khai có SHA-256 `91749750c814bbe0d29aefbdf7a9f4ccbc470aed384b7b69619f07ab73d48776`, được đóng từ cùng mã ứng dụng đã kiểm tra. Bản phát hành có cả cụm Bài 1–4 lớp 7 từ commit trước. Không tạo Site mới, không tải bản vá lên GitHub. Kết quả phát hành không xác nhận đã nghiệm thu hình ảnh/thao tác hoặc duyệt học thuật.

## Phạm vi và kết quả

Đã chuẩn hóa màu, chữ, khoảng cách, bo góc, thẻ và nút dùng chung ở cả sáng/tối. Giữ logo, phong cách kính mờ nhẹ, cấu trúc điều hướng và các luồng hiện có. Bố cục trang chủ/trang bài học và animation mới tiếp tục thuộc U03/U04/U07.

- `src/styles/theme.css` là nơi khai báo màu và kích thước dùng chung. Phân biệt nền, mặt thẻ, chữ chính/phụ, liên kết xanh dương, hành động xanh lục, viền, tiêu điểm, trạng thái và màu chữ trên nút/nền lime. Các alias `--ge-ink`, `--ge-teal`, `--ge-tint` của mô-đun cũ vẫn hoạt động.
- `designTokens.ts` chuyển từ hai bảng màu tĩnh không được dùng sang tham chiếu các biến CSS. Không có mã ứng dụng đang nhập cấu trúc bảng màu cũ; chỉ còn một bảng màu có hiệu lực ở CSS.
- Giữ Be Vietnam Pro; thống nhất thang chữ 12/14/16/18 px ở mức rem, line-height thân bài 1,75. Tăng cỡ nút lớn và một số nhãn phụ dùng chung; chưa rà soát mọi chú thích nhỏ của các mô-đun chuyên biệt.
- Thẻ dùng bo góc 24 px; khối lớn 28 px; panel 16 px; nút dạng pill. Padding thẻ cấp/lớp 20 px ở màn hình hẹp, 28 px từ 640 px trở lên.
- Nút chính dùng màu hành động và màu chữ tương ứng theo theme; hover, disabled và focus tách rõ. Nút mũi tên và điều hướng breadcrumb có vùng chạm tối thiểu 44 px theo chiều được khai báo; chưa đo kích thước thực tế trong trình duyệt.
- Các thành phần GradeCard, LevelCard, EmptyState, GradeNoticeBanner, Breadcrumb, CircleArrowButton; khung Layout, Footer và phần màu trang cấp/lớp chuyển sang biến dùng chung. Giữ nguyên nội dung, URL, trạng thái bài và dữ liệu học.
- Bỏ các bảng biến CSS trùng trong index.css; giữ blur 8 px cùng nền dự phòng khi không hỗ trợ backdrop-filter. Các màu mang ý nghĩa bản đồ/biểu đồ và phần minh họa đặc thù được giữ theo mô-đun.

## Kiểm tra thực tế

| Kiểm tra | Kết quả |
| --- | --- |
| `npm run typecheck` | Đạt |
| `npm test` | 117 đạt; 0 lỗi, 0 bỏ qua |
| `npm run build` | Đạt; kết quả ở dist |
| `git diff --check` | Đạt |
| Kiểm tra tương phản bảng màu | 52/52 cặp đạt; các cặp chữ được kiểm tra tối thiểu 4,727:1; tiêu điểm/viền điều khiển được kiểm tra theo ngưỡng 3:1 |
| Render React tĩnh thành phần dùng chung | 14 mẫu render thành công, giữ liên kết lớp 6/12, nhãn breadcrumb và bốn nhãn nút chỉ có biểu tượng |
| CSS build | Có bảng theme mới và các utility dùng biến màu, shadow, padding được biên dịch đúng loại CSS |
| Nội dung/tiến độ/tài nguyên | Không đổi src/content, src/utils, Earth Viewer, ThemeProvider, Header, lockfile hoặc phụ thuộc trong đợt U02 |

Kiểm tra tương phản chỉ bao gồm các cặp màu được chỉ định và lớp kính ghép trên nền màu của theme. Không coi đây là nghiệm thu accessibility toàn website hoặc kiểm chứng nền trong suốt trên mọi hình ảnh. Render React tĩnh kiểm tra HTML cơ bản, không thử bố cục hoặc hành vi bấm trong trình duyệt. Không thêm unit test chỉ lặp lại các giá trị CSS.

Log và bằng chứng ở `handoff/evidence/u02-*`. Build giữ cảnh báo chunk lớn đã biết; không thay cách chia bundle trong đợt này.

## Kết nối nguồn và giới hạn nghiệm thu

Thông tin kết nối Sites mới đã chuyển sang Git endpoint có xác thực `http_extra_header`. Đã kiểm tra đọc nhánh main thành công; mốc phía server là commit ứng dụng v10 `ffc0bb0546a0b3d872c18e8bad323f7624788b83`. Dùng thông tin xác thực tạm thời qua stdin ẩn và bộ nhớ tiến trình; không ghi token vào repo, file, tham số shell hoặc log. Thư viện helper Sites chưa có trong hệ thống tệp này; dùng Git chuẩn có kiểm tra tổ tiên, Git sạch, HEAD và xác nhận remote HEAD trước/sau khi đẩy nguồn.

Môi trường không cung cấp `cua_repl.js`. Theo [Sites SKILL.md](skill://plugin_connector_1p_689987207de08191979cf68eca2941c6/sites/SKILL.md): “If `cua_repl.js` is unavailable, skip browser QA: do not start a preview server, install a browser, or improvise another browser-control path.” Vì vậy chưa nghiệm thu hình ảnh/thao tác thực tế ở desktop, 375 px, sáng/tối và bàn phím; đã hoàn tất các phép kiểm tra độc lập ở trên. Việc phát hành nếu thành công không thay cho nghiệm thu giao diện.

Không tải bản vá lên GitHub: yêu cầu cho phép chuyển giao trước đó vẫn chưa được người dùng xác nhận. Luồng cập nhật đúng Site hiện có thực hiện theo yêu cầu cập nhật website, giữ nguyên chủ sở hữu và quyền truy cập.

## Bước tiếp theo

Tiếp tục U03: bố cục trang chủ, header và điều hướng cấp/lớp. Khi có công cụ trình duyệt, nghiệm thu thẻ dài ở màn hình 375 px, tiêu điểm, các biến thể nút, giới hạn chữ và nền kính của cả hai theme; sửa theo vấn đề tái hiện được.
