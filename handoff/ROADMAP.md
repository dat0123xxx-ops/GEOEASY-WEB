# Lộ trình tiếp tục GEOEASY

Mốc mới nhất ngày16/11/2026: U26–U30 đã phát hành chung thành Site v34;10mục còn lại lớp8, bố cục ôn tập và Bài1–4 lớp9,giữ U01–U25.30/69đợt=43,5%;giai đoạn4 hoàn tất9/9,bắt đầu giai đoạn5/10(1/7),tiếp theo U31 Bài5–8 lớp9. Lớp6 31/31,lớp7 21/21,lớp8 14/14,lớp9 4/24,tổng70/196mục=35,7% qua chuỗi rà soát nội bộ;chưa là giáo viên/trình duyệt nghiệm thu. Xem `LATEST_RELEASE.json`, `PROGRESS_2026-11-16.md`, `U26_U30_GRADE8_REVIEW_GRADE9_2026-11-16.md` và lịch `UPDATE_SEQUENCE_2026-11-13.json`. Tỉ lệ theo đợt/mã bài,không là thời gian hoặc khối lượng.

Lộ trình đã đi từ Bài 1 lớp 6, Bài 2–5, đến phần còn lại lớp 6. Đợt phát triển tiếp nối tập trung vào lớp 7, sau đó lớp 8–9, lớp 10–12, rồi hoàn thiện ngân hàng ôn tập và tinh chỉnh toàn hệ thống.

## 1. Tiếp nhận và giữ mốc

- Xác định đúng nguồn trong `SOURCE_SNAPSHOT.json`.
- Kiểm tra các lệnh chạy, trạng thái nội dung, các tuyến điều hướng và những tài nguyên đã đóng gói.
- Tạo nhánh cho đợt tiếp theo. Theo dõi thay đổi theo file và ghi kết quả.

## 2. Lớp 7, gồm 21 mục hiện có

Cập nhật tiếp nối ngày 13/11: Bài 1–4 với 12 tình huống thực hành đã phát hành cùng U02 ở Site v11. Còn nghiệm thu học thuật và trình duyệt theo `GRADE7_EUROPE_2026-11-13.md`; tiếp tục các bản cập nhật nhỏ theo lịch mới.

Đợt đầu nên bắt đầu với Bài 1–4 về châu Âu. Đối chiếu SGK học sinh, hoàn thiện lời văn và minh họa có dữ kiện. Bài 1 đã có minh họa mối liên hệ tự nhiên và liên kết Atlat.

Sau đó thực hiện lần lượt Bài 5–8 về châu Á, Bài 9–12 về châu Phi, Bài 13–17 về châu Mĩ, Bài 18–19 và hai chủ đề chung.

| Nhóm | Điểm cần chú ý |
| --- | --- |
| Bài 1–4 | Vị trí, tự nhiên, dân cư, khai thác và EU. Số liệu EU đọc cùng năm của nguồn |
| Bài 5–8 | Vị trí, khu vực, dân cư, kinh tế châu Á. Dùng lại gió mùa và preset G01 ở Bài 5 |
| Bài 9–12 | Tự nhiên, dân cư, sử dụng tài nguyên và thực hành Nam Phi. Preset G01 ở Bài 9 |
| Bài 13–17 | Phạm vi châu Mĩ, Bắc Mĩ, Trung và Nam Mĩ, rừng A-ma-dôn |
| Bài 18–19 | Châu Đại Dương và châu Nam Cực, bản đồ và dữ kiện đúng nguồn |
| Chủ đề chung | Giữ phạm vi tích hợp và đề mục của nguồn đã chọn |

Mỗi cụm có một bản chạy để người dùng xem. Nội dung sửa đổi được giữ ở trạng thái phù hợp với phiên bản.

## 3. Lớp 8 và 9

Lớp 8 có 14 mục, trong đó `geo8-chude-65` cần tiếp tục đối chiếu đề mục. Tập trung bản đồ Việt Nam, quan hệ tự nhiên, biểu đồ và bài thực hành. Sử dụng lại mô-đun gió mùa ở bài phù hợp.

Lớp 9 có 24 mục. Bài `geo9-chude-88` đang mang vai trò bổ trợ. Nội dung địa lí kinh tế và địa giới cần năm, phạm vi và nguồn rõ ràng. Công cụ mật độ và biểu đồ đã có là điểm tái sử dụng.

## 4. Lớp 10–12

Lớp 10 có 40 mục. Ưu tiên ba bài thực hành đang `partial_outline`, rồi hoàn thiện tính liền mạch giữa lí thuyết, mô hình và bài luyện.

Lớp 11 có 31 mục và lớp 12 có 35 mục. Tiếp tục đối chiếu danh mục đang tinh chỉnh, đảm bảo cách chia bài và đề mục theo đúng bộ sách. Chọn số liệu cùng thời điểm và cùng phạm vi khi so sánh. Số liệu lịch sử của SGK cần ghi đúng năm.

## 5. Ngân hàng câu hỏi và ôn tập

- Rà soát độ bao phủ theo bài và theo bốn kỳ kiểm tra.
- Giữ định dạng câu bốn lựa chọn, cụm đúng–sai có dữ kiện, đáp án và giải thích.
- Tăng khả năng đọc bảng, bản đồ, biểu đồ và giải thích nguyên nhân.
- Kiểm tra trùng câu, tính đơn nghĩa, đơn vị, phép tính và phạm vi đề.
- Thử các luồng luyện, thi có giờ, khôi phục lượt làm, tự nộp, kết quả và lịch sử.

Số lượng 5–8 câu mỗi bài từng được đề xuất ở hồ sơ cũ. Khi lập một đợt mở rộng ngân hàng, xác định số lượng và độ bao phủ theo phạm vi đang làm.

## 6. Tinh chỉnh cuối

- Tái hiện camera, hướng trục, zoom và hiệu chuẩn Earth Viewer bằng các điểm có thể kiểm chứng.
- Nghiệm thu G01, tìm kiếm bàn phím, đường quay lại bài, ảnh bản đồ và thiết bị hẹp.
- Đo tải GLB, chunk JavaScript, thời gian mở bài và độ mượt tương tác trên thiết bị phù hợp.
- Xem lại accessibility, Light/Dark, giảm chuyển động và thông báo lỗi.
- Chốt phạm vi người dùng, quy trình duyệt và cách vận hành khi mở rộng. Mục tiêu 100–500 học sinh trong hồ sơ cũ là mục tiêu sản phẩm.
- Kiểm tra và phát hành theo phạm vi người dùng yêu cầu, giữ đúng danh tính Site hiện có khi cập nhật Site đó.

## Tiêu chí nghiệm thu mỗi đợt

1. Đúng lớp, sách, tên bài, thứ tự đề mục và nguồn.
2. Đủ kiến thức trọng tâm, lời văn cho học sinh.
3. Hai chế độ học nhất quán.
4. Dữ kiện, đáp án, lời giải và phép tính thống nhất.
5. Tương tác phản hồi, đổi dữ kiện và làm lại hoạt động đúng.
6. Điều hướng từ hoạt động đến bài, mô hình hoặc Atlat đúng phạm vi.
7. Chạy kiểm tra mã phù hợp, thử trình duyệt khi có môi trường và ghi phạm vi thực tế.
8. Có báo cáo phần đã làm, tồn đọng và mốc để tiếp tục.
