# C3.2 — tám sơ đồ tự biên soạn

Đã tạo 8 SVG gốc tại `public/assets/geoeasy/lessons/diagrams/diagram-*.svg`, tổng 40.700 byte. Mỗi hình 840×500, nhãn nhỏ nhất 19px, cùng màu mực, giấy, đất vàng, xanh lá và xanh nước. Không có ảnh, font hay script ngoài; không có `foreignObject`.

`manifest.json` chứa alt, chú thích, yêu cầu quan sát, giới hạn khoa học, ghi công GEOEASY và các placement có sourceIds được kiểm trực tiếp với node của bank. Không sửa TS, bank, câu hỏi hay UI. Không commit hoặc phát hành.

`checks.json` lưu kết quả XML, kích thước, SHA-256, đối chiếu placement và nguồn. `diagram-*.png` và `contact-sheet.png` chỉ là ảnh QA trong work, không đưa vào app. ImageMagick có sẵn nhưng thiếu delegate `rsvg-convert`; các ảnh QA được render thành công bằng thư viện librsvg/cairo đã cài qua ctypes, không cài thêm phụ thuộc hay trình duyệt.

Đã xem toàn bộ 8 ảnh. Một agent khác rà nguồn và vật lí dòng chảy; đã sửa mực nước ngầm cao hơn mặt sông ở phía đất liền, cho dốc xuống đến mặt nước sông và đồng bộ mực giếng. Nhãn nước ngầm đã tách để tránh dính chữ. Các mũi tên sông vào/ra, hơi nước vô hình, ba vận động biển, ví dụ cấu trúc rừng và khâu xử lí chất thải đã được rà.

Đây là sơ đồ giản lược chờ giáo viên duyệt, không phải ảnh thực địa hoặc chứng nhận học thuật. Chưa thử trình duyệt/thiết bị thật. Ủ phân và khí sinh học là ví dụ xử lí khái quát; bã, nước thải còn cần xử lí và kiểm soát. Không coi vật chất từ hầm khí sinh học mặc nhiên an toàn.
