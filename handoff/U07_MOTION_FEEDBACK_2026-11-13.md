# GEOEASY U07 — Chuyển động nhẹ và phản hồi thao tác

Ngày 13/11/2026, Asia/Bangkok. Nhánh `codex/u07-motion-feedback`, tiếp nối U06 ở Site v15, nguồn `57cf921fcb7d216ab725018f58c41059f37ef099` và commit hồ sơ `7717b92`. Đã hoàn thiện mã và kiểm tra; đang chuẩn bị phát hành lên cùng Site riêng của chủ sở hữu. Chưa ghi số phiên bản mới khi Sites chưa xác nhận.

## Thay đổi

- Rút ngắn chuyển trang, đổi chế độ và thông báo khoảng 200 ms; khối xuất hiện khoảng 300 ms, giới hạn trễ theo thứ tự 120 ms, giảm biên độ dịch chuyển. Rút ngắn minh họa xem trước và phản hồi chạm. Bàn phím giữ phản hồi tiêu điểm; ripple chỉ dành cho click/con trỏ chính, bỏ thao tác có phím bổ trợ, điều khiển bị khóa và vùng bản đồ.
- Khối nội dung ban đầu trong màn hình hiển thị ngay. Khối phía dưới xuất hiện một lần khi đi vào màn hình; nhận tiêu điểm thì hiện ngay. Khi thiếu IntersectionObserver hoặc chọn giảm chuyển động, nội dung vẫn hiển thị. Không thêm animation liên tục vào trang học.
- Menu chọn lớp và mục lục điện thoại có hiệu ứng mở ngắn; giữ `hidden`, `inert`, điều khiển Escape và quản lí tiêu điểm của U03/U04. Phần ghi chú SGK, mục tiêu và nguồn nhỏ dùng `::details-content`, `interpolate-size` và `allow-discrete` khi trình duyệt hỗ trợ. Nguồn dài chỉ mờ dần; mục lục nổi không nội suy chiều cao. Trình duyệt khác dùng đóng/mở HTML gốc; không đặt chiều cao cố định cắt văn bản.
- Giữ khóa boolean `geoeasy_reduce_motion`. Áp dụng lựa chọn đã lưu trước khi React dựng giao diện, đồng bộ thay đổi từ tab khác và tôn trọng giảm chuyển động của thiết bị. Nút đầu trang thông báo rõ khi thiết bị đang yêu cầu giảm chuyển động. Lệnh cuộn tới đề mục/câu hỏi đọc cả lựa chọn web và thiết bị.
- Chế độ giảm chuyển động bỏ dịch chuyển/thu phóng trang trí khi hover/nhấn, đồng thời giữ góc nền của các lớp bản đồ và quỹ đạo. Không đặt `transform: none` toàn bộ vì hình học la bàn, bản đồ và mô hình có ý nghĩa.
- Thông báo hiện 6 giây thời gian đọc thực tế; tạm dừng độc lập khi rê chuột, có tiêu điểm bàn phím hoặc tab bị ẩn. Khi thay thông báo, hủy bộ hẹn giờ cũ và giữ nút đóng/tiêu điểm. Đóng bằng nút trả tiêu điểm về điều khiển gọi thông báo nếu còn hiển thị; nội dung được React escape và đọc qua vùng trạng thái lịch sự.

## File và phạm vi

Sửa `InteractionFeedback.tsx`, `Reveal.tsx`, `Header.tsx`, `main.tsx`, `index.css`, `visualLearning.css`, hai điểm gọi cuộn trong `sectionNavigation.ts`/`ReviewPaper.tsx`. Thêm `FeedbackNotice.tsx`, `styles/motion.css`, tiện ích `motionPreference.ts`, `pausableTimer.ts` và hai tệp kiểm thử.

Không đổi nội dung, ngân hàng câu hỏi, baseline duyệt, loại dữ liệu, tuyến App, schema tiến độ/ôn tập, phụ thuộc, lockfile, tài nguyên hoặc cấu hình Site. Không sửa mã Earth Viewer, 3D và Atlat; camera/trục/zoom vẫn dành cho giai đoạn cuối. Kiểm kê giữ 196 mục, 340 câu, 56 cụm đúng–sai, 40 bài có minh họa, 177 provisional và 19 in_review.

## Kiểm tra thực tế

- `npm run typecheck`: đạt.
- `npm test`: 142 đạt, 0 lỗi, 0 bỏ qua. Tám kiểm thử mới bắt hồi quy thời gian đọc, nhiều lí do tạm dừng, sự kiện lặp, hủy/hẹn giờ cũ và tương thích ưu tiên giảm chuyển động.
- `npm run build`: đạt; cảnh báo chunk lớn vẫn có như trước.
- Render React/HTML tĩnh bằng provider thật, bỏ portal khi không có document: 8 trạng thái trang chủ/header (sáng/tối × 4 phối hợp lựa chọn web/thiết bị), 8 trạng thái bài (4 bài U06 × 2 chế độ) và 1 mẫu thông báo. Đạt nhãn/trạng thái giảm chuyển động, link 7 lớp, menu hidden/inert, khối mặc định hiện, ID đề mục/chế độ đọc và escape văn bản thông báo.
- Kiểm tra tài nguyên được tham chiếu từ HTML build không thiếu; so sánh các đường dẫn được bảo toàn với nguồn v15 không có thay đổi. Đã rà CSS về lớp cascade, nhánh giảm chuyển động và giới hạn selector tính năng mới.

Bằng chứng ở `handoff/evidence/geoeasy-u07-*.log`, `geoeasy-u07-static-render.json`, `geoeasy-u07-scope-integrity.json`. Harness tĩnh lưu trong `/workspace/work/geoeasy-u07-render.mjs`; không thay kiểm thử trình duyệt.

Chưa nghiệm thu trình duyệt: môi trường managed Linux không có `cua_repl.js` hoặc công cụ NodeREPL trình duyệt được Sites hỗ trợ. Theo skill Sites, không khởi động preview/cài trình duyệt hoặc tự thay đường thử khác. Các kiểm tra trên không thực thi computed CSS, observer, sự kiện con trỏ/bàn phím, focus và vòng đời React/timer trong trình duyệt. Cần xem trực tiếp khung khoảng 375 px và máy tính, sáng/tối, mở/đóng dài, đổi cài đặt OS/tab, tạm dừng thông báo, Escape và tiêu điểm sau đóng. Không có thay đổi học thuật cần nâng trạng thái duyệt trong U07.

## Tài liệu kỹ thuật đối chiếu

[MDN ::details-content](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::details-content) và [MDN interpolate-size](https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size), đọc ngày 13/11/2026; áp dụng dưới feature query để giữ hành vi native trên trình duyệt chưa hỗ trợ.

## Bước tiếp theo

U08: rà soát lớp 6 Bài 20, 21, 23, 24; giữ hai chế độ nhất quán, đối chiếu SGK/nguồn, minh họa và câu hỏi theo từng bài. Lịch vẫn 69 đợt; không thay phân bổ nhóm nội dung.
