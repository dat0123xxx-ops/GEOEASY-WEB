# GEOEASY

Mốc hiện hành **25/11/2026**: website v62, U86 đang nghiệm thu V1 sau bản sửa phản hồi lưu/fullscreen địa cầu. **381 kiểm thử**, typecheck và build đạt; 196 mục/340 câu/56 cụm/196 minh họa giữ nguyên. Q28 đang kiểm, ba luồng cơ bản được người dùng xác nhận trên v61; nghiệm thu browser/thiết bị và duyệt học thuật theo dõi riêng. V1 chưa bàn giao.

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
