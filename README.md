# GEOEASY

## 01/01/2027 · v118 · Lớp của em

Mở **Lớp của em** để xem chín lớp trống năm học 2026–2027 gồm 6A1, 6A2, 7A1, 7A2, 8A1, 8A2, 9A1, 9A2 và 10B. Chọn tên lớp để xem mã vào lớp và mã QR. Muốn thử đăng ký, ghi lại mã, chọn **Thử đăng nhập học sinh** và tạo hồ sơ giả. Quay lại vai giáo viên để duyệt.

Trình duyệt mới và bộ mẫu v117 nguyên trạng tự chuyển sang danh sách này. Nếu đã có dữ liệu riêng, bạn có thể tiếp tục dùng hoặc chọn **Thay bằng 9 lớp trống** sau khi kiểm tra kỹ. Thao tác đó xóa lớp, hồ sơ, tệp, bài làm và sổ dạy tại trình duyệt này. Tiến độ tự học bên ngoài lớp giữ nguyên.

**Chỉ dùng dữ liệu giả.** Lớp mẫu, tệp đính kèm, mật khẩu thử và bài làm nằm trong dữ liệu trang web của trình duyệt hiện tại. Người cùng dùng hồ sơ trình duyệt có thể xem và đổi vai. Mã lớp chỉ có tác dụng với dữ liệu mẫu trong hồ sơ đó. Bản công khai chưa đồng bộ giữa thiết bị và chưa gửi thông báo đẩy.

Bản dựng tĩnh tải mô-đun lớp học khi cần, dùng SQLite trong trình duyệt và lưu riêng trong IndexedDB. Bản này dùng chung quy tắc giao và chấm bài với phiên bản có máy chủ. Cấu hình triển khai công khai chỉ phục vụ thư mục `dist`. Khi phát triển, dùng `pnpm install --frozen-lockfile` rồi `pnpm dev`.

## 19/12 — gỡ tính năng giọng nói

Theo yêu cầu người dùng, bài học không còn bảng Nghe bài, điều khiển giọng đọc hoặc bộ TTS tiếng Việt. Mã đọc, Worker/WASM, model và nguồn tương ứng đã được gỡ; quy trình CI/phát hành kiểm bản web không phụ thuộc tài nguyên giọng nói. Đọc `handoff/VOICE_REMOVAL_2026-12-19.md`. Các ghi chú giọng đọc bên dưới là lịch sử.

## 03/12 — đợt A1–A4 đã phát hành, chờ nghiệm thu Cloudflare/thiết bị

Theo yêu cầu triển khai toàn bộA: A1chuẩn bị một ý đọc kế/cached model/VI-only; A2CI+release manifest/hash/kiểmSPA/voiceMIME+runbook; A3token/controls/readability; A4mobilewrap/form16px/header/breadcrumb/safearea/mèo nhường ô nhập.514tests/typecheck đạt; cache cold/warm/blocked sinh cùngPCM. Đọc handoff/UPDATE_A_2026-12-03.md, DEPLOYMENT_RUNBOOK.md và phiếu A_DEVICE_REVIEW. CI thật đã đạt run46970291287; Cloudflare connection và browser/thiết bị thật còn cần xác nhận. Từ đây dùng đợtA/B/C và bảnA1/A2…, không tiếp tục mãU mới; B/C còn là đề xuất. Giữ nguồn GitHub duy nhất,196revision/bank/Storage/3D/Mono/audience và22/24/V1/nghiệmthu. Đã phát hành Sitesv88, source`7c4f3c69d0bcff1482fc8c0430edf106a1a3a46a`, biên nhận pending/publishing; không thăm dò triển khai.

Nguồn cập nhật GitHub duy nhất đã chốt ngày 03/12/2026: **[dat0123xxx-ops/GEOEASY-WEB](https://github.com/dat0123xxx-ops/GEOEASY-WEB), nhánh `main`**. Đọc [quy tắc nguồn chính thức và bước chuyển Cloudflare](SOURCE_OF_TRUTH.md). Bản sao `geoeasy-v01` giữ làm dự phòng trong thời gian chuyển kết nối; các cập nhật tiếp theo chỉ đưa vào kho gốc. Các mốc phát hành bên dưới là lịch sử; trạng thái hiện hành ở `handoff/CURRENT_STATE.md`.

U93–U95 đã phát hành **v67**, source `74689bb70d0a963cfb9fc3862767119d12c78106`: địa hình3D/2D và đồng mức cùng lưới, chọn A–B/lát cắt/hai tuyến, bảng cự li–cao độ–độ dốc và phiếu lập luận có hai dữ kiện/phản biện. Ba mẫu giả định, phóng đại cao có nhãn; không là bản đồ tìm đường thực. **411 tests/typecheck/build đạt**, thêm11test. Thư viện có7mô hình/28bài liên kết. Xem `U93_U95_TERRAIN_MODEL_2026-11-25.md`, `LATEST_RELEASE.json` và checklist T01–T07. Đọc [báo cáo U93–U95](handoff/U93_U95_TERRAIN_MODEL_2026-11-25.md) và [trạng thái](handoff/CURRENT_STATE.md). Lộ trình mở rộng **9/24 bước =37,5% theo số bước**, gồm U87 chuẩn bị và8đợt tính năng; lý thuyết pilot vẫn6/21. Tiếp U96 nước/nguy cơ thiên tai. Giữ toàn bộ196bài/bank/Storage/Mono/GLB/solar65 và baseline duyệt; browser/GPU/touch/giáo viên/V1 chưa nghiệm thu, mốc03/12 không đổi. Các mục dưới giữ lịch sử.

- [Trạng thái và bản phát hành](handoff/LATEST_RELEASE.json)
- [Bản sửa phản hồi địa cầu v62](handoff/U86_GLOBE_FEEDBACK_2026-11-25.md)
- [Kiểm hồi quy U86](handoff/U86_V1_REGRESSION_2026-11-24.md)
- [Vận hành và hoàn nguyên](handoff/V1_OPERATIONS_2026-11-24.md)
- [Hướng dẫn nghiệm thu trên web](handoff/V1_ACCEPTANCE_GUIDE_2026-11-24.md)

## Mốc lịch sử: giao diện Mono trước U56

Người dùng đã chọn và cho phép chuyển Mono Portfolio sang GEOEASY ngày17/11/2026. Quy tắc chính: giấy#e6e6e3/mực#1c1c1b, tilelưới700px gốc, hero chia đôi với địa cầu SVG và chữ GEOEASY, nhãn tiêu đề tối, poster2:3 bốn/hai cột, footer bốn cột. Nội dung học tập và controller React hiện có được giữ.

- [x] Nền/nhịp chữ/hero/poster và bảng–nguồn theo cùng palette trong `src/styles/theme.css`.
- [x] Phông cục bộ: Schibsted cho GEOEASY, Be Vietnam Pro cho tiếng Việt, Geist Mono cho meta;10WOFF2/baOFL.
- [x] Route lớp6–12, ôn tập, Atlat và3D có nội dung thực; lưu tiến độ và đáp án không đổi.
- [x] Typecheck,286test,build; SSR392trạng thái bài/396câu và32trạng thái trang chính đạt.
- [ ] Đối chiếu trực tiếp browser1440/1024/768/375px,focus/menu/theme/giảmchuyểnđộng/font/clip; hiện thiếu công cụ browser.

Chi tiết và chứng cứ mốc17/11: `handoff/MONO_INTERFACE_BEFORE_U56_2026-11-17.md`, `handoff/evidence/mono-ui`. Giữ main.tsx nhập index.css trước App. Trạng thái sau mốc này xem `handoff/LATEST_RELEASE.json`.

Website học Địa lí trực quan bằng tiếng Việt cho lớp 6–12, theo bộ Kết nối tri thức với cuộc sống.

Bộ bàn giao Codex ngày 13/11/2026 lấy ứng dụng từ Site phiên bản 10, commit `ffc0bb0546a0b3d872c18e8bad323f7624788b83`.

Bắt đầu với `START_HERE.md`. Codex đọc `AGENTS.md` và `CODEX_START_PROMPT.md` để tiếp nhận yêu cầu, trạng thái và bước tiếp theo.

Hiện có 196 mục bài học, 340 câu bốn lựa chọn, 56 cụm dữ kiện đúng–sai và 196 bài có minh họa tương tác. Nội dung có trạng thái duyệt theo phiên bản; hiện196bản biên soạn ở `in_review`, không tự xem là đã được giáo viên nghiệm thu.

```sh
npx --yes pnpm@11.25.0 install --frozen-lockfile
npm run typecheck
npm test
npm run build
npm run dev
```

Vite dev dùng cổng 3000, kết quả build ở `dist`. Cấu hình Sites ở `.openai/hosting.json`.

Logo và mô hình GLB nằm trong `public/assets/geoeasy`. Atlat G01 dùng Leaflet và tải tile Esri qua Internet. Tiến độ học, kết quả ôn và thiết lập giao diện được lưu trên trình duyệt.

Đọc `handoff/CURRENT_STATE.md`, `handoff/ROADMAP.md`, `handoff/TECHNICAL.md` và `handoff/VERIFICATION.md` để tiếp tục đúng mốc. Kiểm kê chi tiết ở `handoff/INVENTORY.json`.
