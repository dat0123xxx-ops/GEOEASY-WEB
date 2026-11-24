# U73 — rà giao diện nguồn, 24/11/2026

Phạm vi chỉ đọc: HomePage, GradeCard, LevelPage, GradePage, monoInterface.css, theme/index và Reveal. Đã đọc AGENTS.md cùng UI UX Pro Max. Không sửa app/Git, không browser/install/credential/publish. Đây là kết luận từ mã nguồn; chưa quan sát layout375px, computed CSS, focus thật hoặc ảnh mới.

## Hai sửa chính có giá trị

### 1. Tăng chữ chức năng ở ngoài poster, giữ phần artwork

**Nguồn:** `src/styles/monoInterface.css` baseline dòng62–70,115–138; `HomePage.tsx` và `GradeCard.tsx`.

- Ở mobile<=759px, CTA chính `.ge-mono-hero-actions > .ge-button` bị override xuống11px; tiêu đề caption thẻ `h3` xuống12px; metadata caption10px. Mô tả GradeCard ngoài poster dùng13px. Đây là chữ dùng để chọn lớp/đọc thông tin, khác với chữ đồ họa nhỏ bên trong bìa.
- Caption Home chỉ có tên lớp và cấp/số mục học; chủ đề lớp nằm trong `.ge-mono-poster-type` bên trong bìa. Theo rule mobile, subtitle bìa dùng `max(9px,4.8cqw)`, nên ở thẻ hai cột hẹp thường nằm quanh9px.
- Sửa nhỏ: CTA14px, tên caption16px, metadata phụ12px, mô tả nội dung đủ lớn để đọc. Đưa `GRADE_POSTER_THEMES[grade].subtitle` ra một dòng caption Home đọc được; dùng lại dữ liệu đã có, không thêm kiến thức hoặc đổi mapping.
- Giữ `.ge-mono-poster-type`, container2:3, cqw của bìa, SVG/màu/shape, logo và toàn bộ tám chủ đề. Không tăng mọi label trang trí thành16px một cách cơ học.
- Cần thử lại desktop/375px và320px: CTA/tên thẻ, chủ đề dài của lớp10–12, caption thẻ Ôn tập, nhóm ba lớpTHPT, sáng/tối.

**Cơ sở skill khớp:** query `font size body text mobile --domain ux` trả **Readable Font Size**, **Font Size Scale**; tên/scope đúng responsive typography. Gợi ý16px cho body không đồng nghĩa mọi metadata phải16px.

### 2. Cho kết quả tìm kiếm co và xuống dòng, giữ action bấm được

**Nguồn:** `src/features/lessons/GradePage.tsx` baseline dòng237–251; `src/index.css` dòng24.

- Dòng trạng thái khi tìm có `display:flex;align-items:center;justify-content:space-between`, không `flex-wrap` hoặc bố cục stack; con chữ không `min-width:0`/`overflow-wrap:anywhere`. Từ khóa người dùng được in nguyên trong span.
- Tình huống cụ thể: nhập một token không có dấu cách dài, ví dụ160chữA. Min-content của flex child bị chi phối bởi token; không có rule ngắt token để co vào bề ngang hẹp. `body{overflow-x:hidden}` chỉ che phần vượt, không làm dòng này co. Đây là risk layout suy từ thuật toán CSS/source, chưa phải ảnh/browser reproduction.
- Action “Hiện tất cả bài học” chỉ có màu/underline/font weight; không dùng `.ge-button`, min-height hoặc padding. Không nên kết luận tự động vi phạmWCAG chỉ từ việc nó nhỏ hơn44px.
- Sửa nhỏ: row có thể stack/wrap, vùng chữ `min-inline-size:0` và `overflow-wrap:anywhere`, action có vùng chạm44px theo house token. Không áp `word-break:break-all` cho toàn bộ văn xuôi; chỉ xử lí vùng chứa query. Cho action wrap khi cần, không thêm `white-space:nowrap` gây ép ngang.
- Cần thử lại: query có dấu/không dấu hiện tại, token dài/URL, chuỗi nhiều dấu cách,0kết quả, nút clear và “Hiện tất cả”, keyboard/focus/375px.

**Cơ sở skill khớp:** query `long token wrapping --domain ux` trả **Long Token Wrapping / Web** ở đầu: `min-inline-size:0;overflow-wrap:anywhere`. Query `target size web minimum --domain ux` trả **WCAG Target Size / Web**: tối thiểu24CSSpx hoặc ngoại lệ phù hợp;44px là quyết định nhất quán với token dự án, không là kết luận chuẩn web phổ quát.

## Những phần nguồn đang làm đúng

- Vùng Link của poster là cả thẻ; không cần tạo thêm nút nhỏ trên artwork chỉ để có tap target.
- Global `:focus-visible` đã có outline3px/offset3px. Reveal có `onFocusCapture=showImmediately`, giảm chuyển động và giữ nội dung khi observer không có. Không báo thiếu focus hoặc nội dung bị ẩn vĩnh viễn.
- LevelPage có nhánh THCS/THPT và grid2cột ở breakpoint<=1023px; nút chuyển cấp đã min-height44px. Chưa có cơ sở nói grid này bị vỡ trong browser.
- Giá trị token sáng/tối, đường dẫn lớp, cấp, stats và tên sách dùng lại catalog hiện có. Không cần đổi palette, phông, ngân hàng, layout toàn trang hoặc thêm filter/dependency.
- Không gọi hook-order của GradePage là finding: return trước useMemo là pattern đáng chú ý, nhưng caller Layout key theo pathname khiến nhiều chuyển đường dẫn remount; chưa có ca thực tế chứng minh trong phạm vi này.

## Artifact và giới hạn

- `research-ux-typography.txt`: match typography đã kiểm đúng intent.
- `research-ux-overflow.txt`: match long-token đã thu hẹp query đúng intent.
- `research-ux-targets.txt`: phân biệt chuẩn web và native để tránh kết luận sai.
- `research-long-token-proof.json`: chỉ source reasoning; phép đo font advance tùy chọn không chạy được vì máy không có decoderBrotli choWOFF2. Không cài dependency và không dùng con số ước lượng làm kết quả browser.

Root sở hữu bản sửa và phát hành. Các chỉ số kích thước chữ trên là giá trị rule trong source; viewport/rendering, fonts tải thật, focus và kết quả wrap cần được ghi riêng khi có browser được hỗ trợ hoặc người thử. Không dùng báo cáo này để chốt nghiệm thu375px.
