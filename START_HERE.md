# Mở GEOEASY trong Codex

Đã phát hành **v64**, source `3e410bc0cae700b17a3e2f199ec61a5fac5d4dbd`: Trái Đất tự chạy quanh quỹ đạo khi mở mô hình, nút Dừng/Chạy ngay trên khung, điều khiển ngày–đêm riêng; giảm chuyển động không tự chạy. Thêm Phóng to/Thu nhỏ và góc Xem Trái Đất gần hơn, camera theo quỹ đạo giữ zoom. **396 tests/typecheck/build đạt**, sáu ca đích đạt với fixture CPU; chưa kiểm browser/GPU/chạm thật. Xem `SOLAR_AUTOORBIT_ZOOM_2026-11-25.md` và `LATEST_RELEASE.json`. Đọc [báo cáo chỉnh mô hình](handoff/SOLAR_AUTOORBIT_ZOOM_2026-11-25.md) và [trạng thái](handoff/CURRENT_STATE.md). Đây là chỉnh sửa theo yêu cầu, không mở U92 hoặc tăng số đợt: lộ trình mở rộng vẫn5/24=20,8% theo số bước. Giữ dữ liệu học/Storage/Mono/GLB/địa cầu cũ và các ca nghiệm thu đang chờ; V1 chưa chốt, mốc03/12 không đổi. Các mục bên dưới giữ lịch sử từng bản.

Bộ bàn giao ngày 13/11/2026 gồm mã nguồn của website đang chạy, tài nguyên gốc, hồ sơ tiếp tục dự án và một bản lịch sử Git tự chứa.

Mở thư mục `GEOEASY` có `package.json` và `AGENTS.md`. Đây là thư mục dự án cần chọn trong Codex.

## Cách bắt đầu được chuẩn bị

1. Giải nén gói bàn giao vào máy.
2. Mở ứng dụng có Codex, chọn Codex và tạo dự án cục bộ từ thư mục `GEOEASY`.
3. Chọn môi trường làm việc trên máy, thường hiển thị This computer hoặc Local.
4. Gửi câu dưới đây. Codex sẽ đọc lời nhắc đầy đủ trong dự án.

> Đọc AGENTS.md và CODEX_START_PROMPT.md trong thư mục GEOEASY này, kiểm tra mốc bàn giao rồi tiếp tục theo nội dung trong file.

Cách chọn môi trường và thư mục được đối chiếu tài liệu chính thức của OpenAI ngày 13/11/2026. [Môi trường Codex](https://learn.chatgpt.com/docs/environments/modes) · [Dự án và thư mục](https://learn.chatgpt.com/docs/projects)

## Chuẩn bị máy và chạy dự án

Dùng Node.js 24.x. Bộ bàn giao được kiểm tra với Node.js v24.22.1 trên Linux. Vite đang cài khai báo dải Node `^20.19.0 || >=22.12.0`. Git cần thiết nếu muốn phục hồi lịch sử Git kèm theo.

Mở terminal trong thư mục `GEOEASY`. Có thể nhờ Codex thực hiện các lệnh.

```sh
npx --yes pnpm@11.25.0 install --frozen-lockfile
npm run typecheck
npm test
npm run build
npm run dev
```

Sau lệnh cuối, mở địa chỉ Vite thông báo, mặc định là `http://localhost:3000`. Lệnh `npm run build` tạo thư mục `dist`.

GEOEASY hiện chạy tĩnh ở trình duyệt. Các tính năng đang triển khai dùng dữ liệu trong dự án. File `.env.example` là mẫu còn lại từ starter AI Studio; các luồng đã kiểm tra chạy với môi trường mặc định.

Các file mô hình GLB và logo có sẵn trong `public/assets/geoeasy`. Bản đồ nền Atlat tải tile Esri qua Internet.

## Các tài liệu cần đọc

| File | Mục đích |
| --- | --- |
| `AGENTS.md` | Chỉ dẫn làm việc của Codex |
| `CODEX_START_PROMPT.md` | Lời nhắc tiếp nhận và bước phát triển tiếp |
| `handoff/CURRENT_STATE.md` | Tính năng, số lượng, trạng thái và tồn đọng hiện tại |
| `handoff/ROADMAP.md` | Thứ tự cập nhật và tiêu chí nghiệm thu |
| `handoff/CONTENT_RULES.md` | Chuẩn SGK, nguồn, câu hỏi và duyệt phiên bản |
| `handoff/TECHNICAL.md` | Cấu trúc mã, lệnh chạy, lưu dữ liệu và triển khai |
| `handoff/VERIFICATION.md` | Kết quả kiểm tra bộ bàn giao |
| `handoff/INVENTORY.json` | Kiểm kê 196 mục bài học từ mã nguồn |
| `handoff/SOURCE_SNAPSHOT.json` | Mã commit, Site và phiên bản nguồn |

## Lịch sử và tính toàn vẹn

`handoff/GEOEASY_HISTORY.bundle` chứa lịch sử Git và hồ sơ đã chuẩn bị. Có thể mở terminal tại thư mục `GEOEASY` rồi phục hồi sang một thư mục mới.

```sh
git clone handoff/GEOEASY_HISTORY.bundle ../GEOEASY_GIT
```

Thư mục `GEOEASY_GIT` có lịch sử để tạo nhánh phát triển. Nếu dùng cách này, chọn `GEOEASY_GIT` làm dự án trong Codex. Tệp `handoff/CHECKSUMS.json` dùng cho gói giải nén ban đầu.

Kiểm tra gói giải nén bằng lệnh sau.

```sh
node handoff/verify-package.mjs
```

## Khi chọn Codex Cloud

Chọn một môi trường Cloud có nguồn của GEOEASY. Có thể dùng repository riêng của bạn với kết nối đã cấp cho Codex, hoặc môi trường hỗ trợ đưa bộ nguồn này vào. Tài liệu chính thức mô tả tạo và chọn môi trường Cloud. [Môi trường Codex](https://learn.chatgpt.com/docs/environments/modes)

Mã nguồn và các kết nối cần được cung cấp cho môi trường Cloud được chọn. Hướng dẫn trong gói ưu tiên mở thư mục trên máy để bắt đầu nhanh.

## Website hiện có

Website đang dùng Site phiên bản 10, với quyền truy cập dành riêng cho chủ sở hữu. Khi mở đường dẫn, chọn Continue with ChatGPT và dùng tài khoản của bạn. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/)

Tiến độ học, lịch sử ôn tập và thiết lập giao diện được lưu theo trình duyệt và địa chỉ website. Bản chạy tại localhost có vùng lưu riêng.
