# U69 — rà soát hệ thống và bản chờ nghiệm thu

**Chốt ngày24/11/2026:** chủ sở hữu xác nhận đã nghiệm thuU69 trênv53;chi tiết ở `ACCEPTANCE_U69_2026-11-24.json`. Chuỗi gốc69/69=100%. Các trạng thái chờ trong báo cáo18/11 dưới đây là lịch sử;không phát sinh yêu cầu nghiệmthu lạiU69. Không thay kết quả từng case chưa được cung cấp,baseline học thuật hoặc calibration.

## U69 tiếp tục và chốt phạm vi V1 — 23/11/2026, Site v52

U69 sửa hồi quy query: boundary giữ page instance khi route khỏe, chỉ reset trạng thái lỗi khi context đổi; tránh mất trạng thái ôn chỉ giữ trong RAM/làm lại map khi đổi bộ lọc. Kiểm React Node trước1fail/1pass,sau333tests/0fail;typecheck/build/SSR392bài/196phạmvi/4774đích/26luồng/12G01query/532URL đạt. Thêm react-test-renderer19.3.1 dev-only,không đổi dependency production/bank/GLB/Mono/Storage schema.

Đã kiểm lại16skill cục bộ:366/366tệp khớp nguồn đã lưu,16SKILL.md đúngchecksum,60script qua kiểm cú pháp,17JSON hợp lệ và8phép thử cục bộ đạt. Không kích hoạt toàn bộ workflow/provider/hook. Báo cáo từng skill ở `skills/HEALTHCHECK_2026-11-23.json`.

Site v52 `succeeded`,source `d519c01b2655148541d3d4cdda0aac700b11192d`,deployment `appgdep_6b046d82c3f081919921ef32031915c4`;version/source/deployment/archive59file đã đối chiếu,58hash bản dựng từ commit sạch khớp. [Web hiện tại](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site),giữ owner-private. Đã xem ảnh trang chủ1200×750doSites cung cấp;chỉ là bằng chứng phần đầu trang sáng,không thay kiểmmobile/dark/events/WebGL. Native snapshot ở `evidence/u69-recheck-2026-11-23/native-home-1200x750.png`.

Người dùng đã chốt **V1 ổn định với196mục hiện có,giao diện hoàn thiện và nghiệmthu kỹthuật/trải nghiệm trước03/12/2026**. Kếhoạch `DELIVERY_PLAN_2026-12-03.md`/`.json`,33case trong `QA_CHECKLIST_V1_2026-12-03.csv`;đóngbăng phạmvi30/11,nghiệmthu01–02/12,bàn giao03/12. U78–U84vàU85đểsauV1;U70–U77chỉ làmphần phục vụV1.

**U69 vẫn chờ nghiệmthu trực tiếp;tiến độ đãchốt68/69=98,6%.** Giữunverified vàbaseline họcthuật,0provisional/196in_review. Người dùng dùng web hiện tại,không cần càiCodexDesktop. Theo kếhoạch,kiểm qua côngcụCloudđược hỗtrợ hoặcngười thử trênChrome/CốcCốc với kếtquả ghi tên/ngày/browser/viewport;không tự nhận đã thử thay người dùng.

Ngày 18/11/2026, Asia/Bangkok. Tiếp từ Site v50, source `c9f632d8ae40af4747c4d1808506265f1cfc01a3`, trên nhánh `codex/u69-system-acceptance`.

**U69 đang thực hiện, chưa xác nhận nghiệm thu toàn hệ thống.** Đã sửa các vấn đề xác nhận từ mã nguồn và hoàn tất các phép kiểm không cần trình duyệt. Bản duyệt đã phát hành **Site v51**, `succeeded`, trên [cùng Site riêng cho chủ sở hữu](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Source `cb1932609ca4b5916c17513e4c33b811dde8a6e2`, deployment `appgdep_6afd48db77248191892a7c2c584e4187`;version/source/deployment/archive59file đã đối chiếu. Bản dựng từ commit sạch khớp58hash đo. Gzip archive SHA256 `a56497df7e76b6b0c57cea62c769c5a4149915413dfd510474a31e40aa474ddd`; Sites canonical tar hash `sha256:58aef29ba65f57d0a70ce7a8ee0bfdc1b4278b340ae115d4360584a66f79c25e` (hai định dạng đóng gói khác nhau). Commit hậu phát hành chỉ ghi hồ sơ; nguồn đang chạy là SHA trên. Không đánh dấu 69/69 hoặc đổi hiệu chuẩn thành verified.

## Các lỗi và thay đổi

1. **Bỏ qua điều hướng:** liên kết “Đến nội dung chính” trước đây đứng sau Header trong DOM. Đã đưa lên trước Header để là điểm Tab đầu tiên; đích main vẫn có `tabIndex=-1`. Khi tiêu điểm rời header, đóng bảng lớp/menu di động để không che phần nội dung được Tab tới.
2. **Phục hồi trang:** các route lớp, bài học, ôn và Atlat chỉ có Suspense; lỗi tải/render route có thể vượt lên toàn ứng dụng. Thêm boundary quanh Outlet, giữ header/footer, thông báo lỗi, đưa tiêu điểm tới tiêu đề và cho tải lại hoặc về trang chủ. Đổi pathname/query tạo boundary mới. Nút tải lại dùng URL hiện tại, không xóa dữ liệu tiến độ/lượt ôn. Boundary chuyên cho 3D giữ nguyên. Chưa gây lỗi mạng thực trên browser để nghiệm thu sự kiện phục hồi.
3. **Bảng công cụ địa cầu:** chín nút 44 px cùng khoảng cách/divider từng xếp một cột trong vùng xem cao từ480px. Chuyển thành hai cột để giảm chiều dài, giữ mỗi nút44px; nút thu gọn44px, thêm trạng thái pressed/expanded và tên tiếng Việt cho nhãn chờ nghiệm thu. Chưa đo bounding box/overflow thực ở375px hoặc desktop.
4. **Hộp thông tin/hiệu chỉnh/chú giải:** lớp div nổi cũ không có cơ chế modal, Esc hoặc trả focus. Chuyển sang `dialog.showModal()` gốc của trình duyệt, có tên, nút đóng, xử lí cancel và khôi phục focus tới nút mở còn hợp lệ; nền được native modal giữ inert. Hộp thoại giới hạn theo chiều cao viewport và cuộn bên trong, giữ token Mono. Lưu hiệu chỉnh đóng hộp và thông báo trạng thái thật ở vùng status. Các điều khiển trong hộp có chiều cao tối thiểu44px, thanh range có tên/giá trị đọc được. Chưa thao tác dialog thật hoặc thử screen reader.
5. **Bàn phím địa cầu:** canvas có tên và điểm Tab. Phím mũi tên xoay theo hướng nhìn của camera; cộng/trừ thu phóng, Home đặt lại. Chặn thao tác mặc định chỉ với các phím được hỗ trợ khi focus đúng canvas; không chiếm phím có Ctrl/Alt/Meta. Tương tác bàn phím dừng tự quay. Kiểm thử toán độc lập kiểm hướng chiếu sau các góc orbit, cặp phím đảo nhau, độ chuẩn quaternion và bảo toàn dữ liệu đầu vào. Chưa phát sự kiện phím trong WebGL/browser.

Giữ toàn bộ mã bài/route, ngân hàng/đáp án, khóa và định dạng lưu tiến độ/ôn, baseline duyệt, mô hình GLB gốc, logo/tám poster/phông, palette và phong cách Mono. `src/index.css` chỉ thêm kiểu cho màn hình phục hồi và dialog; các file token/theme/Mono không đổi. Không đổi chuẩn tọa độ +90° của U67, vẫn `unverified`.

## Kiểm tra thực tế

| Phép kiểm | Kết quả | Giới hạn |
| --- | --- | --- |
| Typecheck | Đạt | Handoff là snapshot ngoài phạm vi ứng dụng |
| Bộ kiểm thử | **331/331 đạt**, thêm1 kiểm thử quay theo màn hình | Hàm/Storage stub, không phải chuỗi thao tác browser |
| Guard CSS production và build | Đạt | Cảnh báo chunk lớn vẫn còn |
| Bài học và liên kết SSR | 392 trạng thái bài,196 phạm vi ôn,4.774 đích mục lục,26 luồng mô hình,12 query G01,532 URL;0 lỗi | Leaflet stub, không chạy effect/tile/WebGL |
| Trạng thái giao diện SSR | 22 trang × sáng/tối × chuyển động đầy đủ/giảm = **88 trạng thái**, thêm1 snapshot hộp hiệu chỉnh;0 lỗi trong phép quét | Kiểm tên control/alt/tham chiếu ARIA/ID/thứ tự DOM; không tính accessibility tree, CSS hay viewport |
| Tương phản token | **26/26 cặp** đạt ngưỡng khai báo | Phép tính sRGB với các cặp token chính; không kiểm alpha/hover/poster/biểu đồ/computed CSS |
| Ngân hàng | 196 bài/340 MCQ/56 case/224 nhận định;0 lỗi cấu trúc | Giữ197 cảnh báo:196 bài ít MCQ,1 mục cần phạm vi tự chọn. Không chứng nhận phủ kiến thức/mastery hoặc học thuật |
| Bảo toàn nguồn | 233 file được bảo vệ khớp SHA256 với v50 | Danh sách cụ thể trong source-integrity.json |

JS gzip9 của các route được tối ưu U68 vẫn trong ngân sách: lớp6 **131.156byte** (≤135.000), Atlat **180.132byte** (≤200.000), địa cầu **304.995byte** (≤325.000). So v50 tăng lần lượt207/207/878byte để có phục hồi/điều khiển mới. Đây là bao đóng import tĩnh, không phải tốc độ tải; không gồm CSS/phông/tile/GLB/effect imports. GLB gốc22.669.004byte vẫn bất biến; trang bài/ôn vẫn tải bank toàn bộ. Chưa đo FPS/LCP/mạng/bộ nhớ GPU hoặc thiết bị yếu.

## Phần còn chờ trước khi chốt U69

Môi trường `ccarenv_b64_Y2NhcmVudl8xMTc4YWNmMGIwNzA4MTkxYjY3YTMzYTkyNDRlY2FiNw` đã sẵn sàng. Runtime khai báo hỗ trợ desktop nhưng trạng thái quan sát là `unknown`; danh sách công cụ không cung cấp `cua_repl.js` hay công cụ mở/điều khiển desktop/browser. Không suy readiness từ cờ enabled.

[Sites SKILL.md](skill://plugin_connector_1p_689987207de08191979cf68eca2941c6/sites/SKILL.md) quy định: “If `cua_repl.js` is unavailable, skip browser QA: do not start a preview server, install a browser, or improvise another browser-control path.” Vì vậy không khởi động preview, cài browser, điều khiển Chrome bằng đường khác hoặc nhận rằng đã có ảnh chụp/nghiệm thu trực tiếp. Đây là giới hạn công cụ, không phải lỗi website hoặc phê duyệt bị từ chối.

Các hàng sau phải chuyển sang có bằng chứng thực trước khi chốt U69:

| Luồng | Cách nghiệm thu | Trạng thái |
| --- | --- | --- |
| Trang chủ/cấp học/lớp | Desktop và375px; sáng/tối; header/poster/search/filter không tràn ngang | Chờ browser |
| Bàn phím toàn site | Tab đầu là skip; menu mở/đóng/Esc, focus không bị che, đổi route hợp lí | Chờ browser |
| Bài dài/bảng/minh họa | Hai chế độ đọc, mục lục/hash, giữ cột/bảng cuộn, chọn/kiểm tra/làm lại | Chờ browser |
| Ôn/làm đề/lịch sử | Chọn phạm vi, làm bài/nộp, mở lại quá hạn, tab nền, bộ nhớ bị chặn/cross-tab | Chờ browser |
| Atlat lớp7B1/B5/B9 | Tile tải thật, đúng châu lục, tìm/chọn/legend/layers/fullscreen và quay lại bài | Chờ browser |
| Địa cầu | GLB/texture, bốn ghim đối chiếu, click/kéo/multi-touch, fit/zoom, các phím và fullscreen/Esc | Chờ browser/WebGL;unverified |
| Dialog | Giữ vòng Tab, đóng bằng Esc, focus trở về nút mở, nội dung cuộn trên viewport nhỏ | Chờ browser |
| Chuyển động/hiệu năng | Giảm chuyển động hệ thống/cá nhân, tab ẩn, tải lại/cache, số đo thiết bị thật | Chờ browser/thiết bị |
| Phục hồi lỗi route | Chặn/thất bại lazy chunk, màn hình phục hồi còn shell, reload giữURL và dữ liệu | Chờ browser |

Phê duyệt học thuật vẫn riêng: **0 provisional/196 in_review**, baseline không đổi. Không dùng số kiểm thử hoặc bảng ở trên để tự duyệt nội dung.

## Bằng chứng và bàn giao

Xem `evidence/u69/validation.json`, `semantic-results.json`, `token-contrast.json`, `regression-links.json`, `regression-review-bank.json`, `performance-comparison.json`, `source-integrity.json` và các script audit. Bản SSR không mô phỏng375px bằng cách đổi biến môi trường: viewport vẫn ghi rõ chưa chạy.

Tiến độ các đợt đã chốt vẫn **68/69 =98,6%**; **U69 là bản chờ nghiệm thu**, chưa có U70. Sau bản sửa này, tiếp phần kiểm trực tiếp trong bảng trên khi môi trường có công cụ, sửa phát sinh rồi phát hành mốc tổng hợp. Không cần làm lại các kiểm tra bất biến đã đạt nếu nguồn không đổi; chỉ chạy lại phần bị tác động.
