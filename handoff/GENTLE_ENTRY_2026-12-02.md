# Khởi động có gợi mở — 02/12/2026

Người dùng cho biết học sinh có nền tảng yếu, không đồng đều; yêu cầu điều chỉnh mức độ câu hỏi đầu bài. Đã phát hành v77, source `5c7b8658e5199cb658ede16da58e4418e55a77a7`. Giữ lựa chọn trước đây: chỉ khi học sinh tự chọn và kiểm tra đúng mới mở từng đề mục chính.

## Thay đổi cho người học

- **543 câu ở 196 bài** đều có “Đọc gợi mở” trước câu hỏi: tình huống và thông tin cần thiết, lấy từ nội dung/căn cứ đã gắn trong bài. Bước mở khóa là nhận biết từ dữ kiện có sẵn, không yêu cầu nhớ kiến thức chưa học.
- Tách tình huống khỏi phần hỏi ở 539 câu; viết lại sâu 77 câu, thay phương án ở 59 câu. Phần hỏi dài nhất 28 từ, đoạn gợi mở dài nhất 63 từ, đếm theo khoảng trắng. Giữ bốn lựa chọn, một đáp án đúng; phương án nhiễu của các câu được viết lại nhắm tới nhầm lẫn gần với nội dung.
- Các ví dụ tính toán được sửa theo hướng cho kết quả sẵn và hỏi đọc/nhận biết: giờ UTC đã cho hai giờ; mật độ đã cho số người/km²; nhiệt độ đỉnh núi đã tính sẵn. Câu có thuật ngữ nền như HDI, GDP/GNI hoặc loại vốn có giải nghĩa đi kèm.
- Có **Em cần gợi ý** ngay trước lần trả lời đầu. Sau lần chưa đúng đầu tiên, gợi ý mở tự động. Sau hai lần chưa đúng, giải thích và lựa chọn phù hợp hiện để học sinh đối chiếu; không tự chọn hộ hoặc tự mở phần học. Không chấm điểm hay trừ điểm câu khởi động; số lần thử chỉ ở trạng thái component, không tạo hồ sơ năng lực.
- Học sinh khá có thể trả lời ngay. Các em cần hỗ trợ có thể đọc/gợi ý/thử lại; không hiển thị nhãn phân loại trình độ hoặc suy kết quả này thành mức độ thành thạo.

## Phạm vi được giữ

Giữ nguyên đề mục/thứ tự/ID, 1.551 ý trọng tâm, 196 ví dụ, nội dung chi tiết, các nhánh và nguồn. **757 câu ôn cuối bài** (3–5 câu/bài) và ngân hàng 340 MCQ/56 cụm giữ nguyên toàn bộ. Các câu ôn xuất hiện sau khi các đề mục được mở, phục vụ ôn sau học. Cả 543 mã câu mở khóa, chữ đáp án và sourceIds giữ nguyên, nhưng lesson revision đổi theo nội dung mới.

Không đổi schema/implementation Storage, timer giáo viên v76/đồng hồ làm đề, mô hình/animation, GLB, hiệu chuẩn hoặc baseline duyệt. **378 file ứng dụng/tài nguyên cũ khác không đổi**. Dữ liệu lưu cũ không bị xóa hàng loạt; dấu mở khóa chỉ hợp lệ với revision đã học, nên bài chỉnh sửa cần trả lời lại theo revision mới. Kết quả ôn cũ vẫn ở khóa phiên bản cũ, không gán thành kết quả bản mới.

## Kiểm chứng và giới hạn

**464 kiểm thử đạt, 0 lỗi; typecheck và production build đạt** từ source sạch. Hai kiểm thử mới bảo vệ toàn bộ dữ liệu ngoài câu mở khóa, kiểm gợi mở ngắn cho 543 câu và luồng xin gợi ý/trả lời sai nhiều lần. Kiểm React với LessonEngine xác nhận hướng dẫn sau hai lần sai không mở kiến thức, phần tổng hợp hoặc câu ôn; chỉ đúng và kiểm tra mới lưu mở khóa. Giữ kiểm đổi chế độ đọc, từng đề mục độc lập và revision.

**784 trạng thái SSR** (196 bài, hai chế độ, khóa/mở) đạt: gợi mở trước câu hỏi, tên/ID/đích mục lục đầy đủ, nội dung khóa đúng phạm vi. Archive **102 file** đối chiếu đủ hash; ba ngân sách mã artifact đạt (xem production-graph/checks). Đây là kiểm nội bộ/CPU/SSR, chưa là phép thử layout, reader hay thiết bị thật; chưa đo độ khó hoặc hiệu quả học tập trên học sinh. Biên tập dựa trên nội dung và nguồn đã gắn, không tuyên bố vừa đối chiếu mới toàn bộ SGK bên ngoài.

## Bộ đối chiếu hiện hành

`GENTLE_ENTRY_REVIEW_2026-12-02.html` chứa 196 bài với gợi mở/câu hỏi/phương án/gợi ý, kiến thức, nguồn và revision/hash. `U110_TEACHER_REVIEW_GENTLE_ENTRY_2026-12-02.csv` có 21 dòng pilot chờ duyệt, đúng source và revision mới. Bộ v73/v74/v75 giữ nguyên dưới tên cũ; không chuyển quyết định của revision khác sang bản mới.

Đây là tinh chỉnh riêng, không gán U mới hoặc tự chốt nghiệm thu: U69 accepted; U109/U110 giữ 22/24=91,7%, 48 ca thiết bị và bằng chứng giáo viên/học sinh còn chờ; 196 bài in_review, calibration unverified, V1 chưa chốt và mốc03/12 giữ nguyên.
