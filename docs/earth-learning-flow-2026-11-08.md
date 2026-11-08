# GEOEASY · Từ mô hình 3D trở lại bài học

Ngày cập nhật: 08/11/2026. Tiếp nối bản ba mô-đun tại commit a838f5710d61b5c0c2f8a415289e5cc2f1840ab5.

## Thay đổi dành cho học sinh

- Từ phòng 3D, nút quay lại mở đúng mô hình trong bài, thay vì về đầu trang. Thẻ “Tiếp tục bài học” nối tới đúng đề mục SGK và khối câu hỏi của bài đang học.
- Mở 3D trong bài được biểu diễn trong URL bằng `mo-hinh`; đường dẫn có thể tải lại và chờ phần bài học tải xong trước khi cuộn, đặt tiêu điểm. Đi đến nguồn bài học tự mở phần nguồn.
- Các lựa chọn quan sát được nhớ trong phiên học của tab, riêng theo bài và mô-đun: bóc lớp/mặt cắt, thành phần đang chọn, ẩn/hiện quyển, tương tác, kiểu tiếp xúc và mức tua. “Làm lại” trả về điểm quan sát mặc định của bài.
- “Xem rộng” dùng hộp thoại HTML nằm trên trang, không phụ thuộc Fullscreen API. Esc hoặc “Thu gọn” trả về khung cũ, phục hồi tiêu điểm và vị trí cuộn. Liên kết sang đề mục/câu hỏi đóng hộp thoại trước khi di chuyển.
- Giữ cùng cảnh, camera và mức thu phóng khi thay đổi kích thước vùng quan sát; không dựng lại mô hình khi mở rộng/thu gọn. Nút thu gọn được giữ ở đầu vùng cuộn.

## Phạm vi dữ liệu

- Giữ 19 bài, 21 liên kết với ba mô-đun cấu tạo, các quyển và mảng kiến tạo. Các liên kết đề mục được kiểm tra với nội dung thật của cả 19 bài.
- Không sửa nội dung học thuật, dữ liệu địa lí, 340 câu trắc nghiệm, 56 cụm đúng–sai hay trạng thái duyệt. Nội dung mô hình và câu tự luyện tiếp tục chờ giáo viên duyệt.
- Trạng thái quan sát không tự đánh dấu hoàn thành, không thay đáp án hay cộng điểm. Không ghi camera/tự xoay vào phiên học. SessionStorage bị chặn/hỏng/quá phiên bản thì mô hình vẫn mở với lựa chọn mặc định.
- Không sửa camera/hiệu chuẩn GLB cũ, mô phỏng cũ hoặc Atlat G01. Quyền truy cập Site được giữ riêng tư như bản trước.

## Kiểm chứng

**Tự động:** 84/84 kiểm thử; TypeScript không lỗi. Cổng đóng gói chạy lại kiểm thử, typecheck và build-site trên cùng nguồn để xuất bản.

Bảy kiểm thử mới bao phủ toàn bộ ánh xạ bài/mục, bối cảnh không hợp lệ, hash mã hóa/hỏng, khôi phục lựa chọn, tách phiên theo bài/mô-đun, đặt lại theo điểm quan sát của bài, dữ liệu lưu hỏng/bị chặn và giới hạn các giá trị.

**Trực tiếp trong trình duyệt:**

| Tình huống | Kết quả quan sát |
|---|---|
| Tải lạnh geo6-b10 với `mo-hinh=structure#section-earth-model` | Mở mô hình, tiêu điểm ở vùng mô hình, vị trí đầu vùng cách đầu cửa sổ 105 px |
| Phòng cấu tạo → bài, tải lại | Giữ lựa chọn “Chỉ nhân trong”; đổi sang “Ẩn lớp vỏ” rồi quay lại vẫn đúng lựa chọn |
| Đọc lại mục 1 hoặc luyện câu hỏi | Đến đúng đề mục/khối tự kiểm tra, không về đầu trang |
| Đi thẳng `#section-activities` không có `mo-hinh` | Đến câu hỏi, không tải cảnh 3D |
| Đi thẳng `#section-references` | Phần nguồn mở và nhận tiêu điểm |
| Các quyển ở geo6-b22 | Giữ trạng thái ẩn khí quyển khi quay về bài; geo6-b23 vẫn có lựa chọn và điểm quan sát riêng |
| Mảng ở geo10-b06 trên máy tính bảng | Giữ “Thử kiểu tiếp xúc”, “Trượt ngang”, mức tua 100% sau khi về mô hình trong bài |
| Mở rộng/thu gọn | Hộp thoại modal thực, khóa cuộn nền; Esc, nút thu gọn và liên kết luyện tập hoạt động; tiêu điểm bàn phím nằm trong hộp thoại |
| Xoay và phóng to rồi mở rộng/thu gọn | Sau khi ResizeObserver hoàn tất, cùng viewBox và hình học SVG chiếu như trước khi mở rộng |
| Tự kiểm tra mô hình và câu hỏi bài | Hiện đúng/sai và giải thích; tiến độ đọc vẫn do học sinh tự đánh dấu |
| Sáng/tối và giảm chuyển động | Màu tương phản phù hợp; tự xoay bị vô hiệu khi giảm chuyển động |
| Iframe 320, 375 và 753 px | Nội dung thực 305, 360, 738 px do thanh cuộn; không tràn ngang, nút xem rộng/thu gọn và liên kết câu hỏi dùng được |

Trình duyệt kiểm tra không cấp WebGL. Kiểm tra tương tác và hình ảnh dùng nhánh SVGRenderer 3D dự phòng; nhánh WebGL được kiểm tra biên dịch, chưa quan sát trên GPU tại đây. Trang iframe QA chỉ dùng tạm và được xóa trước đóng gói.

## Ảnh kiểm chứng

- [Nối mô hình với đề mục và câu hỏi](previews/geoeasy-learning-followup.jpg)
- [Vùng quan sát mở rộng, giao diện tối](previews/geoeasy-learning-expanded.jpg)
- [Điện thoại và máy tính bảng](previews/geoeasy-learning-mobile.jpg)
