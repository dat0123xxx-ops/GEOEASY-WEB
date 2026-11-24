# Kiểm tra bộ bàn giao GEOEASY

## Mốc kiểm hiện hành U86 — 24/11/2026

377/377tests, typecheck và CSS production guard đạt. Build tách biệt đúng sourcev61 khớp65/65hash build +hosting manifest của gói deploy;305file ứng dụng/asset/dependency inputs khớp. Native version/source/deployment/count61/093a3e3/66file đã đối chiếu, quyền owner-private giữ nguyên; không tải lại archive native. Ngân hàng0lỗi/197cảnh báo cũ; các ngân sáchJS đều đạt. Không thay runtime hoặc tạo webversion mới.33case browser/6case thiết bị chưa chạy, V1 chưa chốt. Chi tiết `U86_V1_REGRESSION_2026-11-24.md` và `evidence/u86-v1-2026-11-24/validation.json`. Các mốc dưới là lịch sử bàn giao/phát triển.

Báo cáo kiểm tra ngày 13/11/2026. Mã ứng dụng gốc là `ffc0bb0546a0b3d872c18e8bad323f7624788b83`, ứng với Site phiên bản 10.

## Môi trường

Linux, Node.js v24.22.1, npm 11.9.0 và pnpm 11.25.0. Máy Windows đích cần kiểm tra khi tiếp nhận. Phụ thuộc được giữ bằng `pnpm-lock.yaml`.

## Kết quả nguồn gốc

- Mã nguồn được lấy trực tiếp từ repository của Site đã xác nhận.
- Typecheck đạt, 114 kiểm thử đạt và build đạt trên bản nguồn chuẩn.
- Các log của bản nguồn nằm trong `evidence/*-canonical.log`.
- Quét mẫu khóa mạnh trong 288 đối tượng văn bản của lịch sử Git gốc không có kết quả khớp. Đây là phép quét mẫu giới hạn.

## Kiểm tra gói giải nén

Đã tạo ZIP ứng viên, giải nén vào thư mục mới và dùng đúng lệnh cài trong `START_HERE.md`. pnpm cài 195 gói từ lockfile, sử dụng lại bộ nhớ đệm phụ thuộc sẵn có của môi trường kiểm tra.

| Kiểm tra | Kết quả |
| --- | --- |
| `npx --yes pnpm@11.25.0 install --frozen-lockfile` | Đạt |
| `npm run typecheck` | Đạt |
| `npm test` | 114 đạt, 0 lỗi, 0 bỏ qua |
| `npm run build` | Đạt |
| Đối chiếu output build với bản nguồn chuẩn | 44 file giống từng byte |
| `npm run dev` | Khởi chạy được; HTML, entry script, logo và GLB trả HTTP 200 |
| `npm run preview` sau build | Khởi chạy được; HTML, entry script, logo và GLB trả HTTP 200 |
| GLB tải qua HTTP ở bản preview | SHA-256 khớp file nguồn, chữ ký đầu file GLB hợp lệ |
| Phục hồi Git từ bundle tự chứa | Clone được nhánh `main`, commit ứng dụng gốc là tổ tiên của mốc bàn giao |
| `node handoff/verify-package.mjs` | Các file của gói giải nén khớp SHA-256 đi kèm |

Các route HTTP được thử là `/`, `/on-tap`, `/atlat/g01` và `/trai-dat-3d`. Đây là kiểm tra HTML shell của ứng dụng một trang và khả năng phục vụ tài nguyên. Lần chuẩn bị bàn giao này không thử lại tương tác giao diện bằng trình duyệt.

Log đầy đủ nằm trong `evidence/*-extracted.log`. Báo cáo HTTP và đối chiếu build nằm trong `evidence/http-smoke-extracted.json`.

Sau lượt thử, gói cuối bổ sung báo cáo, log và chỉ dẫn phục hồi. Mã ứng dụng, lockfile và tài nguyên giữ nguyên bản đã thử. ZIP cuối được kiểm tra CRC, giải nén lại, đối chiếu danh sách SHA-256 và thử phục hồi lịch sử Git.

## Phạm vi gói

Gói có mã nguồn, cấu hình, lockfile, tài nguyên, lịch sử nhánh Git chính và hồ sơ bàn giao. `node_modules` được cài lại, `dist` được tạo bằng lệnh build. Bundle Git chứa đối tượng và refs của repository; cấu hình kết nối cục bộ được thiết lập ở môi trường tiếp nhận khi cần.

`CHECKSUMS.json` giúp phát hiện thiếu file hoặc khác phiên bản so với bộ giải nén. Danh sách này không phải chữ ký xác thực nhà phát hành. Những file được sửa khi tiếp tục phát triển sẽ có checksum khác.

## Giới hạn

Cảnh báo chunk trên 500 kB, `__dirname` trong cấu hình Vite và cấu hình môi trường `http-proxy` của npm được giữ trong log. Windows, thiết bị học sinh và kết nối ngoài như tile Esri cần thử ở môi trường đích. Kết quả máy không thay thế nghiệm thu học thuật. Lần bàn giao này không phát hành thay đổi lên website.


## U73 V1 — ngày24/11/2026, Site v57

362/362 tests, typecheck/build và CSS layer guard đạt. Hai hồi quy search trước2fail/sau2pass; focus dùng node mock. SSR kiểm tám thẻ, bảy danh mục, hai cấp học và tiếp tục392trạng thái bài/196phạmvi ôn/4.774đích/532URL.296file ứng dụng/tài nguyên/phụ thuộc bảo vệ khớp baseline. Archive chuẩn bị66file/65hash build khớp rebuild sạch; API xác nhận version/source/deployment/filecount. Chưa tải lại được archive native qua Sediment nên không nhận kiểm hash archive native. Chưa có browser375px/dark/focus thực; ảnh native sau phát hành chỉ đầu trang sáng, trùng baseline. U72thiết bị và hiệu chuẩn unverified giữ nguyên. Bằng chứng tại `evidence/u73-mono-2026-11-24/validation.json`.


## U74 V1 — ngày24/11/2026, Site v58

364/364tests, typecheck/build và CSS production guard đạt. Hai test mục lục trước1fail1pass/sau2pass, dùng React/ref/media/DOM fixture và loader CSS rỗng; không là keyboard/browser. SSR392trạng thái bài/196phạmvi ôn/4.774đích/532URL không lỗi.298file bảo vệ khớp baseline; gói66file/65hash build khớp nguồn sạch,6tham chiếu index tồn tại. Native version xác nhận source/deployment/filecount; không hash archive native tải lại. Chưa có375px/dark/focus/cuộn bảng thật. U72thiết bị và calibrationunverified giữ riêng. Bằng chứng `evidence/u74-reading-2026-11-24/validation.json`.


## U75 V1 — ngày24/11/2026, Site v59

368/368kiểm thử đạt; sau chỉnh kiểu prop và tăng assertion callback lặp, chạy lại4test đích và typecheck đạt. Bốn test trên mã cũ4fail/sau sửa4pass; dùng React và observer fixture, không phải browser. Build/CSS production guard đạt; SSR392trạng thái bài/196phạmvi ôn/4.774đích/532URL và tám thẻ/bảy danh mục/hai cấp học không lỗi.300file bảo vệ không đổi. Gói66file/65hash build khớp nguồn sạch,6tham chiếu index tồn tại; native version xác nhận source/deployment/filecount, không hash bản archive tải lại. Chưa có browser animation/375px/dark; U72thiết bị và hiệu chuẩn vẫn riêng. Bằng chứng `evidence/u75-motion-2026-11-24/validation.json`.


## U76 V1 — ngày24/11/2026, Site v60

372/372tests, typecheck/build và CSS production guard đạt. Bốn test React/DOM/ref/RAF fixture trước1pass3fail/sau4pass; không là browser/Leaflet/tile thật. SSR392trạng thái bài/196phạmvi ôn/4.774đích/12queryG01/532URL cùng tám thẻ/bảy danh mục/hai cấp học không lỗi.299file bảo vệ không đổi. Gói66file/65hash build khớp nguồn sạch và6tham chiếu index tồn tại; native version xác nhận source/deployment/filecount. Không hash bản archive native tải lại. Chưa375px/light-dark/virtual keyboard/cuộn/touch/fullscreen/tile/network failure. U72thiết bị và calibration vẫn riêng. Bằng chứng `evidence/u76-atlas-2026-11-24/validation.json`.


## U77 V1 — ngày24/11/2026, Site v61

377/377tests/typecheck/build/CSS guard đạt; sau chỉnh label/aria-expanded chú giải đã chạy lại5test đích. Năm test UI trước1pass4fail/sau5pass, dùng React EarthViewer/ModalDialog với EarthRuntime/DOM/ref/fullscreen/timer fixtures; không là browser/GPU.302file bảo vệ không đổi, GLB22.669.004B giữ nguyên. SSR392trạng thái bài/196phạmvi ôn/4.774đích/12queryG01/532URL cùng tám thẻ/bảy danh mục/hai cấp học không lỗi. Gói66file/65hash build khớp nguồn sạch và6tham chiếu index tồn tại; native version xác nhận source/deployment/filecount. Không hash archive native tải lại. Chưa browser375px/light-dark/native modal/fullscreen/touch/WebGL/calibration; U72thiết bị vẫn riêng. Bằng chứng `evidence/u77-globe-2026-11-24/validation.json`.
