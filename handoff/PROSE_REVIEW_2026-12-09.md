# Rà văn phong bài học — 09/12/2026

Đợt này cải thiện cách diễn đạt trên toàn bộ 196 bài lớp 6–12. Đã chỉnh 188 bài; tám bài vốn rõ được giữ. Mục tiêu là câu đủ chủ thể, ý dễ đọc, khái niệm và quan hệ nguyên nhân–điều kiện–hệ quả được giải thích rõ, phù hợp học sinh từng lớp.

## Phạm vi biên tập

Đã rà lời dẫn, mục tiêu, lý thuyết, trọng tâm, ví dụ, hướng dẫn vận dụng và các câu trả lời tự kiểm của pilot. Có 340 ý được viết lại trong 299/1.188 phần lý thuyết. Tính các trường khác và bản đồng bộ, có 1.201 trường văn bản được chỉnh; 188 mốc cập nhật được ghi riêng. Không coi các bản body/summary/keyIdeas/groups trùng nhau là những ý mới khác nhau.

| Lớp | Bài đã rà | Bài có sửa |
| --- | ---: | ---: |
| 6 | 31 | 26 |
| 7 | 21 | 21 |
| 8 | 14 | 14 |
| 9 | 24 | 23 |
| 10 | 40 | 38 |
| 11 | 31 | 31 |
| 12 | 35 | 35 |

Các kiểu sửa chính:

- Chuyển chuỗi từ khóa trong trọng tâm thành câu có đối tượng và quan hệ rõ.
- Viết mục tiêu bằng hành động học tập thay cho câu hỏi hoặc cụm thiếu động từ.
- Làm rõ các từ như Bắc từ, GDP/PPP, sinh khối và các chỉ tiêu thống kê ngay trong ngữ cảnh dùng.
- Giữ các điều kiện như cùng thời kì, phạm vi, cơ sở giá, nơi có nước hoặc khả năng áp dụng; không rút gọn đến mức mất ý.
- Làm rõ phép tỉnh lược ở Bài 8 lớp 8: “giảm ô nhiễm và hạn chế khai thác quá mức”, tránh để học sinh hiểu vế khai thác quá mức là một biện pháp có lợi.

Thực hiện thêm một lượt rà chéo lấy mẫu 125 thay đổi. Root tiếp nhận các góp ý về chủ thể, độ bao quát của ý và sắc thái định hướng; nhật ký nằm trong evidence. Đây là biên tập và rà chéo nội dung sẵn có, không phải nghiệm thu của giáo viên hoặc tuyên bố đã đối chiếu mới toàn bộ SGK.

## Cấu trúc và dữ kiện được giữ

Giữ 543 đề mục chính, 645 nhánh, tên và thứ tự SGK. Không thêm hoặc gộp đoạn lý thuyết; 4.308 ý vẫn giữ đúng vị trí, ý dài nhất 44 từ theo cách đếm khoảng trắng. Cập nhật đúng 12 chữ ký thân đoạn trong metadata phân cấp; các chỉ số, tên nhánh sâu, trang sách và sourceIds giữ nguyên.

Thân bài, keyIdeas và readingGroups đồng bộ; giao diện và giọng đọc dùng cùng nội dung. Giữ phần học chính thống nhất, không đưa lại chế độ học nhanh. Mốc 09/12 chỉ áp dụng cho 188 bài thực sự được sửa.

Giữ nguyên toàn bộ 543 câu gợi mở, 757 câu ôn bài, 340 MCQ và 56 cụm đúng–sai của ngân hàng; các đáp án, gợi ý, lời giải, dữ kiện và nguồn của các bộ câu hỏi này không đổi. Các dãy số trong từng trường văn bản được đối chiếu trước/sau. Giữ địa giới và các mốc thống kê, không biến dữ liệu SGK cũ thành dữ liệu địa giới mới.

Các fixture lịch sử vẫn giữ nguyên. `lessonProseReview20261209.json` ghi chính xác delta được phép và hash trước/sau; helper kiểm và đảo riêng delta này trước khi áp dụng các guard học thuật cũ. Chỉ có văn xuôi và mốc cập nhật được phép thay; guard mới từ chối thay đổi câu hỏi, đề mục, nguồn hoặc số liệu.

## Kiểm chứng và phát hành

617 kiểm thử toàn dự án, typecheck và build đạt. 30 kiểm thử hợp đồng và 27 kiểm thử hồi quy nội dung đã đạt; các kiểm tra cũ được cập nhật để nhận cách diễn đạt tương đương mà vẫn giữ điều kiện khoa học. Có 582 tệp nguồn/tài nguyên ngoài phạm vi được đối chiếu byte; toàn bộ ảnh, bản đồ, mô hình 3D, mèo, Storage và baseline duyệt giữ nguyên.

Đã phát hành **Sites v99**, source `8b7867e390c6a05569a3bae04879f8284522e6d9`; native `succeeded`. GitHub CI48232067521 đạt đủ frozen install/typecheck/617tests/build/release check/WASM giọng Việt. JS gzip9 vẫn trong ba ngân sách: lớp6 134.563/135.000, G01 180.305/200.000, Trái Đất3D 305.065/325.000 byte. Gói222member/33.490.866byte, SHA256 `2a7ea56ffcccd43d895ca62aef73820bdb93b9a0ac10ed3e8504333f2e312442`; bản dựng sạch220file. HTTP22đường dẫn/tài nguyên, gồm cả7gradechunks, khớp manifest vàhash. Biên nhận nằm trong `evidence/prose-review-2026-12-09/`. Giữ GitHub `dat0123xxx-ops/GEOEASY-WEB/main` làm nguồn duy nhất và cùng Site/quyền truy cập.

Không tự nâng trạng thái 196 bài `in_review`, V1, U109/U110, 22/24, hiệu chuẩn địa cầu hoặc xác nhận kết nối Cloudflare. Kiểm CPU/React và so sánh dữ liệu không thay thế việc giáo viên đọc nghiệm thu và thử trên thiết bị thật.
