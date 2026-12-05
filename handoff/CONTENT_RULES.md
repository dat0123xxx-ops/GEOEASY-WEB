# Chuẩn nội dung GEOEASY

Chuẩn này tổng hợp yêu cầu phục vụ giáo dục đã được người dùng nhắc lại trong quá trình xây dựng dự án.

## Bài học

- Phạm vi dự án là Địa lí lớp 6–12, bộ Kết nối tri thức với cuộc sống. Kiểm tra nguồn ở từng bài trước khi dùng tài liệu của sách khác.
- Lớp 6–9 lấy phần Địa lí trong môn Lịch sử và Địa lí. Hai chủ đề chung lớp 7 đã có trong danh mục và cần được đối chiếu theo phạm vi hiện có.
- Giữ kiến thức cốt lõi, trình tự và các nhánh đề mục SGK. Dùng đoạn ngắn, câu rõ và ví dụ vừa sức.
- Mỗi nội dung cần giải thích được khái niệm, đặc điểm, mối liên hệ hoặc cách đọc dữ kiện mà bài yêu cầu.
- Dữ liệu về diện tích, dân số, kinh tế, địa giới cần thời điểm và phạm vi. Ví dụ lịch sử trong SGK được ghi theo năm của ví dụ.
- Nội dung khoa học dùng kiến thức đã được công bố và nguồn tin cậy. Giới hạn của mô hình giản lược được trình bày trong hoạt động.

## Phần học chính thống nhất — yêu cầu ngày 04/12/2026

- Bỏ bộ chọn Học chi tiết/Ghi nhớ nhanh. Ý trọng tâm được biên tập trực tiếp vào phần học chính, giọng đọc dùng đúng phần đang hiển thị.
- Học cách hành văn từ 35 bài Word người dùng cung cấp: giữ đề mục, câu ngắn, một ý mỗi dòng, nêu khái niệm/đặc điểm/nguyên nhân–hệ quả và ví dụ vừa sức. Mẫu là tham khảo cách viết, không thay nguồn kiểm chứng khoa học.
- Giữ tên, thứ tự các đề mục và nhánh đã đối chiếu. Không rút gọn bằng cách bỏ điều kiện, đơn vị hoặc mốc của số liệu.
- `topic.body` và `inquiryPath.sections.keyIdeas` chứa cùng các ý chính. Nhánh giữ chi tiết thiết yếu theo đúng đề mục. Các trường summary còn lại phục vụ tương thích dữ liệu, không là chế độ học riêng.
- Câu gợi mở cung cấp tình huống ngắn, đủ dữ kiện, hai lựa chọn và một bước suy luận; không yêu cầu nhớ thuật ngữ chưa học. Không tính điểm; trả lời đúng mới mở đề mục, sai được gợi ý/thử lại.
- Câu ôn tập sau bài giữ 3–5 câu, bốn lựa chọn, một đáp án và giải thích. Độ bao phủ kiến thức được giữ khi rút câu chữ, không giảm câu chỉ vì văn bản đã ngắn đi.

## Mạch lý thuyết và phân cấp — 05/12/2026

Viết câu đủ chủ thể và quan hệ; giải thích thuật ngữ trước khi dùng sâu. Giữ từng ý do người biên soạn xác định, không tự chặt ở dấu chấm phẩy hoặc ép35từ; kiểm tra tối đa45từ cho ý lý thuyết để vẫn dễ đọc. Chia nhóm theo nội dung thực sự khi phần đủ dày; phần ngắn không thêm nhãn hình thức.

`readingGroups` ởtopic/subtopic phải flatten đúng body theo thứ tự. Mainbody vẫn đồng nhất keyIdeas; sửa một nguồn phải đồng bộ cả ba. UI vàaudio dùng chung nhóm; nhóm lệch dùng prose hiện tại làm fallback, còn kiểm thử phải báo lỗi. Mục tiêu,trọng tâm,vídụ giữ ý nguyên vẹn; các bước vận dụng có thể chia theo thao tác. Giữ toàn bộ câu hỏi vàcác nguồn/đơnvị/mốc thời gian; thay cách diễn đạt trong kiểm thử khi cần nhưng giữ điều kiện khoa học được kiểm định.

## Bốn lựa chọn và đúng–sai

Mỗi câu bốn lựa chọn có bốn phương án phân biệt, một đáp án đúng và lời giải theo đúng dữ kiện. Phương án nhiễu cần có ý nghĩa học tập.

Cụm đúng–sai có đoạn dẫn hoặc bảng, bốn nhận định và đáp án, giải thích cho từng nhận định. Khi dùng dữ kiện tự đặt, ghi rõ là giả định. Kiểm tra tính đủ dữ kiện và sự thống nhất giữa bảng với lời giải.

Phạm vi giữa kỳ, cuối kỳ được lưu trong `examScopes` của từng khối. Đối chiếu phạm vi được chọn khi tạo đề.

Trong file Word được yêu cầu gạch chân đáp án, gạch chân riêng chữ A, B, C hoặc D của phương án đúng. Chọn định dạng thật của Word khi xuất.

## Minh họa và mô phỏng

Chọn học liệu trả lời trực tiếp một yêu cầu của bài. Dùng lại nguồn bản đồ và mô-đun đã có khi phù hợp.

Đường dẫn `sectionIds` nối minh họa với đề mục SGK. Khi thêm hoạt động, kiểm tra nút quay lại kiến thức và nút luyện tập.

Ghi rõ dữ kiện giả định, thang đo, đơn vị và quy ước của sơ đồ. Với bản đồ, đọc chú giải, hướng và tỉ lệ. Với biểu đồ, đọc cả hai trục, các tháng và cách tính. Với 3D, ghi quy ước hình học và thời gian.

Kiểm tra phản hồi khi chọn sai, khi đúng, khi đổi dữ kiện và khi làm lại. Hỗ trợ bàn phím và đọc màn hình.

## Nguồn và duyệt

Nguồn trong mỗi bank có định danh, tên, đơn vị, đường dẫn nếu có, loại và ghi chú. Gắn sourceIds thực sự hỗ trợ phần đang viết.

Trạng thái `verified_outline` cho biết đề mục đã được đối chiếu theo nguồn ghi trong bài. `partial_outline` và `supplement` cần được đọc cùng ghi chú. Việc nghiệm thu toàn bộ nội dung được đánh giá riêng.

`provisional` là tạm duyệt nội bộ theo dấu phiên bản. `in_review` là chờ duyệt. Minh họa và câu hỏi có trạng thái riêng. Hãy kiểm tra những lớp trạng thái này khi sửa bài.

Mốc ngày 09/11 trong `lessonApprovalBaseline.json` bao phủ 196 phiên bản cũ. Sau đợt lớp 6, 15 bài đã thay đổi và tự trở về `in_review`. Đó là hành vi của cơ chế duyệt.

Ghi một đợt rà soát bằng danh sách bài, nguồn đã đọc, nội dung thay đổi, phép thử và vấn đề còn cần người dùng xem.
