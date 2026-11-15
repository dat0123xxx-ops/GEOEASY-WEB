# GEOEASY U21 — Mở đầu và Bài 1–3 lớp 6

Ngày 15/11/2026, Asia/Bangkok. Nhánh `codex/u21-grade6-opening-map-skills`; tiếp nối U20 Site v29, nguồn `9fd8f3bcaa5644dfadaf3f970737aba5179fb438`, hồ sơ `b17fbbc42ad941e8b2e0d1767a8e309c47a7eab8`.

## Phát hành

Đã phát hành U21 thành Site **v30**, nguồn `2ad861042ad49f10b6da8d4029aa9277093b764d`. Sites trả `succeeded`, deployment `appgdep_6af9cb5988dc8191af9ce4e295391f37`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_4c1b34e2ad4081918f8bf61e249bfe42`. Đọc lại saved version xác nhận số30, SHA nguồn và hash archive khớp hồ sơ. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ quyền riêng cho chủ sở hữu; trước đợt xác nhận owner/custom, một người dùng, không nhóm/editor/khách ngoài; backend private xác nhận triển khai.

Remote main trước push khớp U20 v29 và là tổ tiên của bản mới, sau push xác nhận HEAD bằng SHA nguồn; checkout sạch trước push và đóng gói. Archive 23720542 byte, 46 file, chỉ manifest/dist từ cùng bản dựng; raw SHA-256 `0b1c9acdb2869424081443966d46b7a2d7525e7dfbe25fa4e29b6a1f86c104b4`, hash Sites `sha256:5f1b2628136b1fb915645862ed9356f7b79ea17890f11d898ad519a9c3095359`. Helper Sites không có; dùng Git với credential mới cùng Site qua stdin ẩn/bộ nhớ, không lưu token vào mã/hồ sơ/argv. Commit hồ sơ sau phát hành chỉ sửa tài liệu, không thay SHA ứng dụng trên Site. Phát hành kỹ thuật chưa thay nghiệm thu trình duyệt và học thuật.

## Nội dung đã làm

Giữ toàn bộ mã bài, tiêu đề đề mục, headingLabel, số mục, thứ tự và liên kết: Mở đầu có 3 mục, Bài 1 có 2, Bài 2 có 3, Bài 3 có 2. Không thêm nhánh SGK. Cập nhật Học chi tiết và Ghi nhớ nhanh, mục tiêu, ghi nhớ và phần vận dụng riêng cho cả bốn bài.

- Mở đầu: chọn tư liệu theo câu hỏi, đọc nguồn/thời điểm/phạm vi/đơn vị, phân biệt quan sát với giả thuyết nguyên nhân và giới hạn khái quát. Nâng cấp hoạt động Mở đầu hiện có bằng bảng hai ghi chép giả định, một câu bốn lựa chọn và phiếu quan sát bốn trường. Phiếu dùng state tạm của trang qua UI U12 hiện có, không tạo schema lưu trữ hoặc nộp dữ liệu mới.
- Bài 1: kinh–vĩ tuyến trên mô hình cầu, hai đường chia Đông–Tây, độ là số đo góc; vĩ độ trước/kinh độ sau theo ví dụ SGK tr.103 và UI. Giải thích B/N/Đ/T tiếng Việt, N tiếng Anh khác nghĩa; các ranh giới0°/180°, hai mép kinh tuyến180° và kinh độ không duy nhất tại cực. Các điểm20°B/105°Đ và15°N/30°T là giả định, không phải số đo Cột cờ Hà Nội.
- Bài 2: bản đồ phẳng/quả Địa Cầu, mô tả đúng hai mẫu hình nón/hình trụ của SGK; giới hạn phép chiếu, không coi mọi dạng chiếu cùng hình dạng hay đồng thời bảo toàn mọi đại lượng. Đọc hướng từ xuất phát tới đích theo lưới/mũi tên, kể cả xoay trang; thiếu chỉ dẫn chưa mặc định phía trên là Bắc.
- Bài 3: cùng đơn vị trong1:n, mẫu số và tỉ lệ lớn–nhỏ, phân biệt cùng khổ in/cùng khu vực; thước tỉ lệ và ảnh đổi kích thước đồng đều. Trình bày bước trung gian cm→km và phép tính ngược, đo tuyến cong/gấp khúc đúng tuyến; đường thẳng khác đường đi và độ dài chưa đủ xác định thời gian. Trên web dùng số đo đã cho, không đo cm theo kích thước màn hình.

Rà soát `g6-mcq-001`–`007` và `g6-case-01`: chỉ sửa lời giải/nguồn, giữ đề, phương án, đáp án, dữ kiện và liên kết bài. Case01 vẫn gắn Bài4 để dùng lại; bài văn bản Bài4 thuộc U22 và chưa sửa. Tổng cả web vẫn340 câu,56 cụm,57 minh hoạ; chỉ hoạt động Mở đầu được nâng cấp, ba minh hoạ Bài1–3 đổi ngày và nhãn giới hạn.53 minh hoạ khác giữ nguyên. Không thay sáu nhiệm vụ toạ độ, bài tập hướng/tỉ lệ, hàm tính, điểm/thang đo hoặc giao diện thao tác.

## Nguồn và phạm vi đối chiếu

Đã xem trực tiếp9 ảnh SGK học sinh tr.98,99,100,102–107, từ bản đọc OLM mã G1HH6U001h26. Giữ mã bản sách từ hồ sơ trước; trang xuất bản200 không đọc lại trong đợt này. Đối chiếu NOAA Latitude/Longitude và USGS Topographic Mapping; bổ sung2 bản ghi nguồn từ các trang USGS giáo dục đọc bản đồ và FAQ phép chiếu. Liên kết/ghi chú/phạm vi trang/URL ảnh/hàm băm nằm trong `evidence/u21/source-review.json`.

Trang USGS fs03501 trả403, dùng trang giáo dục truy cập được, không tuyên bố đã đọc PDF. Quan hệ ảnh phóng/thu với tỉ lệ là suy luận trực tiếp từ tỉ số độ dài, không thêm bộ số liệu đo đạc. Không nhập biểu đồ dân số lịch sử trong SGK thành số liệu hiện tại; không phân phối lại ảnh/trang/bản đồ SGK, không sao chép nguyên đoạn hoặc tài nguyên của nguồn vào Site.

`verified_outline` chỉ xác nhận cấu trúc. Baseline tạm duyệt giữ nguyên; bốn phiên bản sửa tự chuyển sang `in_review`, tổng156 provisional/40 in_review. Bài học, hoạt động minh hoạ, câu hỏi và lời giải vẫn chờ giáo viên duyệt.

## Kiểm tra

`npm run typecheck`, `npm test` (206 đạt,0 lỗi/skip), `npm run build` đạt. Thêm4 kiểm thử hồi quy về liên kết/trạng thái duyệt, bằng chứng có giới hạn/phiếu, thứ tự toạ độ và hướng bản đồ xoay, đổi cm→km/chênh lệch1km và giới hạn kết luận thời gian. Kiểm thử baseline chọn một bản còn nguyên thay vì cố định bài đầu đã được sửa, giữ cơ chế bắt phiên bản thay đổi.

Dựng tĩnh bằng LessonEngine và InteractionFeedback thật:8 trạng thái bài (4 bài×2 chế độ), kiểm tra văn bản, nhãn giới hạn, hai mục lục/anchor hợp lệ, ID không trùng, trạng thái chờ duyệt, bài tập và4 trường phiếu có label/hint/giới hạn480 kí tự/thông báo xoá nháp.8 thẻ ôn tập hiện đáp án gồm7 MCQ+case01: đề/phương án/lời giải/nguồn/bảng đều hiện.4 tham chiếu tài nguyên entry build có file tương ứng. Xem log và JSON trong `evidence/u21/`.

Môi trường thiếu cua_repl.js và công cụ trình duyệt được hỗ trợ, không mở preview hoặc cài browser. SSR không chạy DOM/effect/sự kiện/CSS: chưa nghiệm thu375px/máy tính, click/chấm/đổi mẫu/reset, focus/bàn phím, sửa/giữ phiếu, localStorage, toạ độ chạm/chuột, Leaflet/3D hoặc animation thực. Cảnh báo chunk build lớn và config loader có trong log; không nâng phụ thuộc ngoài phạm vi.

Kiểm tra phạm vi xác nhận:27 bài lớp6 còn lại và toàn bộ lớp7–12 giữ nguyên; toàn bộ đề/phương án/đáp án/phạm vi thi,55 case khác và50 nguồn cũ giữ nguyên. UI U12, bố cục G01 U17, animation U20, route/schema, dữ liệu/lớp bản đồ, tài nguyên/phụ thuộc và Earth Viewer không đổi. Camera/trục/zoom Earth Viewer vẫn để giai đoạn cuối.

## Tiếp theo

U22 theo lịch69 đợt giữ nguyên: rà soát lớp6 Bài4,5,6,11 (`geo6-b04`, `geo6-b05`, `geo6-b06`, `geo6-b11`). Chưa bắt đầu U22 trong đợt này.
