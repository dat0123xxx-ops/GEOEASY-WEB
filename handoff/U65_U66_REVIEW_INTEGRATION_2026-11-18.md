# U65–U66 — lượt ôn tập và liên kết học liệu, 18/11/2026

Tiếp từ Site v48 trên nhánh `codex/u65-u66-assessment-integration`. Phạm vi U65 là luồng làm đề có giờ, khôi phục, tự nộp, kết quả/lịch sử; U66 là liên kết bài–Atlat–biểu đồ–mô hình. Giữ Mono, học liệu, đáp án và tiến độ đã lưu. U67 chưa bắt đầu.

## U65 — khôi phục và lưu kết quả

- Mở lại đề đã hết giờ tự đóng ở **deadline gốc**, giữ câu, thứ tự, đáp án đã chọn và số chưa trả lời. Nút tiếp tục kiểm thời hạn ngay, không đợi lượt interval tiếp theo. Luyện tập và đề không giới hạn thời gian vẫn không có deadline.
- Kiểm tra snapshot đầy đủ hơn: seed nguyên trong miền tạo đề, số câu khớp danh sách, bài liên kết hợp lệ/không lặp, thời lượng khớp deadline, thời điểm và trạng thái nộp hợp lệ. Dữ liệu hỏng trả về `null`, không làm đổi một đề thành đề khác. `false` vẫn là lựa chọn đã trả lời.
- Giữ các lượt mới trong state khi localStorage đọc/ghi lỗi; có thông báo lưu chưa thành công trên trang đề và lịch sử. Khi ghi lại được, hợp nhất dữ liệu đang giữ cùng kết quả đã có trong bộ nhớ (kể cả tab khác).
- Lịch sử sắp thời gian trước giới hạn 12 lượt, loại ID trùng và bản ghi có bộ đếm không thể xảy ra. Tóm tắt cũ thiếu bộ đếm chi tiết vẫn đọc được với nhãn dự phòng. Nộp lặp/đọc lại cùng lượt không tạo thêm bản ghi. Khi đồng hồ hệ thống lùi, giờ nộp không sớm hơn giờ bắt đầu.

Giữ `REVIEW_BANK_VERSION`, hai khóa `geoeasy_review_attempt_v1`/`geoeasy_review_history_v1`, ID câu và định dạng dữ liệu. Snapshot hợp lệ cũ giữ nguyên bộ đề; snapshot không hợp lệ bị bỏ qua. Công thức chấm điểm, phạm vi, câu chữ/đáp án ngân hàng không đổi. Bộ điều khiển vẫn dùng deadline tuyệt đối và chặn trả lời sau hạn; chưa thử lịch chạy timer thực trong tab nền bằng browser.

## U66 — nối đúng ngữ cảnh học

Đã sửa hai chuyển hướng làm rơi ngữ cảnh:

1. `/kham-pha-3d?from=geo6-b01` nay giữ query/hash/state khi sang `/trai-dat-3d`, nên đường quay lại bài không mất.
2. URL bài có lớp sai nhưng mã bài hợp lệ nay giữ lựa chọn mô hình, tùy chọn đọc, hash và state khi chuyển về đúng lớp. Ví dụ `/lop/7/geo6-b10?mo-hinh=structure#section-earth-model` về đúng lớp 6 và vẫn mở mô hình.

Thẻ địa cầu thực sự hiển thị ở `geo6-b01` được bỏ nhãn “GLB Supabase chuẩn”, “chính thức” và thuật ngữ triển khai; thay bằng mục đích học tập, mô hình giản lược và trạng thái chờ hiệu chuẩn. Camera, trục, zoom, nguồn GLB và tham số hiệu chuẩn không đổi, giữ cho U67.

Kiểm toán sau sửa đạt:

| Phần | Phạm vi kiểm thực tế |
| --- | --- |
| Bài/biểu đồ | 196 bài,196 minh hoạ;392 markup ở hai chế độ;4.774 đích mục lục/nhánh;391 tham chiếu visual tới đúng mục |
| Ôn theo bài | 196 URL/phạm vi chọn đúng một bài và có MCQ |
| Mô hình | 26 cặp bài–mô-đun thuộc22bài,34tham chiếu mục;thư viện5mô hình liên kết23bài phân biệt (gồm địa cầu riêng) |
| Atlat | Bài7B1/B5/B9 đúng preset châu Âu/Á/Phi;12trạng thái query G01 giữ đúng bài gốc khi đổi vùng |
| URL | 532 URL nội bộ khớp route;không có đích sinh hỏng trong phạm vi quét |

Không coi fallback có chủ đích là lỗi: G01 giữ bài gốc khi đổi preset, mô-đun ngoài liên kết quay về mô-đun hợp lệ của bài gốc. Xem `evidence/u65-u66/U66-findings.md` và `U66-links.json`; báo cáo có hash nguồn để đối chiếu lần kiểm cuối.

## Kiểm tra và bảo toàn

**Typecheck,320 kiểm thử (thêm9),guard thứ tự CSS production và build đạt.** Kiểm thử vòng lưu/khôi phục ở28phạm vi×2chế độ×3seed=168trường hợp; thêm deadline quá hạn/không hạn, dữ liệu hỏng, lỗi lưu/khôi phục, lịch sử cũ/trùng/tab khác. SSR U65 đạt168trạng thái trang đề,4lịch sử và3thiết lập ban đầu (đang làm/đã hết hạn/bộ nhớ bị chặn). SSR U66 đạt các số nêu trên.

Bảy bank, nguồn, mục lục/chỉ mục, baseline,196đặc tả minh hoạ, liên kết mô-đun và GLB đều giữ nguyên. Tổng **196 mục /340 MCQ /56 case /196 minh hoạ**; **0provisional /196in_review**. CSS, phông, poster/logo, thư viện phụ thuộc và cơ chế lưu tiến độ không đổi. Thay đổi route chỉ giữ query/hash/state ở chuyển hướng, không đổi ID route.

Chưa nghiệm thu trực tiếp browser375px/máy tính, bàn phím/focus, computed CSS, browser history, timer tab nền, localStorage thật, tile hoặc WebGL vì thiếu bộ điều khiển browser được hỗ trợ. SSR G01 **stub riêng Leaflet**, bỏ CSS và không chạy effects; chỉ chứng minh markup/ngữ cảnh. Các phép kiểm tra không thay nghiệm thu học thuật hoặc hiệu chuẩn U67.

## Phát hành và bước tiếp

Đã phát hành **Site v49**, trạng thái `succeeded`, cùng [web thử](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/on-tap), giữ quyền riêng cho chủ sở hữu. Source `8a64f7e1f70a45da587625c71376211558bc95ef`, deployment `appgdep_6afd05b6d0288191b53a4acec097455e`; saved version/source/deployment và archive60file đã xác minh. Build archive SHA256 `3f657c78080dd38886105f21e4b68668de54475df9f44d9edbfb48fc6eb2d253`; Sites canonical archive content hash `sha256:7e824ad9ad7aad9a78a012e0a5378b706dd2c9dc3bd00ce0e6603bf930907381` (định dạng đóng gói khác nhau). Xem `evidence/u65-u66/publication.json`. Commit hậu phát hành chỉ ghi hồ sơ; nguồn đang chạy là SHA trên.

Đã phát hành U65–U66: **66/69đợt =95,7%**, giai đoạn9 hoàn tất3/3đợt. Đây là tỉ lệ đợt đã phát hành, không phải tỉ lệ nghiệm thu trình duyệt hoặc thời gian. Còn U67–U69; bước tiếp **U67 — tinh chỉnh camera, trục, zoom, ghim và hiệu chuẩn Earth Viewer**.
