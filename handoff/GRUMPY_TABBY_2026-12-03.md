# Mây — mèo mướp cọc cằn, 03/12/2026

Theo yêu cầu thiết kế lại thú cưng thành mèo mướp cọc cằn, đã phát hành **v84**, source `babf74ca040f1cf34efa55b54f9bfc89818f882f`, cùng Site và quyền riêng cho chủ sở hữu. Biên nhận công cụ `pending` / `publishing`; không thăm dò trạng thái sau xuất bản.

Mây có lông xám nâu, vằn chữ M ở trán, vằn hông/tay/đuôi, tai nhọn hồng đất, mắt xanh ô liu lim dim, mày cau, miệng phụng phịu, ria và chân mèo. Giữ nét mực, khối màu phẳng/phong cách Mono và thẻ địa cầu nhỏ trên cổ. Cả ba mức vui đều giữ dáng khó tính; khi vui, miệng dịu/smỉm nhẹ và mày bớt cau. Lời chào càu nhàu nhẹ, không trách mắng học sinh; aria label/title/caption và câu giới thiệu cũ được đổi nhất quán.

SVG vẫn có viewBox180×190, cùng nhóm head/eyes/tail/arm và điểm xoay, không đổi hit area88×116px. **Chỉ ba file ứng dụng đổi**: GeoMascot (hình/lời chào), RoamingMascot (nhãn/câu phản hồi), mascotBrain (câu giới thiệu). Runtime/physics/preference/study tracker/CSS giữ nguyên byte; kéo/thả/rơi/nảy/tự đi/chơi/nghỉ, nút ẩn/hiện và vui sau2/8phút tiếp tục như v83. Không đưa lại menu hoặc thêm dependency/Storage/API.

Đã render component SVG bằng React SSR, raster bằng thư viện SVG sẵn có và **xem ba biểu cảm trên nền sáng, cùng mẫu88px trên nền tối**. `cat-review.png`/SVG và ba `cat-joy-*.svg` là preview artwork tĩnh, không phải browser screenshot, không xác nhận CSS/theme hoặc tương tác native trong browser.

**487 kiểm thử, TypeScript và build đạt**;19 ca mục tiêu tái dùng kiểm con trỏ, click, phím, drag/capture/lost/cancel/cleanup, toggle thật khi kéo và joy. Không thêm test chỉ để đối chiếu path hình vẽ. **408 file ứng dụng/tài nguyên cũ khác**, bảy bank/196revision/khóa bài/tiến độ/học–thi/timer/3D/GLB/baseline giữ. Ngân sách gồm cả module thú tự tải đạt: /lop/6: 132232/135000 byte gzip9; /atlat/g01: 178413/200000 byte gzip9; /trai-dat-3d: 304415/325000 byte gzip9. Đây là phân tích byte build, không phải đo FPS/mạng.

Gói103file, toàn bộ hash cục bộ khớp và source/metadata Sites khớp commit. Ghi riêng hash gzip cục bộ/content hash tar Sites; chưa đối chiếu từng file phía Sites. Browser/native pointer/touch/layout/screenreader/thiết bị thật chưa thử vì phiên không có công cụ điều khiển browser. Giữ các hồ sơ cũ, U69accepted/22of24=91,7%/V1pending/196in_review/calibrationunverified và mốc03/12; đây là đổi hình theo yêu cầu, không tăng bước lộ trình.
