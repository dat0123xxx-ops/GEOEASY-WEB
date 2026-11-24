# U77 — công cụ và chú giải địa cầu, 24/11/2026

## Phần sửa V1

`EarthViewer.tsx` sửa ba luồng giao diện có căn cứ từ nguồn và kiểm React:

- Hướng dẫn cũ bị hidden trên mobile và timer bắt đầu trước khi tải GLB xong. Thay bằng nút Hướng dẫn44px dùng được ở mọi breakpoint và ModalDialog hiện có. Hướng dẫn mở theo yêu cầu, có nhãn/aria-haspopup/aria-expanded và giữ nguyên đến khi đóng; bỏ timer5giây và nhãn mobile trùng vị trí. Native modal cung cấp Esc/focus loop; kiểm browser vẫn riêng.
- Fullscreen kiểm đúng container của viewer, xử lý API thiếu hoặc Promise bị từ chối bằng thông báo có role status. Không chủ động thoát một phần tử fullscreen khác. Không thay thuật toán camera, trục, zoom, picking hoặc resize runtime.
- Đóng tọa độ trả focus về canvas có tabIndex0. Phần chữ được phép co/xuống dòng, mô tả điểm mốc không bị truncate; nút đóng dùng vùng bấm44px có sẵn. Tăng độ rõ chú giải, nút44px và tên hiển thị kinh/vĩ tuyến đầy đủ.

Giữ Mono, EarthRuntime/EarthControls/CalibrationPanel/ModalDialog, GLB gốc22.669.004byte, dữ liệu điểm mốc, công thức trục/UV, offset mặc định và Storage. Không tự đổi calibrationunverified, không thêm baseline duyệt hoặc sửa nguồn/CCBY.

## Kiểm tra

Năm ca mới trên component React thực với EarthRuntime/DOM/fullscreen/timer/ref fixture: hướng dẫn mở bền vững và trả focus; API fullscreen thiếu/từ chối cả vào/ra; fullscreen khác không bị thoát; đóng tọa độ focus canvas; modal chú giải/thông tin giữ CC BY4.0 và trạng thái chờ nghiệm thu. Trước sửa1pass/4fail, sau5pass. Runtime được stub trong test giao diện; không xem đây là kiểm Three/WebGL. Các test runtime/calibration riêng vẫn chạy trong toàn bộ bộ kiểm.

377/377tests và typecheck đạt; label/aria-expanded chú giải được chỉnh cuối và kiểm lại5test đích. CSS production guard đạt. SSR392trạng thái bài/196phạmvi ôn/4.774đích/26liên kết3D/12queryG01/532URL không lỗi; trang chủ/cấp học kiểm đủ thẻ và ID. `evidence/u77-globe-2026-11-24/source-integrity.json` ghi những file bảo vệ không đổi, bao gồm engine/model/maths/calibration/Storage/học liệu và U71–U76.

UI UX Pro Max truy vấn focus/dialog và timing không có match chính xác cho hai lỗi này sau retry. Chỉ dùng Focus States/Focus Not Obscured làm hướng dẫn chung, không gọi đó là mẫu giải pháp hoặc kết luận WCAG. Căn cứ sửa là luồng nguồn và hồi quy; ModalDialog là component dự án đã có. Ponytail Full ưu tiên tái sử dụng và giảm timer/overlay; không thêm dependency. Sites giữ project/audience hiện tại.

## Giới hạn và bước tiếp theo

Môi trường chưa có cua_repl được hỗ trợ. Chưa native browser375px/light-dark, dialog/focus loop/Esc/fullscreen gesture, cảm ứng/picking, WebGL renderer hoặc hiệu chuẩn địa lý. Không dùng các fixture để điền33case QA hay nhận FPS/LCP/GPU memory; U72 vẫn chờ6phép đo thiết bị28/11.

Tiếp phần hồi quy/chuẩn bị nghiệm thu V1 của U86. U78–U85 để sau V1 như phạm vi đã chốt. U69 vẫn69/69=100% đã được chủ sở hữu nghiệm thu; V1 chưa bàn giao. Giữ đóng băng30/11, nghiệm thu01–02/12 và bàn giao03/12. Trạng thái học thuật0provisional/196in_review và calibrationunverified theo dõi độc lập.

## Phát hành

Site v61 đã phát hành thành công: source `093a3e33ea53af38b63cd073fb3c24bf7e4119e6`, deployment `appgdep_6b05886a54a081919bb117e32760b3f5`. Giữ website và owner-private. Gói66file/65hash build khớp bản dựng từ commit sạch;6tham chiếu index tồn tại. API version xác nhận source/deployment/filecount. Chưa tải lại archive native hoặc chạy kiểm browser/GPU. Mã và receipt được đồng bộ GitHub main sau khi ghi hồ sơ; source commit ứng dụng khác commit hồ sơ sau phát hành.
