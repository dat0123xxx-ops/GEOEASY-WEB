# Mây — linh thú rồng giấy thử nghiệm, 02/12/2026

Theo yêu cầu tạo linh thú tương tác với con trỏ trong website, đã phát hành **v81**, source `55fcb32e19b0e7298cea7f3178a1ace498c25236`, tại phần đầu **trang chủ /**. Trạng thái công cụ trả về là `pending` / `publishing`; không thăm dò trạng thái sau xuất bản. Giữ nguyên quyền riêng cho chủ sở hữu.

## Trải nghiệm

Mây là rồng giấy SVG tự vẽ, màu xanh xám/kem/vàng, nét mực và huy hiệu địa cầu phù hợp phong cách Mono. Mắt nhìn theo chuột hoặc bút; đầu dịch tối đa 2px/1,5px và nghiêng 4 độ, mắt dịch 3,5px/2,5px. Bấm, chạm hoặc kích hoạt nút bằng bàn phím để vẫy tay 520ms và luân phiên bốn lời chào. Escape trong vùng linh thú đưa lời chào về hướng dẫn.

Linh thú có chỗ riêng trong hero: ba cột từ 760px, hàng riêng trên màn hình nhỏ. Không có lớp phủ che bài hoặc con trỏ giả. Ô lời chào có chiều cao tối thiểu, tự mở rộng theo chữ. Nút có tên và hướng dẫn, SVG trang trí được ẩn khỏi trình đọc, lời chào dùng status polite; giữ tiêu điểm khi đổi lời chào. Bản thử chỉ ở trang chủ, chưa đưa vào bài học/thi/Atlat/3D.

## Hiệu năng và vòng đời

Mỗi đợt pointermove có tối đa một requestAnimationFrame đang chờ; cập nhật CSS variables cục bộ, không cập nhật React state theo từng chuyển động và không có vòng lặp khi chuột đứng yên. Listener thụ động, không giữ con trỏ hoặc chặn thao tác. Touch dùng nút chào, không giả lập ánh nhìn. IntersectionObserver chặn cập nhật khi khuất; có dự phòng bằng kiểm tra bounds. Blur, trang ẩn, chuột rời cửa sổ hoặc unmount hủy frame và đặt lại tư thế. Generation guard ngăn callback đã hủy đến trễ; cleanup gỡ listener/observer. Không lưu hoặc gửi tọa độ, không thêm thư viện.

Giữ animation mặc định bật theo v80, không thêm công tắc tắt. Tôn trọng giảm chuyển động của thiết bị: ngừng theo dõi và giữ tư thế tĩnh, nút và lời chào vẫn hoạt động. Giữ nguyên điều khiển 3D và đồng hồ.

## Kiểm chứng và giới hạn

**473 kiểm thử, TypeScript và build đạt**; gồm năm kiểm thử mới, 10 kiểm thử mục tiêu. Bao phủ giới hạn ánh nhìn, burst 200 sự kiện chỉ tạo một frame, không có vòng lặp rỗi, callback trễ sau hủy, dự phòng thiếu API, React click/Escape/đổi reduced motion/unmount. So sánh tư thế trung tính có dung sai số thực; CSS làm tròn hai chữ số.

Đã xem bản raster tĩnh 360×380 của SVG (`may.png`, `may.svg`), không phải ảnh chụp trình duyệt. Chưa kiểm tra trực tiếp chuột/chạm, bố cục 375px/desktop/sáng–tối hoặc trình đọc màn hình trên thiết bị thật; phiên không có công cụ điều khiển trình duyệt. Không suy kiểm thử DOM thành nghiệm thu thực tế.

Chỉ hai file ứng dụng cũ đổi (HomePage/index.css); thêm module linh thú và kiểm thử. **397 file ứng dụng/tài nguyên cũ khác**, bảy bank, 196 bản biên tập, gate, Storage, tiến độ, timer, 3D, GLB và baseline được giữ. Ba route lớp 6/Atlat/địa cầu không nạp module HomePage trong đồ thị import tĩnh; cả ba ngân sách mã đạt. Gói build có **102 file**, 102 hash cục bộ khớp; gzip SHA256 `c75474461fd48549bf7b523d6bcc7abf1917c4daa61023b75a1dbd0d7a354190`. Biên nhận Sites xác nhận source và 102 file, ghi riêng hash định dạng tar do Sites trả về; chưa đối chiếu hash từng file phía Sites.

Đây là đợt tinh chỉnh riêng, không phải U81 backlog và không tăng tiến độ mở rộng. Giữ U69 đã nghiệm thu, 22/24 = 91,7%, 48 ca thiết bị và bằng chứng giáo viên/học sinh còn chờ, 196 bài in_review, calibration unverified, V1 chưa chốt và mốc 03/12. Biên nhận ở `evidence/mascot-prototype-2026-12-02/`.
