# Câu hỏi và phản hồi học tập — 23/12/2026

Phạm vi được giao: thực hiện bước 2 (cách đặt câu hỏi) và bước 3 (phản hồi sau khi trả lời). Giữ bố cục trang hiện hành, không triển khai thiết kế trang hoặc hai chế độ đọc được đề xuất ở lượt trước. Giữ cách mở đề mục bằng câu khởi động đã được người dùng chốt.

## Kết quả ứng dụng

- Các câu ôn trong bài và câu bốn lựa chọn ở khu ôn tập: chọn trước, kiểm tra sau; câu sai nhận gợi ý và có thể thử lại hoặc chủ động mở/ẩn lời giải. Câu đúng có giải thích ngay. Gợi ý riêng theo câu/lựa chọn áp dụng cho các câu được biên tập; câu cũ còn lại dùng hướng dẫn đối chiếu chung và lời giải hiện hữu.
- Nút mở/ẩn lời giải giữ cùng phần tử DOM và tiêu điểm bàn phím. Làm lại một câu trả tiêu điểm về lựa chọn đầu. Khởi động giữ đúng-mới-mở, thay lời nhắc đoán ý còn lại bằng đối chiếu dữ kiện.
- Cụm đúng/sai cần đủ bốn trả lời trước kiểm tra; false là một câu trả lời hợp lệ. Có gợi ý từng nhận định khi cụm còn sai, lời giải đầy đủ theo nhu cầu. Sau khi nộp mở đầy đủ kết luận và giải thích cả ý chưa trả lời.
- Chế độ kiểm tra không có nút gợi ý/kiểm tra từng câu hoặc dấu đúng/sai trước khi nộp. Giữ đồng hồ/deadline và nộp khi hết giờ.
- Kết quả có bộ lọc câu cần ôn, liên kết bài/đề mục liên quan và lượt luyện riêng gồm câu sai hoặc chưa làm. Cụm có một ý sai/chưa làm được luyện lại đủ bốn ý. Lượt riêng chuyển sang practice, không có deadline; kết quả và lịch sử lượt đã nộp được giữ.
- Trong bài có nút làm lại các câu sai, giữ nguyên câu đã đúng. Bảy bài mẫu có liên kết luyện thêm trắc nghiệm/đúng-sai theo đúng bài ở khu ôn tập sẵn có.

## Nội dung đã biên tập

| Lớp | Bài | Câu ôn cuối bài | MCQ ngân hàng | Cụm dữ kiện mới |
|---|---|---:|---:|---:|
| 6 | B20 Sông và hồ. Nước ngầm và băng hà | 3 | 2 | 1 |
| 7 | B14 Đặc điểm tự nhiên Bắc Mỹ | 4 | 2 | 1 |
| 8 | B9 Thổ nhưỡng Việt Nam | 4 | 2 | 1 |
| 9 | B12 Trung du và miền núi phía Bắc | 5 | 2 | 1 |
| 10 | B11 Thuỷ quyển, nước trên lục địa | 4 | 2 | 1 |
| 11 | B9 EU | 5 | 2 | 1 |
| 12 | B1 Vị trí địa lí và phạm vi lãnh thổ | 4 | 2 | 1 |

Tổng 29 câu ôn và 14 câu ngân hàng (43 câu), giữ ID và chữ cái đáp án cũ. Thay các nhiễu vô lí bằng nhầm lẫn gần kiến thức, thêm hint và giải thích riêng cho bốn lựa chọn. Bảy cụm mới, 28 nhận định độc lập, dữ kiện tự biên soạn được ghi giả định. Không sửa 56 cụm đa bài cũ. Ngân hàng hiện có 340 MCQ, 63 cụm/252 nhận định; 757 câu ôn cuối bài và 543 câu khởi động giữ số lượng.

Nguồn biên tập là kiến thức và nguồn đã gắn trong v103. Đã đọc toàn bộ 43 câu và 7 cụm đề xuất; không coi đây là truy xuất lại toàn bộ SGK/Edus hoặc duyệt giáo viên. Feralit hỏi quá trình hình thành; lưu lượng phân biệt m³ với m³/s; EU/euro giữ dữ liệu SGK năm 2021; lớp 9 giữ năm 2024 và phạm vi SGK 2026. Không cập nhật địa giới/pháp lí.

## Tương thích và bảo toàn

- Toàn bộ thân bài, 543 đề mục chính/645 nhánh, mục tiêu, nguồn, vận dụng, studyGuide, 543 câu khởi động và examScopes giữ nguyên. Bảy inquiryPath.updatedAt đổi theo câu ôn mới; bài và hoạt động vẫn in_review. Không đổi baseline phê duyệt hoặc calibration.
- Giữ mọi khóa/schema Storage. REVIEW_BANK_VERSION tăng để không chấm câu mới bằng các lựa chọn của một lượt chưa nộp thuộc ngân hàng cũ; lịch sử đã nộp không xoá. Bảy lesson revisions thay đổi theo dữ liệu câu ôn, các receipt mở nội dung cũ vẫn lưu nhưng không được tự gán sang revision mới.
- Khi xáo trộn lựa chọn MCQ, optionExplanations được ánh xạ theo nội dung lựa chọn trước khi gán lại A–D. Khi trộn nhận định, hint và giải thích đi cùng nội dung nhận định.
- Delta `questionFeedbackRevision20261223` đảo đúng sửa đổi mới trước chuỗi guard lịch sử; fixture JSON cũ giữ nguyên. Fingerprint mới chỉ áp dụng bảy mô hình bài thay đổi. Các trường hợp lịch sử được kiểm trên snapshot tương ứng, không bỏ kiểm bảo toàn.
- Giữ toàn bộ CSS, shell/bố cục, trang chủ, danh mục, Atlat, mô hình, mèo, ảnh/video và phần gỡ giọng nói. Số file byte-identical ghi trong protected-files.json.

## Kiểm tra thực tế

- TypeScript đạt. Bộ đầy đủ 621/621 kiểm thử đạt; sau sửa dấu câu đáp án chạy 17/17 kiểm mục tiêu đạt. Có 10 test mới: nội dung/nguồn/khả năng đảo delta; UI thật qua React state; ẩn lời giải khi thi; trộn lựa chọn và phản hồi; retry giữ câu đúng/lượt đã nộp; lọc câu cần ôn.
- Chrome preview, lớp6 B20: câu sai nhận đúng phản hồi theo phương án; chưa có đáp án đúng trước khi mở lời giải; mở/ẩn bằng Enter giữ tiêu điểm; làm lại trả focus radio; cụm2/4 có gợi ý từng ý; kết quả giữ cả ý chưa trả lời.
- Chrome preview, đề lớp6 B20 20 phút: trước nộp không có nút gợi ý, dấu đáp án hay kết luận; trả lời4/6, nộp mở lời giải đủ; lọc loại câu đúng; retry chỉ1 MCQ và1cụm (5ý), không có timer, kết quả cũ giữ.
- Chrome preview, lớp8 B9: mở đủ3đề mục bằng câu khởi động cũ; trả lời một câu sai/một đúng, nhận gợi ý riêng; làm lại câu sai giữ câu đúng, focus về heading; reload giữ3/3mục đã mở và1/4câu đãkiểmtra đúng1/1. Các nhánh SGK và mục lục giữ.
- Chưa thử thiết bị/mobile hoặc nghiệm thu giáo viên/học sinh. Browser không có API đổi viewport được quảng bá; không gán CPU/SSR thành device acceptance.

## Phát hành

Đã phát hành **Sites v104**, source `b2bfb50bbec7b333495e9bd51a8c7e22d3611186`, native **succeeded**; deployment `appgdep_6b2ab915d8a481919b0f8dd241663a67`. Build và releasecheck sạch206tệp; gói208tệp gồm207tệp khớpbyte và một hosting manifest do helper chèn khớp JSON nguồn. SHA256 gói cục bộ và content hash native được lưu riêng trong verification.json. Chỉ dùng nguồn riêng Sites của dự án hiện hành, giữ audience chủ sở hữu. GitHub công khai vẫn chờ xác nhận riêng từ lần xét duyệt trước; không đẩy mã hoặc thay Worker công khai trong đợt này. Không xuất ZIP.
