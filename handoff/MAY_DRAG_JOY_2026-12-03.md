# Mây — kéo, thả, tự hoạt động và vui khi học, 03/12/2026

Theo yêu cầu mới đã phát hành **v83**, source `dbf5fa2a9331fde20e6af9c7509ccce1f18a955f` tại cùng Site, giữ quyền riêng cho chủ sở hữu. Biên nhận: `pending` / `publishing`, không thăm dò trạng thái sau xuất bản.

## Trải nghiệm

- Giữ Mây khoảng 160ms hoặc kéo quá 6px để nhấc bằng chuột/ngón tay, di chuyển trong viewport, thả để rơi xuống. Vị trí được giới hạn cả ngang/lên trên; capture chỉ bắt đầu từ nút thú cưng. Chỉ con trỏ đã bắt đầu mới điều khiển hoặc kết thúc lượt kéo.
- Chuyển động rơi có gia tốc, nảy nhẹ tối đa hai lần rồi tiếp đất và tự đi tiếp. Đây là vật lí trang trí theo pixel, không phải số liệu vật lí dùng cho bài học. Giảm chuyển động của thiết bị vẫn cho kéo trực tiếp, khi thả đưa về mặt đất ngay.
- Không còn bảng điều khiển, form lệnh hoặc menu của thú. Mây tự chọn đi dạo/tò mò/chơi bóng/nghỉ/chào; trạng thái vui tăng khả năng chơi và thay biểu cảm miệng/nhãn tim. Bấm nhẹ để Mây vẫy tay; click sinh ra sau kéo được bỏ qua. Bong bóng ngắn không giữ thao tác.
- Nút **dấu chân ở header** ẩn/hiện toàn bộ thú. Ẩn unmount linh thú, dọn con trỏ/lịch/observer và bỏ khoảng trống dưới trang. Chọn hiện lại được từ cùng nút. Chỉ lưu lựa chọn `geoeasy_mascot_enabled_v1` (0/1) ở localStorage, có fallback khi storage bị chặn và đồng bộ storage event giữa tab. Yêu cầu mới này cho phép tắt riêng thú cưng; không thay animation mặc định hoặc điều khiển mô hình 3D khác.
- Bàn phím: focus Mây, mũi tên nhấc/di chuyển từng 32px; Enter/Space/Escape thả, rời focus cũng thả. Nút và hướng dẫn có nhãn/description; bảng điều khiển cũ được gỡ. Header giữ hit target44px; màn hình dưới350px dùng logo biểu tượng để đủ chỗ.

## Thời gian học và niềm vui

Chỉ cộng thời gian ở route học/lớp/ôn tập/Atlat/3D/thực hành khi tab đang hiện và cửa sổ có focus. Lấy mẫu 15 giây, đếm tách qua visibility/focus/route; không cộng bù quãng dài do browser throttling. Bình thường → vui sau khoảng **2 phút** → rất vui sau khoảng **8 phút**, sau đó giữ mức cao nhất. Đây là thời gian trang học đang được xem, không phải xác nhận chú ý, hiểu bài, mastery hoặc hoàn thành.

Không trừ niềm vui khi nghỉ; không có streak, ép ở lại hoặc lưu hồ sơ học sinh. Mood nằm trong ref của Layout, giữ qua route/ẩn–hiện trong phiên; không ghi thời gian/con trỏ/hội thoại ra Storage hoặc mạng. Khi tắt thú, tracker cũng dừng. Tải lại trang bắt đầu phiên vui mới; lựa chọn bật/tắt vẫn được nhớ.

## Vòng đời và hiệu năng

Kéo, rơi, đi dạo dùng chung tối đa một RAF đang chờ; pose cách nhau ít nhất32ms, không React state theo từng chuyển động. Khi giữ yên không có vòng lặp RAF rỗi. Pending hold có identity guard tránh callback cũ nhấc lượt mới dùng lại cùng pointerId; frame/timer có generation guard. Chiều cao actor đo lại khi resize, không đọc layout trong mỗi frame. Viewport keyboard inset/safe area được tính lại.

Pointerup/cancel/lostcapture thả và release đúng capture; thiếu/bị chặn capture API có window listener dự phòng. Blur/hidden/modal/fullscreen hủy kéo/rơi, đặt về đất, hủy lịch và không catch-up. Disable/unmount dọn cả hold timer/capture/RAF/listener/observer/tracker. Kiểm DOM dưới actor vẫn nhường control khi không kéo; stage không chặn toàn dải. Chưa chứng nhận mọi chồng lấp thực tế bằng browser.

## Kiểm chứng

**487 kiểm thử, TypeScript và build đạt**; bộ mục tiêu21 ca gồm layer guard từ production build, bảy test bổ sung và test React cũ được thay theo giao diện không menu. Có kiểm chuột/touch mô phỏng, bounds, gia tốc/nảy/tiếp đất, nhiều pointer, callback hold cũ cùng ID, capture lỗi/cancel/lost/blur/hidden/dispose, reduced motion, phím, joy/ẩn tab/route, storage chặn và tắt Dock thật giữa lượt kéo rồi bật lại giữ mood.

Gói **103 file**, toàn bộ hash cục bộ khớp; source push và metadata Sites cùng commit. Hash tar Sites ghi riêng gzip cục bộ, chưa đối chiếu từng file phía Sites. Ngân sách **tính cả module thú tự tải** đều đạt: /lop/6: 131963/135000 byte gzip9; /atlat/g01: 178150/200000 byte gzip9; /trai-dat-3d: 304150/325000 byte gzip9. Đây là byte mã build, không phải đo FPS/mạng/thiết bị.

**399 file ứng dụng/tài nguyên cũ khác**, bảy bank/196 revision/khóa bài/Storage học–thi/timer/3D/GLB/baseline giữ nguyên. Không dependency hoặc dịch vụ mới. Chưa chạy browser/native pointer/touch/layout/screenreader/điện thoại thật vì phiên không có công cụ browser control; fixture CPU không thay nghiệm thu đó.

Tinh chỉnh theo yêu cầu không tự tăng lộ trình. Giữ U69 accepted,22/24=91,7%,48 ca thiết bị và bằng chứng giáo viên/học sinh còn chờ;196in_review/calibrationunverified/V1 chưa chốt và mốc03/12. Xem `evidence/may-drag-joy-2026-12-03/`.
