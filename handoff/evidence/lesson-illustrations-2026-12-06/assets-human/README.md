# Ảnh hoạt động kinh tế và dân cư — 06/12/2026

Đã cung cấp 9 ảnh thật trong `public/assets/geoeasy/lessons/photos/human-*.webp`, tổng 409.726 byte. Ban đầu giao 8 ảnh dưới 400 KB; root đã giao bổ sung ảnh than thứ 9 tối đa 55 KB. Mỗi ảnh cuối tối đa 55.000 byte, cạnh dài tối đa 960 px, WebP quality 75. `manifest.json` là danh mục nguồn, tác giả, giấy phép, URL, kích thước, byte và SHA-256; `checks.json` ghi đối chiếu tỉ lệ ảnh và kiểm tra hash.

Đã xem từng ảnh cuối qua `view_image`. Chỉ xử lí kĩ thuật bằng ImageMagick: sửa hướng theo EXIF nếu có, thu nhỏ theo tỉ lệ, bỏ metadata và mã hóa WebP. Giữ toàn bộ khung hình tải được; không cắt hoặc sửa màu, không dùng AI hay chỉnh sửa nội dung ảnh.

## Cách dùng và giới hạn

- `human-rice`: lúa nước Việt Nam. Trang nguồn không xác nhận địa phương; không gán là đồng bằng cụ thể.
- `human-coffee`: vườn cà phê gần Đà Lạt, năm 2015.
- `human-port`: cảng container Keppel, Singapore, 16/01/2023.
- `human-wind`: điện gió Bạc Liêu, 25/12/2015.
- `human-coal`: mỏ than lộ thiên Hunter Valley, New South Wales, Australia, 16/07/2011. Không dùng để nhận diện mỏ Việt Nam.
- `human-mine`: mỏ **đồng** Chuquicamata, Chile, 01/02/2016. Không gán là than. Theo yêu cầu ghi công trên nguồn, đặt “Diego Delso, delso.photo, License CC BY-SA” rõ cạnh ảnh; liên kết giấy phép CC BY-SA 4.0 và ghi thay đổi kĩ thuật.
- `human-steel`: ảnh toàn cảnh nhà máy thép Nippon Steel Kyushu Works, Nhật Bản, 29/08/2020. Khung gốc rất ngang; ảnh cuối 960×240.
- `human-city`: trung tâm Tokyo từ máy bay, 27/05/2020; ảnh ban ngày có sắc nắng. Không suy số dân, mật độ hoặc mức ô nhiễm từ ảnh.
- `human-irrigation`: ảnh máy ảnh RGB từ ISS, ID ISS030-E-90918, Wadi As-Sirhan, Saudi Arabia, 21/02/2012. Nguồn mô tả các thửa dùng tưới xoay trục, lấy nước từ tầng chứa nước ngầm. Có thể nêu việc mở rộng canh tác cần sử dụng nước hợp lí; không suy tốc độ cạn nước từ ảnh này.

Bằng chứng được lưu thành `*-source.html` và bản text tương ứng. `irrigation-nasa-source.html` là bài NASA gốc; `nasa-media-policy.html` là trang chính sách NASA. Hai ảnh `city-original.jpg` và `coal-original.jpg` là bản thu nhỏ đầy đủ khung hình 960 px do Commons cung cấp (URL thực trong manifest), vì lần tải bản gốc trả HTTP 429. Không hotlink khi hiển thị.

Các file có `-rejected-` là ảnh ứng viên đã bị loại sau khi xem: bãi container thiếu toàn cảnh cảng; Tokyo tối, không phù hợp ảnh ban ngày; mỏ than NASA có chữ chú dẫn. Không đưa chúng vào web.

Không sửa TS/JSON ứng dụng, không đổi nội dung bài, không commit hoặc phát hành.
