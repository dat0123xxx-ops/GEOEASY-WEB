# U73 — chọn lớp và tìm bài, 24/11/2026

Phần V1 của U73 hoàn thiện chữ chức năng và thao tác tìm bài theo Mono đã chốt. Bản sửa đã qua kiểm mã, đang chuẩn bị phát hành; thông tin phát hành cuối cùng nằm ở `LATEST_RELEASE.json`.

## Thay đổi

- `HomePage.tsx`: đưa chủ đề hiện có của bảy lớp ra dưới tranh, cùng tên lớp và số mục. Liên kết dùng chủ đề/số mục làm mô tả cho trình đọc màn hình.
- `monoInterface.css`: tiêu đề chú thích16px, thông tin phụ12px; chủ đề/mô tả lớp14px. Nút chọn lớp ở hero mobile tăng11→14px. Đây là giá trị theo root16px; chữ dùng rem. Giữ tám tranh, chữ trong poster, khung2:3, phông, nền giấy/lưới và token sáng/tối.
- `GradePage.tsx`: nhãn tìm bài luôn hiện; nối input với thông báo kết quả. Ba nút xóa đều khôi phục danh sách và gọi focus về input với preventScroll. Hàng kết quả cho phép xuống dòng; chuỗi dài không có khoảng trắng có quy tắc ngắt ở phần kết quả và trạng thái rỗng. Hai nút khôi phục có chiều cao tối thiểu44px theo token dự án.
- `gradeSearchInteraction.test.ts`: hai hồi quy cho nhãn/mô tả đầy đủ và ba đường xóa tìm kiếm. Không đổi thuật toán lọc, route hoặc nội dung bài.

## Phát hành

Đã phát hành Site v57 thành công: source `6ba74162fd7c23ddfe363f6df68ffaa84bc44c5e`, deployment `appgdep_6b05075b151c81918ca3829a86515cfb`. Giữ website và owner-private. Nguồn được push remote `sites`; archive66file/65file build được đóng gói từ commit sạch, rebuild cùng commit cho cùng hash. API phiên bản xác nhận source/deployment/66file. Không đọc lại được archive native qua Sediment, nên không nhận đã hash toàn bộ archive tải lại. Ảnh trang chủ native lấy sau phát hành trùng byte baseline; chỉ quan sát phần đầu trang sáng, không dùng để chứng minh poster đã render trênv57.

## Kiểm tra và giới hạn

362/362 kiểm thử, TypeScript và production build đạt; guard thứ tự CSS nằm trong bộ test. Hai hồi quy mới trước sửa đều lỗi, sau sửa đều đạt. Test React dùng node mock cho focus; chưa phải thử focus trong browser. Build còn cảnh báo cấu hình native/chunk đã có.

SSR kiểm tám thẻ trang chủ, bảy danh mục, hai cấp học; đủ chủ đề, ID không trùng và đích aria-describedby tồn tại. Bộ tích hợp kiểm392 trạng thái bài/196 phạm vi ôn,4.774 đích mục lục,26 liên kết3D,12 queryG01 và532 URL, không lỗi. SSR không đo layout, ảnh, thao tác thật hoặc WebGL.

Đã đối chiếu các file nguồn/tài nguyên được bảo vệ với commit trước sửa ở `evidence/u73-mono-2026-11-24/source-integrity.json`. Giữ196 mục/340 câu/56 cụm/196 minh họa, baseline học thuật0provisional/196in_review, GLB, Storage, loader U71 và vòng đời U72. Hiệu chuẩn vẫn unverified.

Môi trường không có điều khiển browser Cloud được hỗ trợ. Không cài browser hoặc chạy đường điều khiển thay thế. Ảnh native Sites1200×750 chỉ cho thấy phần đầu trang sáng; thẻ dưới fold không được ảnh đó xác nhận. Chưa nghiệm thu375px, dark, xuống dòng thực, focus/keyboard thực; ghi riêng khi có người thử hoặc công cụ được hỗ trợ. Không tự điền các case QA chưa chạy.

## Skill và bước tiếp theo

UI UX Pro Max tra cứu đúng typography/long-token/target-size; loại kết quả off-topic. Mono dùng để giữ nghệ thuật, không di chuyển sang ReUI vì chỉ dẫn dự án yêu cầu tái sử dụng stack/component. Ponytail Full giữ phạm vi nhỏ, sửa đủ ba đường reset và kiểm hồi quy. Sites quản lý nguồn và bản phát hành cùng project/quyền truy cập.

Tiếp U74: rà bài dài, mục lục, bảng và nguồn theo kế hoạch V1. U72 đo thiết bị thật vẫn có sáu kịch bản chưa chạy, giữ lịch28/11. U69 đã được chủ sở hữu nghiệm thu:69/69=100%; mốc đóng băng30/11 và bàn giao03/12 không đổi.
