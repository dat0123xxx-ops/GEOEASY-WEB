# QA kiểm thử nội dung lớp 6–7 — C3.1

Ngày 05/12/2026. Phạm vi: 17 file `src/content/grade6*.test.ts` và `grade7*.test.ts` (lớp 6: 8 file/30 test; lớp 7: 9 file/40 test). Chỉ sửa 8 file kiểm thử lớp 7. Không sửa bank, câu hỏi, caseStudies, MCQ, minh hoạ, đơn vị, baseline hoặc trạng thái duyệt; không chạy full suite, commit hay phát hành.

## Kết quả

- Ban đầu: 70 test, 59 đạt, 11 lỗi. Toàn bộ 30 test lớp 6 đạt; không cần đổi test lớp 6. Đã đọc các guard kiến thức trong 17 file và đối chiếu 27 regex mismatch lớp 7 với thân bài/nhánh hiện hành.
- Sau sửa: **70/70 đạt, 0 lỗi, 0 bỏ qua**. Giữ nguyên toàn bộ 70 case kiểm thử; số lệnh assert tăng, không bỏ guard.
- Chạy: `node --import tsx --test src/content/grade6*.test.ts src/content/grade7*.test.ts`.
- Log trước: `qa6-7-initial-tests.log`; log cuối: `qa6-7-tests.log`. `git diff --check` đạt.

## Cách chuyển guard

Các guard lý thuyết tiếp tục đọc `body`/`readingText` (thân bài và nhánh), không dùng nội dung summary cũ hoặc câu hỏi để bù ý thiếu. Hai test lớp 6 đọc body trực tiếp đã chuẩn hoá khoảng trắng; các test còn lại dùng fixture `MAIN_READING_CONTENT`. Guard hiện có về sự tồn tại summary tương thích trong test châu Âu được giữ, không dùng nó kiểm chứng khoa học.

27 regex lỗi là khác cách diễn đạt: thêm chủ thể, liên từ, dấu phẩy, “của”, “tới”, “với”, “bỏ”, hoặc tách câu; không phát hiện thiếu fact khoa học trong các phần được guard.

- Châu Á: giữ năm 2020, 150 người/km², loại trừ cả dân số và diện tích Liên bang Nga, phạm vi/năm/định nghĩa và tránh ghép 44,4 triệu km². Giữ quan hệ mưa–đường đi của gió–địa hình; bổ sung kiểm điều kiện khối khí đủ ẩm nâng lên sườn đón gió.
- Các khu vực châu Á: giữ phạm vi hồ A-ran và lượng nước thực tới hồ; sông thưa, tài nguyên phân bố không đều; I-ran theo SGK, mưa khác theo vị trí/hướng sườn, giảm nhiệt theo độ cao. Ghi đủ chỉ tiêu/năm/phạm vi/đơn vị/cơ sở giá và phân biệt GDP tỉ giá với PPP.
- Châu Phi: giữ mùa mưa và mùa khô, vùng đất khô, phân biệt hoang mạc tự nhiên với hoang mạc hoá; một đợt hạn hán chưa đủ kết luận. Gia tăng tự nhiên vẫn là chênh lệch sinh–chết chưa tính di cư; kiểm riêng hai tỉ suất cùng đơn vị ‰/năm và chia 10 để sang %.
- Khai thác tự nhiên châu Phi và thực hành Nam Phi: giữ rửa trôi khi mất lớp phủ, nguồn nước và phục hồi đồng cỏ; phân biệt ngày sự kiện/ngày viết, tư liệu cùng thời/hồi cứu, thay đổi chính trị không xoá ngay mọi bất bình đẳng.
- Bắc Mĩ: giữ cân đối nhu cầu hệ sinh thái, theo dõi chất lượng nguồn Ngũ Hồ, tác động đất/nước và đánh giá cả vòng đời vật liệu đến xử lí chất thải.
- Đại Dương/Nam Cực: giữ cân đối nước cùng kì cho sinh hoạt/hệ sinh thái/sản xuất; tiết kiệm trên ruộng chưa bảo đảm tổng lượng lấy giảm nếu diện tích tăng. Phân biệt băng lục địa do tuyết nén và băng biển do nước biển đóng băng; kịch bản có điều kiện/thời hạn, xu thế cần chuỗi nhiều năm cùng mùa/vùng/đại lượng/phương pháp.
- Nam Mĩ: giữ lát cắt Pê-ru không đại diện toàn An-đét; thoát hơi nước/tuần hoàn nước và ảnh hưởng của hoàn lưu/biển/địa hình. Giữ 1970–2019, 610 000 km², phần ở Bra-xin và tổng giảm cả giai đoạn; giữ theo dõi đất/nước/loài, người bản địa và cộng đồng khi phục hồi rừng.
- Chủ đề chung: tách động lực kinh tế ra khỏi tri thức/phương tiện/tổ chức làm chuyến đi khả thi; giữ 1492/Ca-ri-bê/cư dân bản địa/không đến Ấn Độ/nhiều chuyến; giữ nông nghiệp, mạng cảng và khác nhau theo nơi/thời kì.

## Phạm vi kết luận

Không có ID cần trả về root để bổ sung fact/điều kiện từ 27 mismatch này. Đây là QA hồi quy tự động và đối chiếu guard với nội dung hiện hành; chưa thay thế nghiệm thu giáo viên hoặc kiểm tra thiết bị. ReadingGroups/UI/teacher contracts thuộc phạm vi root; agent này không sửa hoặc chạy kiểm định giao diện chung.

NGỪNG GHI các test lớp 6–7.
