# Học qua câu hỏi theo đề mục SGK — 02/12/2026

Đã phát hành **v75** tại https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site, source `4f8fde0cd2eb09ac26bcb138cbb2949b68620ea9`. Người dùng yêu cầu biên tập lại kiến thức, giữ cấu trúc bài; tóm gọn ý và thêm ví dụ; có 3–5 câu ôn; câu hỏi trước mỗi phần và trả lời đúng mới mở. Hai điểm đã chốt trực tiếp: chỉ mở khi đúng và chỉ gate theo đề mục chính.

Giữ đủ 196 bài, 543 đề mục chính và 645 nhánh a/b/c theo đúng ID, tên và thứ tự. Mỗi đề mục có 2–4 ý ngắn mới; các nhánh giữ bản tóm tắt v74, giải thích đầy đủ và nguồn. Có 1.551 ý và 196 ví dụ. Các số tự đặt ghi giả định, số liệu SGK giữ năm, phạm vi, hệ giá, đơn vị và điều kiện. Các câu dẫn dắt dùng dự đoán, so sánh, nguyên nhân, nhận ra mâu thuẫn hoặc chọn cách làm; có dữ kiện để suy luận trước khi đọc phần bị khóa.

| Lớp | Bài | Đề mục / câu dẫn dắt | Câu ôn cuối bài | Ý trọng tâm | Ví dụ |
| --- | ---: | ---: | ---: | ---: | ---: |
| 6 | 31 | 75 | 98 | 198 | 31 |
| 7 | 21 | 58 | 83 | 192 | 21 |
| 8 | 14 | 37 | 49 | 128 | 14 |
| 9 | 24 | 76 | 104 | 235 | 24 |
| 10 | 40 | 102 | 136 | 343 | 40 |
| 11 | 31 | 93 | 136 | 251 | 31 |
| 12 | 35 | 102 | 151 | 204 | 35 |

Tổng 1.300 câu mới gồm 543 câu dẫn dắt và 757 câu ôn. Câu ôn được chọn theo tổng số từ của body các đề mục và nhánh, tính bằng khoảng trắng, không tính vận dụng: dưới 600 từ có 3 câu; 600 đến dưới 1.000 có 4 câu; từ 1.000 có 5 câu. Có 83 bài dùng 3 câu, 57 bài dùng 4 câu, 56 bài dùng 5 câu. Các câu ôn phủ đủ mảng chính, có bốn lựa chọn, một đáp án, giải thích và nguồn. Ngân hàng đề giữa kỳ/cuối kỳ 340 MCQ và 56 cụm cũ được giữ riêng.

Trong trang bài, học sinh chọn đáp án rồi bấm “Kiểm tra và mở nội dung”. Chọn sai giữ khóa và hiện gợi ý; chọn đúng mở riêng đề mục đó và hiện giải thích. Chưa đúng thì không có nội dung chi tiết, ý chính, ví dụ hoặc đáp án được tô đúng trong DOM. Các nhánh không có cổng riêng; bấm nhánh còn khóa trong mục lục đưa về câu hỏi của đề mục. Sau khi mở hết các đề mục chính, phần tổng hợp, công cụ, vận dụng và ôn cuối bài được mở. Nguồn và mục tiêu vẫn xem được.

Mặc định mới là bản học ngắn; có thể chuyển Học chi tiết sau khi mở. Đổi cách đọc không bỏ qua khóa. Điểm mở lưu ở geoeasy_inquiry_progress_v1, gắn lessonId và revision; dữ liệu đúng của phiên bản khác không mở bản mới. Chế độ đọc mới dùng khóa riêng, giữ thiết lập cũ. Bộ ôn mới lưu kết quả dưới lessonId:review:revision, không ghi đè kết quả ôn v74. Khi Storage không ghi được, giữ tạm trong trang và thông báo; câu trả lời đúng vẫn mở nội dung. Đây là tiến độ mở/đọc, không là chứng nhận thành thạo.

Kiểm tra đã chạy: 456 kiểm thử đạt, 0 lỗi; typecheck và build đạt. Bốn test mới kiểm bảo toàn toàn bộ dữ liệu v74, cấu trúc/nội dung câu hỏi, lưu mở khóa và tương tác thực bằng React/ref fixture. 784 trạng thái SSR (196 bài × khóa/đã mở × hai chế độ) giữ đầy đủ mục lục/ID, ẩn đúng nội dung khi khóa và hiện đúng nội dung khi mở. Kiểm được sai/đúng, đề mục bên cạnh, đổi chế độ, khôi phục, đổi revision, tiêu điểm, dữ liệu hỏng và Storage lỗi; kiểm nguyên bản bảy bank sau khi bỏ riêng trường mới, 357 file khác không đổi. Giữ fixtures lịch sử và thêm fixture mới. Các kiểm này chưa thay phép thử trình duyệt, thiết bị, đọc màn hình thực tế hoặc đo hiệu quả học tập.

Kiểm chéo lớp 7 phát hiện và sửa bốn câu có nhiễu yếu hoặc đại từ thiếu đối tượng; đã được đọc lại xác nhận. Hồi quy phát hiện bản ngắn L6 B1 thiếu quy ước vĩ độ trước, kinh độ sau; đã bổ sung và giữ guard học thuật. Kiểm đếm hai câu ôn cũ ở bài này được cập nhật thành ba theo yêu cầu mới. Giữ các giới hạn nguồn gốc: L11 B20 có nhãn năm chưa thống nhất, B25 chưa rõ cách đo FDI/ODA, B29 có bản đồ lịch sử; L12 B22 tổng lữ hành 33,6 khác tổng hai số làm tròn 33,7. Câu hỏi không suy kết quả thiếu căn cứ từ các điểm này. Báo cáo từng lớp nằm trong evidence.

Đây là biên tập và tự rà dựa trên body/nguồn đã gắn, chưa đối chiếu mới toàn bộ SGK in hoặc mọi nguồn ngoài và chưa giáo viên duyệt. 196 bài vẫn in_review, 0 provisional; baseline học thuật, mô hình, toán học, GLB và calibration unverified giữ nguyên.

[Bộ đối chiếu 196 bài/câu hỏi](SOCRATIC_LESSONS_REVIEW_2026-12-02.html) dành cho người soạn/duyệt, có đáp án. [Phiếu U110 hiện hành cho 21 bài pilot](U110_TEACHER_REVIEW_INQUIRY_2026-12-02.csv) gắn revision/hash và bản phát hành. Phiếu v73/v74 và bài làm trước–sau cũ giữ nguyên, không chuyển quyết định sang bản mới. Chưa có nghiệm thu giáo viên/thiết bị hay kết quả học sinh mới. Tiến độ mở rộng vẫn 22/24 = 91,7%; U69 đã nghiệm thu, V1 chưa chốt và hạn 03/12/2026 giữ nguyên. Tiếp theo là nhận bằng chứng U109/U110 đúng phiên bản, sửa lỗi được ghi nhận và nghiệm thu.
