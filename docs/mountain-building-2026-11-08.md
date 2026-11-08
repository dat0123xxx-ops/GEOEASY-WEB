# GEOEASY · Tạo núi và hệ quả chuyển động mảng

Cập nhật ngày 08/11/2026, tiếp nối nguồn c2c511fc031acfda3c4e667d3b7b1353f05cba56.

## Trải nghiệm mới

Trong Thư viện 3D → Các mảng kiến tạo → **Tạo núi & hệ quả**, học sinh chọn một trong bốn cảnh:

| Cảnh | Biến đổi quan sát được | Liên hệ kiến thức |
|---|---|---|
| Va chạm lục địa | Dải đá ban đầu phẳng co ngắn, uốn nếp, nâng cao; phần vỏ bên dưới dày lên | Tạo dãy núi do nén ép, ví dụ Hi-ma-lay-a |
| Hút chìm | Phần mảng đại dương đi xuống; vùng magma cục bộ nằm trên mảng chìm; dãy núi lửa xuất hiện trên mảng trên | Phân biệt hút chìm với va chạm lục địa |
| Tách giãn đáy biển | Hai phía rời xa, dải vỏ mới mở rộng, sống núi giữa đại dương được thể hiện | Bổ sung vỏ đại dương mới |
| Trượt ngang | Đoạn đang bị kẹt chưa trượt; sau đó hai bên trượt, dấu mốc lệch và ký hiệu giải phóng năng lượng xuất hiện | Đứt gãy và cơ chế động đất |

- Có thanh tua, bốn nút giai đoạn, phát/dừng, bước trước/sau và tua lại từ đầu. Phát là thao tác chủ động, kết thúc một lượt tại 100%; không lặp hoặc tự khởi động khi tải lại. Chọn giai đoạn/phát đưa vùng hình trở lại vị trí quan sát được cùng bộ điều khiển.
- Xoay, phóng to/thu nhỏ, chọn điểm trên mô hình hoặc chú giải, xem rộng/thu gọn và Esc tiếp tục hoạt động. Mỗi cơ chế có phần giải thích, hệ quả, màu quy ước và một câu bốn lựa chọn kèm phản hồi/giải thích.
- Chế độ giảm chuyển động tắt phát tự động nhưng vẫn cho tua và chọn giai đoạn. Ẩn tab dừng phát. Làm lại dừng phát, xóa câu đang tự luyện và khôi phục cơ chế gắn với bài.
- Lựa chọn cơ chế, giai đoạn và điểm chú giải được nhớ trong phiên của từng bài/mô-đun. Các phiên cũ có cảnh hội tụ được chuyển sang hút chìm, giữ đúng ý nghĩa cảnh cũ.

## Gắn với bài và trạng thái học thuật

Phần mới có trong sáu bài đã gắn mô-đun mảng: geo6-b10/b11/b12 và geo10-b06/b07/b08. Trong đó geo6-b11 và geo10-b07 mở ban đầu ở cảnh va chạm lục địa; geo6-b12 mở ở hút chìm. Các bài còn lại giữ điểm vào địa cầu. Liên kết về đúng đề mục SGK và câu hỏi bài được giữ nguyên.

Không sửa ngân hàng ôn thi 340 MCQ/56 cụm đúng–sai hoặc nội dung 196 bài. Bốn câu theo cơ chế là tự luyện trong mô hình, không cộng vào điểm thi hay tự đánh dấu hoàn thành. Nội dung mới được ghi `in_review`, hiển thị chờ giáo viên duyệt; nguồn khoa học không thay thế duyệt chuyên môn hoặc đối chiếu sách đang dùng của lớp.

## Giới hạn mô phỏng

- Hình học, màu sắc, các bước và tốc độ phát đều phục vụ giảng giải; không dùng đo chiều cao, tốc độ mảng, tuổi núi hay thời điểm động đất. Các hệ quả có thể chồng lấn ngoài thực tế; bốn cảnh giúp phân biệt cơ chế.
- Các dải màu là lớp đá quy ước. Mặt cắt phóng đại phần gần bề mặt; mảng còn gồm phần trên cùng cứng của man-ti. Va chạm còn có đứt gãy và chịu xâm thực ngoài cảnh uốn nếp được nhấn mạnh ở đây.
- Không thêm núi lửa vào cảnh va chạm lục địa. Hút chìm có vùng nóng chảy cục bộ trên mảng chìm; không biến toàn bộ man-ti hay toàn mảng chìm thành magma.
- Tách giãn đang vẽ ở đại dương, không phủ nhận núi đứt gãy/thung lũng khi lục địa tách giãn. Trượt ngang đang vẽ là trường hợp thuần túy; ký hiệu vòng tròn không mô tả mức độ hoặc phạm vi nguy hiểm.
- Không thay dữ liệu ranh giới USGS, đường bờ, hiệu chuẩn/camera GLB cũ hoặc Atlat G01.

## Kiểm chứng

- 92/92 kiểm thử đạt; TypeScript không lỗi. Cổng đóng gói chạy lại kiểm thử, typecheck và bản dựng trên nguồn cuối.
- Tám kiểm thử mới kiểm tra nguồn/trạng thái/câu hỏi, dải đá ban đầu phẳng và thực sự uốn nếp, co ngắn/nâng/dày lên, thứ tự bị kẹt–trượt, hình học kín, bốn cảnh ở nhiều giai đoạn với cả hai cấu hình dựng, magma ở trên mảng chìm, điểm vào bài và chuyển đổi phiên cũ.
- Trình duyệt: đã thử đủ bốn cảnh, thanh tua bằng phím, nút giai đoạn, phát và dừng ở giữa, phát hết một lượt, làm lại khi đang phát, chọn điểm 3D, phản hồi đáp án sai/đúng, tải lại giữ trạng thái, sáng/tối, giảm chuyển động, xem rộng và quay lại câu hỏi trong bài.
- Khung iframe 320/375/753 px (nội dung 305/360/738 px do thanh cuộn) không tràn ngang; cửa sổ mở rộng của điện thoại/máy tính bảng cũng không tràn. Quay lại câu hỏi trả tiêu điểm về `section-activities` và mở khóa cuộn nền.
- Trình duyệt này không cấp WebGL. Ảnh và tương tác được kiểm tra bằng SVGRenderer 3D dự phòng; hình học nhánh WebGL được kiểm thử và biên dịch, chưa kiểm chứng hình ảnh GPU. Mô hình sử dụng vật thể/camera 3D thật ở cả hai nhánh.
- Trang iframe QA được xóa trước đóng gói.

## Nguồn đã đọc

- [NPS · Collisional Mountain Ranges](https://www.nps.gov/subjects/geology/plate-tectonics-collisional-mountain-ranges.htm)
- [NPS · Subduction Zones](https://www.nps.gov/subjects/geology/plate-tectonics-subduction-zones.htm)
- [NPS · Transform Plate Boundaries](https://www.nps.gov/subjects/geology/plate-tectonics-transform-plate-boundaries.htm)
- [NPS · Divergent Plate Boundaries](https://www.nps.gov/subjects/geology/plate-tectonics-divergent-plate-boundaries.htm)
- [USGS · Understanding plate motions](https://pubs.usgs.gov/gip/dynamic/understanding.html)
- [USGS · Mantle and magma](https://www.usgs.gov/faqs/are-tectonic-plates-floating-magma)
- [USGS · Science of Earthquakes](https://www.usgs.gov/programs/earthquake-hazards/science-earthquakes)
- [USGS · Earthquake prediction](https://www.usgs.gov/faqs/can-you-predict-earthquakes)

Hai trang USGS về chuyển động và man-ti trả 403 khi mở trực tiếp trong công cụ truy xuất; đã đọc nội dung được lập chỉ mục từ chính nguồn USGS. Không dùng nội dung trang chặn làm bằng chứng. Các trang NPS và USGS khác ở trên đọc được trực tiếp.

## Ảnh kiểm chứng

- [Tạo núi và lựa chọn cơ chế](previews/geoeasy-mountain-building.jpg)
- [Chọn nếp uốn trên hình](previews/geoeasy-mountain-selection.jpg)
- [Điện thoại và máy tính bảng](previews/geoeasy-tectonic-mobile.jpg)
