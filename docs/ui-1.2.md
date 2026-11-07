# GEOEASY — Giao diện 1.2

Mốc cập nhật: 07/11/2026. Tiếp tục trên Site GEOEASY hiện tại, giữ quyền truy cập riêng tư.

## Thay đổi

- Trang chủ theo bố cục biên tập, giữ logo chính thức, nền kính mờ và hỗ trợ sáng/tối.
- Explorer có ba tab Địa cầu / Atlat / Bài học; hình minh họa, nội dung và liên kết đổi theo tab; hỗ trợ phím mũi tên, Home và End. Minh họa này không thay thế bản đồ hay mô hình thật.
- Hiệu ứng xuất hiện một lần khi cuộn, chuyển trang nhẹ, thẻ nâng khi rê chuột, vòng phản hồi khi bấm hoặc kích hoạt bằng bàn phím. Không thêm chuyển động lặp liên tục.
- Menu điện thoại mở/đóng có chuyển động, đóng bằng Escape và khi chọn mục. Trạng thái cấp học trong điều hướng bao gồm cả trang lớp/bài học.
- Thẻ khối lớp và thẻ bài học có vùng bấm rộng; nút 3D trong thẻ bài vẫn có liên kết riêng.
- Nút chọn chế độ học và đáp án có trạng thái truy cập được; đánh dấu hoàn thành, đổi giao diện, đổi thiết lập chuyển động có thông báo.
- Giảm chuyển động theo thiết bị hoặc nút trên thanh điều hướng; thiết lập được lưu cục bộ.

## Kiểm tra

- 37/37 kiểm thử có sẵn đạt.
- Kiểm tra trình duyệt: ba tab, phím mũi tên, giao diện sáng/tối, giảm chuyển động và lưu lựa chọn qua tải lại.
- Kiểm tra khung nhìn điện thoại 390px và máy tính bảng 768px: menu, chọn lớp, tìm kiếm không có kết quả, mở bài 1 lớp 6, đổi chế độ học, đánh dấu và bỏ đánh dấu hoàn thành.
- Atlat hiển thị được bản đồ; bảng lớp dữ liệu mở được.
- TypeScript và bản dựng được kiểm tra thêm trong quy trình đóng gói.

## Phạm vi giữ nguyên

Giữ dữ liệu chương trình, kiến thức, trạng thái duyệt, thuật toán Atlat, mô hình GLB, hệ tọa độ và camera Trái Đất. Hiển thị WebGL 3D chưa được xác minh lại trong lượt này; lỗi camera tiếp tục ở bước tinh chỉnh cuối.

## Khôi phục

Bản trước là Sites version 1, mã nguồn tại commit `e6307643c99a5be98695e6429c6d639cff68f354`. Có thể khôi phục bản đó bằng quy trình phiên bản Sites khi cần.

Ảnh kiểm tra giao diện: [geoeasy-ui-1.2.jpg](previews/geoeasy-ui-1.2.jpg).
