# GEOEASY U17 — Giao diện Atlat G01

Ngày 15/11/2026, Asia/Saigon. Nhánh `codex/u17-atlas-interface`, tiếp nối U16 ở Site v25, nguồn `73e63626b72a323960008867d6abcf052568141d` và commit hồ sơ `d830fba`. Đã phát hành U17 thành Site phiên bản 26, nguồn `3b1329a2708f97fdae7a176fa5b2dd7a3541a644`, giữ quyền riêng cho chủ sở hữu.

## Kết quả phát hành

Sites trả `succeeded`, deployment `appgdep_6af9642ad57081919531a76a051a84f0`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_8c207f71d2f88191859354e4a45309e3`. Đã đọc lại saved version: số 26 và SHA nguồn `3b1329a2708f97fdae7a176fa5b2dd7a3541a644` khớp. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site) · [Xem Atlat](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/atlat/g01). Giữ quyền riêng cho chủ sở hữu.

Remote main trước đồng bộ khớp nguồn v25 và là tổ tiên bản mới; sau đồng bộ HEAD khớp SHA nguồn, checkout sạch. Archive từ cùng bản dựng chỉ chứa manifest/static, raw SHA-256 `2f8f328bfba917c9a73caa0378bef6a89ca565f4c7c44e3548245ab8c65f6cbc`, hash Sites `sha256:b42a1fe78015f7528242f209575eec04dec1464c9ad6d2542a323920c5c8f687`. Helper Sites không có trong môi trường; dùng Git với credential mới của cùng Site qua stdin ẩn/bộ nhớ, kiểm tra SHA trước/sau. Không lưu credential vào mã hoặc hồ sơ. Commit hồ sơ sau phát hành chỉ có tài liệu, không thay SHA ứng dụng. Phát hành kỹ thuật chưa thay nghiệm thu trình duyệt.

## Thay đổi giao diện

Tách vùng làm việc thành `G01MapWorkspace.tsx` và CSS riêng, giữ Leaflet và điều khiển dữ liệu tại `G01MapPage.tsx`. Tìm kiếm, chọn vùng và thanh điều khiển đặt trong luồng phía trên bản đồ. Bảng lớp/chú giải nằm dưới bản đồ trên màn hình hẹp, bên phải từ breakpoint 1024 px; thẻ địa danh nằm dưới vùng vẽ. Các phần này không dùng vị trí tuyệt đối để đè lên bản đồ. Danh sách gợi ý tìm kiếm vẫn là popover có giới hạn cuộn. Chỉ mở một bảng lớp hoặc chú giải tại một thời điểm.

Thanh công cụ có nhãn đọc được cho Lớp bản đồ/Chú giải ở mọi kích thước; nhóm riêng chế độ, bảng thông tin và góc nhìn. Nút dùng token tối thiểu 44 px, màu giao diện sáng/tối và focus chung. Chọn khu vực dùng select có label, đủ Toàn cầu/châu Âu/châu Á/châu Phi ở mọi breakpoint, thay hai nhóm nút chọn vùng lặp lại. Ba thẻ khám phá dưới bản đồ chuyển thành button thật, có trạng thái, bỏ mã preset kỹ thuật khỏi chữ hiển thị. Tên bài trong banner quay lại được phép xuống dòng.

Lớp dữ liệu dùng `aria-pressed`, hiện đầy đủ tên và mô tả, có đếm số lớp và thông báo khi tắt hết. Chú giải hiển thị các kí hiệu theo lớp bật; thang màu/nhãn cũ được xuống dòng thay cho cắt bớt. Đơn vị mét đặt ở thang cao độ/độ sâu, không gắn với tiêu đề nền đổ bóng. Nguồn/giấy phép dùng details/summary gốc của trình duyệt. Không thay bảng màu, quy ước hay các mô tả khoa học cũ thành kết quả đã được hiệu chuẩn mới.

Tìm kiếm có label/hướng dẫn 2 kí tự, tên Việt có/không dấu hoặc tiếng Anh; giữ nguyên chỉ mục và thuật toán xếp hạng. Tên/khu vực/loại và thông tin phụ của kết quả không bị ellipsis. Bổ sung mở lại bằng phím mũi tên sau Escape, Home/End, giữ vòng chọn lên/xuống và Enter; Tab tiếp tục luồng tiêu điểm tự nhiên, IME không bị xử lí như phím chọn. Chọn kết quả/clear vẫn đưa tiêu điểm về input; kết quả đang chọn được cuộn vào vùng nhìn. Combobox liên hệ listbox/option và vùng thông báo kết quả hoặc chưa tìm thấy.

Bảng dùng `aria-expanded`/`aria-controls`, ID từ useId, tiêu đề có liên hệ ARIA. Khi mở, cài đặt đưa focus tới bảng; Escape hoặc nút đóng trả focus về nút đã mở. Thẻ địa danh có nút bỏ chọn và trả focus về tìm kiếm. Đây là hành vi đã cài đặt, chưa xác nhận bằng browser/screen reader.

## Kích thước và toàn màn hình

Thay timer cố định bằng ResizeObserver, cộng fallback resize/fullscreenchange, gom cập nhật qua requestAnimationFrame và dọn observer/listener/frame khi tháo bản đồ. Gọi `invalidateSize({animate:false,pan:true})` để Leaflet điều chỉnh vùng vẽ; không gọi lại preset hoặc tạo lại map. Đã đọc trực tiếp implementation `node_modules/leaflet/src/map/Map.js` của Leaflet 1.9.4 để chọn cơ chế điều chỉnh kích thước. Nút zoom truyền lựa chọn giảm chuyển động hiện có.

Toàn màn hình áp dụng vùng làm việc bản đồ, không đưa cả danh sách thẻ/bài học vào đó. Trạng thái nghe sự kiện fullscreenchange, bao gồm người dùng thoát bằng thao tác trình duyệt; khi API không hỗ trợ hoặc lỗi có thông báo dùng được nút phóng to. Vùng fullscreen có cuộn khi cần. Các hành vi với bản đồ/tile/fullscreen thực vẫn cần thử trình duyệt.

## Những phần giữ nguyên

Nội dung 196 mục, ngân hàng 340 câu và 56 cụm, 53 minh hoạ, baseline duyệt và trạng thái 164 provisional/32 in_review không đổi. Giữ schema/key localStorage G01, tiến độ học/ôn tập, route và query `preset`/`lessonId`/`from`, ba liên kết lớp 7 Bài 1/5/9 và đường quay lại. Toàn bộ dữ liệu GeoJSON, nguồn tile/ghi công, preset, chỉ mục địa danh, cấu hình lớp và thang màu được kiểm tra giống nguồn trước U17. Không thay logo/tài nguyên, phụ thuộc, UI U12, Earth Viewer hoặc các mô-đun 3D. Camera/trục/zoom Earth Viewer vẫn ở giai đoạn cuối.

## Kiểm tra thực tế

- `npm run typecheck`: đạt. `npm test`: **186 đạt**, 0 lỗi, 0 bỏ qua; thêm 4 kiểm thử về luồng phím với kết quả thật, mất kết quả/nhường phím sửa chữ, coalescing và cleanup resize, fallback khi thiếu ResizeObserver. Các kiểm thử observer dùng stub đơn vị, không phải trình duyệt hoặc Leaflet thật.
- `npm run build`: đạt; còn cảnh báo chunk lớn hơn 500 kB như trước. Bốn tham chiếu file đầu vào bản dựng tồn tại.
- Render React/HTML tĩnh **96 trạng thái workspace**: 2 chế độ × 3 trạng thái bảng × 16 tổ hợp lớp. Đối chiếu ID/ARIA, bảng hiển thị duy nhất, chế độ/lớp, 4 lựa chọn vùng, thẻ địa danh, nhãn nút fullscreen, đủ mô tả/thang màu/nguồn.
- Render tĩnh **6 bộ kết quả tìm kiếm** và **8 tuyến trang** gồm `from`, `lessonId` cũ, preset đổi vùng/Toàn cầu, preset không hợp lệ. Đối chiếu tên đủ, option/selection, button thật, label và liên kết quay lại. Leaflet được thay bằng module trơ và CSS được bỏ trong riêng harness SSR; không chạy bản đồ, hiệu ứng DOM, click hoặc localStorage. Không trình bày các bản render này là screenshot hay bằng chứng giao diện đã được thử ở 375 px.
- **28 cặp màu token** dùng trong bộ điều khiển mới đạt: 24 cặp chữ ≥4,5:1 (thấp nhất 4,73:1), 4 cặp viền/focus ≥3:1. Không bao gồm swatch học liệu, tile, header/thẻ cũ hoặc màu alpha tính bởi trình duyệt.
- Kiểm tra CSS theo mã: panel trong luồng, grid một cột và breakpoint hai cột, wrapping, token 44 px, selector giảm chuyển động; chưa đo layout thực. Kiểm tra Git giữ các đường dẫn dữ liệu/nội dung/tài nguyên đã liệt kê; `git diff --check` đạt.

Managed Linux không có `cua_repl.js` hoặc công cụ browser/open_in_codex được hỗ trợ. Theo Sites không mở preview, cài browser hoặc điều khiển bằng đường khác. Chưa nghiệm thu trực tiếp bố cục 375 px/máy tính, chạm/kéo/zoom, tải tile/ghi công, focus và cuộn bảng/gợi ý, IME, fullscreen/thoát, lưu/khôi phục trạng thái hoặc screen reader. Không có thay đổi duyệt học thuật trong đợt giao diện này; các nội dung đang chờ giáo viên duyệt từ trước vẫn giữ trạng thái.

## File và bước tiếp theo

Sửa `G01MapPage.tsx`, `G01MapToolbar.tsx`, `G01Search.tsx`, `G01LayerControl.tsx`, `G01Legend.tsx`; thêm `G01MapWorkspace.tsx`, `g01.workspace.css`, `g01.searchNavigation.ts`, `g01.observeMapSize.ts`, `g01.workspace.test.ts`. Log/bằng chứng ở `handoff/evidence/geoeasy-u17-*` và `handoff/evidence/u17-*`.

Đã ghi Site v26, SHA và URL thực vào hồ sơ phát hành và lịch 69 đợt, giữ nguyên tên và phân bổ của các đợt. Tiếp theo **U18: lớp 7 Bài 18–19, châu Đại Dương và châu Nam Cực**.
