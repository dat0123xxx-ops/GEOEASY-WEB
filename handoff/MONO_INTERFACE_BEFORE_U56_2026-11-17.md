# GEOEASY — giao diện Mono Portfolio trước U56

Người dùng yêu cầu sao chép, thay đổi và tối ưu giao diện theo Mono Portfolio trước khi làm U56, đồng thời xác nhận cho phép sử dụng mẫu. Đây là đợt giao diện bổ sung; không tăng tổng69đợt hoặc tự bắt đầu U56. Tiếp từ Site v43/source `c834d690569a231eb79de77575b083e464a651d5`, hồ sơ local `e8ad826f775adec4cf6fb3b34f83fe5978967fc8`; nhánh `codex/mono-interface-before-u56`.

## Thiết kế và cách chuyển mẫu

Đã đọc SKILL.md, template.html, style-guide, visual-contract, framework-adaptation và motion-system của bản Mono1.0.3 người dùng gửi. Nguồn gốc/giá trị đo trong `evidence/mono-ui/reference-contract.json` và `reference-audit.md`. Giữ React/Vite/Router hiện tại, không nhúng HTML mẫu hoặc chuyển sang hash router. Các controller đã dùng cho menu, chọn/kiểm câu hỏi, lưu tiến độ và mô hình được giữ; không thay chúng bằng ReUI. Đây là bản chuyển phong cách Mono sang website học Địa lí, không xuất một portfolio nhà thiết kế.

| Thành phần mẫu | Đã áp dụng vào GEOEASY |
| --- | --- |
| Paper #e6e6e3 / ink #1c1c1b | Palette sáng giấy–mực và bản tối đơn sắc trong theme.css; màu đánh giá đúng/sai và dữ liệu học tập vẫn có ý nghĩa riêng |
| Lưới nghiêng khoảng9,5°, ô115px, tile700px | Trích nguyên SVG tuần hoàn của mẫu; nền cuộn cùng trang. Bản tối giảm độ sáng, không thêm overlay grain cố định |
| Portrait300px + chữ lớn142px | Quả địa cầu SVG xám thay chân dung; GEOEASY một dòng, cỡ tối đa142px; bố cục chia đôi vẫn giữ ở điện thoại |
| Dark label chips | Nhãn tiêu đề đen, chữ sáng cho các phần chính và các mục bài học; chữ Việt có line-height phù hợp dấu |
| Poster2:3, góc vuông, bóng giấy, nâng6px | Bảy lớp6–12 và ôn tập thành tám poster; bốn cột desktop/hai cột nhỏ. Đồ hoạ Địa lí nguyên gốc, tiêu đề là HTML sống |
| Toolkit / service rows / dark CTA / footer | Bản đồ, biểu đồ khí hậu đúng bài6B18,3D,ôn tập; ba bước học, liên kết cấp học, dải ôn tập tối và footer bốn cột |

Trang chủ, cấp học, danh mục lớp, giao diện bài đọc/nguồn/bảng, ôn tập và vỏ thư viện3D được đồng bộ về giấy–mực, viền mảnh và góc nhỏ. Tiêu đề bài trong danh mục được hiện đầy đủ; nút xoá tìm kiếm có vùng bấm44px. Logo PNG gốc giữ nguyên; phần hiển thị thu gọn khoảng trống ảnh và thêm wordmark HTML. Footer bỏ nhãn tiến độ triển khai cũ khỏi luồng sản phẩm. Hai giao diện sáng/tối, lựa chọn giảm chuyển động, skip link, menu và trạng thái tuyến vẫn dùng cơ chế đã có.

## Phông, tài nguyên và hiệu năng

Schibsted của mẫu không có subset Vietnamese trong metadata/CSS đã đọc. Dùng Schibsted Grotesk Variable cho chữ ASCII “GEOEASY”, Be Vietnam Pro cho toàn bộ tiếng Việt, Geist Mono cho số/meta. Đã tải10WOFF2 tổng **193.904byte** từ Fontsource (bản resolve5.3.0) và giữ ba giấy phép OFL. CSS chỉ trỏ tới file cục bộ tồn tại, font-display swap; bỏ CSS/preconnect Google Fonts và preload phông display. Không cài package mới, không thay lockfile.

Đồ hoạ mới dùng SVG tĩnh và chữ HTML, không thêm ảnh chân dung/poster mẫu, dữ liệu khách hàng hoặc giá dịch vụ. Trang chủ không khởi động WebGL. Các GLB, dữ liệu bản đồ, biểu đồ và engine học tập giữ nguyên. Đã loại đường tải phông ngoài khỏi index, nhưng chưa đo LCP/CLS hoặc tốc độ mạng trong browser; không suy cải thiện thời gian tải từ riêng số byte build. Build giữ cảnh báo chunk lớn, việc đo/tối ưu tổng thể vẫn ở U68.

## Kiểm tra thực tế

Typecheck, **286 kiểm thử** (0lỗi/skip), build đạt. Ba kiểm thử mới bảo vệ tám đích poster, anchor chọn lớp, route biểu đồ đúng và ID/fragmentSVG duy nhất, cùng route/tên/số mục của thẻ cấp học. Guard build production về thứ tự CSS v38 vẫn đạt; main.tsx tiếp tục nhập index.css trước App.

SSR LessonEngine/InteractionFeedback/QuestionCards thật: **392 trạng thái bài** ở hai chế độ và **396 thẻ câu hỏi** hiện lời giải (340MCQ/56case). Render thêm **32 trạng thái trang chính** qua Layout/Header/Footer với hai lựa chọn theme: trang chủ, hai cấp học, bảy lớp, ôn tập, các nhóm thư viện3D và404. Kiểm đủ196link bài trong danh mục. Đây là markup/initial state, chưa chạy CSS/DOM/effect/click/focus.

Audit xác nhận toàn bộ196bài/340MCQ/56case/162đặc tả minhhoạ, nguồn, baseline, danh mục, route, storage và logic ôn tập không đổi; EarthViewer/camera/trục/zoom/GLB/Atlatdata và phụ thuộc không đổi. Tổng vẫn196/340/56/162,35provisional/161in_review. Đã kiểm26cặp token màu:22cặp chữ≥4,5:1 và4cặp viền điều khiển≥3:1. Phép tính là màu đặc theo token, không chứng nhận mọi lớp phủ hoặc ngữ cảnh render.

Mẫu Mono yêu cầu “Review in a real browser”. Phiên hiện tại không có `cua_repl.js`, công cụ browser/desktop/viewer được cung cấp. Theo [Sites SKILL.md](skill://plugin_connector_1p_689987207de08191979cf68eca2941c6/sites/SKILL.md), “If `cua_repl.js` is unavailable, skip browser QA”; không khởi động preview hoặc cài đường điều khiển khác. Vì vậy chưa đối chiếu pixel ở1440/1024/768/375px, clipping/shadow, font thực, focus/tab/menu, localStorage, tương tác Atlat/WebGL/3D hoặc theme computed. Cần kiểm trực tiếp khi có công cụ hoặc xem bản web thử. Không có ảnh chụp màn hình giả để thay chứng cứ.

## Phát hành

Đã phát hành **Site v44** trên [GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site), source `34f5e480865e7a78d9926225aff0ee60dfdf32c7`, deployment `appgdep_6afc3335edc88191890f118faff6fda8`. Native trả succeeded; đọc saved version đối chiếu source/version/deployment và archive59file. Push fast-forward và remote HEAD xác minh; gói chỉ manifest/dist,24199721byte,SHA-256 `e44b0b0ebe605a73af2c9568cc0aca8f15a9c33b904f715fea0eccdf52f12bad`. Native canonical tar hash `sha256:4bfa2212bd3451fca38755b004701f988cc8cb1ee443cceeb38cd5d0c3e95064`. Cả5entry references có file. Giữ owner-private;credential chỉ qua bộ nhớ/stdinẩn. Hồ sơ sau phát hành không thay ứng dụng đã triển khai.

U56 **chưa bắt đầu**. Đợt Mono là ưu tiên người dùng đặt trước U56; tiến độ kế hoạch giữ55/69=79,7%, giai đoạn7 xong9/9. Bước tiếp theo trong69đợt vẫn U56 — lớp12B1–5; không tự phát sinh U70.
