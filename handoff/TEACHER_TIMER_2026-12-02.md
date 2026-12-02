# Đồng hồ kiểm tra dành cho giáo viên — 02/12/2026

Theo yêu cầu người dùng, thay đúng khối “Đi xa hơn trang sách / Thế giới có nhiều góc nhìn” trên trang chủ bằng đồng hồ đếm ngược độc lập. Đã phát hành phiên bản 76, mã nguồn `a68157206a97cf88a945292564254292e100cb97`. Biên nhận và artifact ở `evidence/teacher-timer-2026-12-02/`.

## Cách sử dụng

1. Tại trang chủ, đến “Đồng hồ kiểm tra” (anchor `#dong-ho-kiem-tra`). Nhập số phút nguyên từ **5–180**, hoặc chọn nhanh 15/45/60/90 phút; mặc định 45 phút.
2. Chọn **Bắt đầu**, **Tạm dừng**, **Tiếp tục** hoặc **Đặt lại**. Muốn đổi thời lượng giữa lượt, đặt lại rồi nhập thời lượng mới. Khi kết thúc, hiện **00:00:00 / Hết giờ**, không đếm âm.
3. Chọn **Toàn màn hình** để chiếu lớp; **Thu nhỏ** hoặc Esc để thoát khi trình duyệt hỗ trợ. Nếu không hỗ trợ hoặc từ chối, có thông báo và đồng hồ tiếp tục dùng trong trang.

Đồng hồ giữ phong cách Mono, có chữ số lớn, nhãn rõ, sáng/tối theo token hiện hành, bố cục hẹp một cột. Nhãn trạng thái được thông báo riêng; trình đọc màn hình không đọc mỗi lần đổi giây. Chưa thêm âm thanh hoặc tự nộp bài.

## Thời gian và dữ liệu

Tính từ deadline tuyệt đối thay vì trừ theo số tick; chuyển tab hoặc browser hạn chế timer vẫn tính thời gian đã trôi. Tạm dừng giữ chính xác phần thời gian còn lại. Tải lại/rời rồi trở lại trang khôi phục theo khóa riêng `geoeasy_classroom_timer_v1`. Chỉ lưu khi đổi trạng thái, không ghi Storage mỗi tick. Nếu không lưu được có cảnh báo; vẫn sử dụng trong trang hiện tại. Đây là đồng hồ cục bộ trên trình duyệt, không đồng bộ điều khiển giữa nhiều thiết bị/tab.

Tách HomePage theo route bằng React.lazy và dùng Suspense/error boundary sẵn có để đồng hồ không tăng tải của các trang bài học. Bốn file ứng dụng cũ thay đổi: App, HomePage, CSS Mono, kiểm thử điều hướng; thêm widget/helper và hai file test. **383 file ứng dụng/tài nguyên cũ khác giữ nguyên**, gồm toàn bộ bài học, câu hỏi dẫn dắt/ôn tập, ngân hàng đề và đồng hồ làm đề cũ, GLB/hiệu chuẩn/baseline.

## Kiểm chứng

**462 kiểm thử đạt, 0 lỗi; TypeScript và build production đạt** từ source sạch nêu trên. Sáu kiểm thử mới dùng clock/Storage/fullscreen fixture cho validation, chạy/dừng/tiếp/reset, tick trễ, focus/visibility, hồi phục và hết giờ, lỗi Storage/fullscreen và cleanup. Sáu trạng thái SSR kiểm tên/ID/nội dung gồm min, max, chạy, dừng, hết giờ và dữ liệu hỏng.

Archive có **102 file**, đối chiếu đủ hash và manifest, SHA256 `c79228a4478dda0c83abb07aa531fc35466220c95e7e3b9dec2311dff8592529`. Phân tích static-import AST/gzip9 xác nhận ba ngân sách: lớp6 **125.671/135.000 byte**, Atlat **171.709/200.000**, địa cầu **297.853/325.000**; đây là dung lượng mã artifact, không là số đo tải thiết bị thật. Lần preflight đầu phát hiện lớp6 vượt ngân sách; tách route khắc phục rồi chạy lại tests/typecheck/build và kiểm archive cuối.

Chưa có phép thử browser/thiết bị thật cho bố cục hẹp/sáng–tối, thao tác chạm hoặc fullscreen native; các fixture và SSR không thay nghiệm thu này. Công cụ điều khiển browser không được cung cấp trong phiên nên không mở preview hoặc cài browser thay thế.

Đợt này là tinh chỉnh riêng theo yêu cầu, không gán số U mới. Không thay đổi nội dung nên giữ bộ duyệt inquiry v75/revision hiện hành. U69 đã nghiệm thu; mở rộng vẫn 22/24=91,7%, U109/U110 còn chờ bằng chứng, V1 chưa chốt, 196 bài in_review, calibration unverified và mốc 03/12 giữ nguyên.
