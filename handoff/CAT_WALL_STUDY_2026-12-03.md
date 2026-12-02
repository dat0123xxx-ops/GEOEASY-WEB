# Mèo bám tường, tiếp đất và cùng ngồi học — 03/12/2026

Theo yêu cầu mới đã phát hành **v85**, source `6b6af1d38e42399376a1de5d35afde9d5e55fc38`, tại cùng Site và quyền riêng cho chủ sở hữu. Biên nhận công cụ `pending` / `publishing`; không thăm dò trạng thái sau xuất bản.

## Hành vi mới

- Gỡ nhãn tên dưới mèo; bỏ tên cũ trong lời chào, caption, tooltip/header và nhãn/hướng dẫn đọc màn hình. Tên class/khóa lưu nội bộ được giữ để tương thích, không hiển thị trên web. Mèo tiếp tục có mô tả truy cập được và nút dấu chân ẩn/hiện riêng.
- Thả từ độ cao ít nhất96px: mèo bám/cào bằng hai chân trước khoảng1,05giây, trượt chậm thêm tối đa1,3giây rồi mới rơi. Vệt cào nằm trong artwork cục bộ, biến mất khi đổi tư thế. Từ thấp chuyển thẳng sang rơi.
- Rơi dùng tư thế nghiêng bên, duỗi **bốn chân**; chạm đất hạ người trong500ms để hấp thu rồi trở lại đi dạo. Không bật nảy ở luồng mèo mới. Mô phỏng trang trí theo pixel, không phải nội dung vật lí chính xác cho bài học.
- Vào trang chi tiết `/lop/:grade/:lessonId` hoặc `/bai-hoc/:lessonId`, mèo tự ngồi trước bàn nhỏ có sách mở/bút. Bút/trang sách chuyển động nhẹ; không có RAF đi dạo rỗi tại bàn. Danh sách lớp, ôn tập, Atlat và mô hình giữ đi dạo. Sau khi được nhấc/thả trong bài, mèo trở về bàn sau tiếp đất. Rời bài tự đi lại; đổi route trong khi đang rơi không làm nhảy về đất.

## Triển khai và vòng đời

`catMotion` có held/ground/scratch/slide/fall/land, thời gian bước tối đa100ms và chia nhỏ1/120giây, không bù quãng tab ẩn. Cao độ luôn không âm, tiếp đất một lần; giảm chuyển động của thiết bị đưa thẳng về đất, vẫn có bàn học tĩnh và thao tác kéo trực tiếp.

Runtime vẫn dùng một RAF chung và pose cách nhau ít nhất32ms; React chỉ đổi SVG khi đổi tư thế. Có callback pose riêng cho idle/scratch/land/study. Drag/capture/hold identity/generation guard và cleanup v83 giữ; blur/ẩn tab/modal/fullscreen hủy chuyển động và đặt về đất, khi trở lại chọn đúng tư thế theo route. Desk không chặn toàn trang, nằm trong hit area88×116px; stage tiếp tục nhường control bên dưới. Không thay lời giải/đề mục/khóa bài khi nhận biết route.

SVG dùng lại mặt mèo mướp cọc cằn, thêm thân/chân/paw cho bám, hình nghiêng bốn chân và bàn/sách/bút. Gỡ badge và căn hình về đáy hit area; giữ phong cách Mono, palette, reduced motion, không thêm menu hoặc dependency/API/Storage. Nút bật/tắt và joy2/8phút foreground vẫn như v83.

## Kiểm chứng và giới hạn

**492 kiểm thử, TypeScript và build đạt;24ca mục tiêu**, năm test mới và fixture cũ cập nhật theo tên/timing mới. Kiểm thứ tự scratch→slide→fall→land→ground, tốc độ bám chậm, đơn điệu cao độ/không nảy, clock cap/reduced motion, route bài so với danh sách, runtime pointer/pose/bàn/rời bài, ngắt giữa cào, React navigation và UI không tên. Các hồi quy drag/toggle/capture/unmount/học/3D giữ đạt.

Đã render/view bốn SVG tư thế (đi dạo, cào, bốn chân, ngồi học) trên nền sáng và mẫu88px nền tối. Đây là **raster artwork tĩnh**, không phải ảnh browser; chưa thử native mouse/touch/layout/hiệu ứng CSS/screenreader/FPS trên thiết bị thật vì phiên không có công cụ browser control. Không gọi fixture CPU là nghiệm thu thực tế.

**402 file ứng dụng/tài nguyên cũ khác**, bảy bank/196revision/gate/Storage học–thi/timer/3D/GLB/baseline giữ nguyên. Gói103file, hash cục bộ khớp; source và metadata Sites cùng commit, chưa đối chiếu từng hash file phía Sites. Ngân sách **tính cả module thú tự tải** đạt: /lop/6: 133479/135000 byte gzip9; /atlat/g01: 179663/200000 byte gzip9; /trai-dat-3d: 305664/325000 byte gzip9; đây là byte mã build, không phải số đo mạng/FPS.

Tinh chỉnh này không tăng bước lộ trình. Giữ U69accepted/22of24=91,7%/V1pending/196in_review/calibrationunverified và mốc03/12; các bằng chứng thiết bị/giáo viên/học sinh vẫn theo trạng thái cũ. Hồ sơ ở `evidence/cat-wall-study-2026-12-03/`.
