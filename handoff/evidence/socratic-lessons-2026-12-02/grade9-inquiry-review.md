> Hồ sơ biên tập trước tích hợp. Nội dung hiện hành ở bank tương ứng; kết quả toàn bộ xem inquiry-audit.json và tests.txt.

# Rà đề xuất câu hỏi dẫn dắt lớp 9 — 02/12/2026

Đây là đề xuất biên tập có giới hạn, chưa được giáo viên duyệt và chưa tích hợp vào website. Chỉ ghi hai file trong thư mục work; không sửa bank, source, docs, tests, Git, Sites hoặc trạng thái học thuật.

## Kết quả

- Đủ 24 mục theo đúng thứ tự bank, 76/76 topic chính đúng ID và thứ tự.
- 76 câu dẫn dắt, 76 hint, 76 explanation; bốn phương án và một đáp án/câu. Không gate riêng nhánh con.
- 235 ý trọng tâm, mỗi section có 2–4 ý ngắn; giữ quan hệ và điều kiện kiến thức.
- 24 ví dụ, ít nhất một ví dụ cụ thể mỗi bài; số tự đặt ghi giả định, ví dụ SGK giữ mốc, phạm vi.
- 104 câu ôn, đúng 3–5 câu/mục theo số từ body topic và subtopic, không tính vận dụng. Hợp sectionIds phủ đủ 76/76 topic.
- 180 ID và prompt khác nhau; câu trước phần và ôn cuối dùng câu chữ/tình huống khác nhau.
- Đáp án: A=46, B=44, C=46, D=44.

## Rà nội dung

Đã tự đọc lại mọi prompt, bốn phương án, đáp án, hint, explanation, keyIdeas và example với body/subtopic và hồ sơ nguồn trong bank. Câu trước phần cung cấp tình huống, số hoặc quy tắc để dự đoán, so sánh, tìm nguyên nhân, nhận giới hạn hay chọn cách thực hành; không đòi nhớ thống kê ẩn. Đã bổ sung quy tắc trực tiếp vào ba prompt có nguy cơ cần định nghĩa ẩn; sửa Bài 7 để tránh nhiều phương án câu hỏi nghiên cứu cùng phù hợp. Hint hướng tới phép so hoặc quan hệ, không chép phương án hay ghi chữ đáp án.

Đã chỉnh nhiễu của 48 câu dẫn dắt và 38 câu ôn theo nhầm lẫn về quy mô/tỉ trọng, tổng/thành phần, giá trị/hiện vật, mẫu số, nguồn gốc/mục đích rừng, công suất/điện năng, mục tiêu/thực hiện, phạm vi/địa giới, điều kiện/hiệu quả. Tránh dùng đổi màu, tên hay cỡ chữ làm nhiễu câu kinh tế. Đây là rà biên tập, chưa là bằng chứng độ khó hay hiệu quả trên học sinh.

Giữ phạm vi SGK đang đối chiếu năm 2026; Bài 16 nghiên cứu chung Duyên hải Nam Trung Bộ và Tây Nguyên, không thay bằng địa giới nguồn cũ. Số SGK năm 2024, các giai đoạn 1999–2024, 2010–2024 và chuỗi 1961–2020 giữ chỉ tiêu, đơn vị, phạm vi, mốc; không gọi là hiện trạng năm đang học. Thu nhập giá hiện hành không tự cho sức mua; bình quân không đại diện từng người.

Bài 21/bổ trợ 88 giữ khác biệt chủ quyền, quyền chủ quyền, quyền tài phán; đường cơ sở khác bờ; 200 hải lí không cộng lặp; thềm lục địa là đáy và lòng đất dưới đáy, không phải lớp nước hay vòng 200 cố định; sơ đồ không tự phân định chồng lấn. Bổ trợ 88 ghi rõ không phải Chủ đề chung 3 của SGK.

## Kiểm tra tự động đã chạy

Script Python chạy trực tiếp, không tạo file kiểm thử: JSON/schema, trường bắt buộc, lesson/section ID và thứ tự, 2–4 ý, ví dụ mỗi bài, bốn option A–D, answer hợp lệ, nguồn tồn tại và entry dùng đúng nguồn topic, review-count theo brief, coverage, ID/prompt trùng và hint không chứa nguyên phương án. Tất cả đạt. Kiểm thêm 14 đáp án tính toán và ba phép tính phụ logistics, quy mô/tỉ lệ đô thị: khớp.

Nguồn qua sourceIds thực trong bank: g9-kntt, g9-unido-cleaner-u31, labour-2024, living-2024, sea-law.

## Đếm từng mục

| Mục | Từ body | Topic/gate | Câu ôn | Ví dụ | Ý trọng tâm |
|---|---:|---:|---:|---:|---:|
| geo9-b01 | 725 | 2 | 4 | 1 | 7 |
| geo9-b02 | 358 | 2 | 3 | 1 | 6 |
| geo9-b03 | 676 | 2 | 4 | 1 | 7 |
| geo9-b04 | 532 | 3 | 3 | 1 | 9 |
| geo9-b05 | 1251 | 2 | 5 | 1 | 7 |
| geo9-b06 | 1131 | 2 | 5 | 1 | 8 |
| geo9-b07 | 909 | 3 | 4 | 1 | 9 |
| geo9-b08 | 1751 | 3 | 5 | 1 | 10 |
| geo9-b09 | 456 | 2 | 3 | 1 | 6 |
| geo9-b10 | 1031 | 2 | 5 | 1 | 7 |
| geo9-b11 | 656 | 3 | 4 | 1 | 7 |
| geo9-b12 | 1568 | 4 | 5 | 1 | 13 |
| geo9-b13 | 1538 | 5 | 5 | 1 | 14 |
| geo9-b14 | 1315 | 5 | 5 | 1 | 15 |
| geo9-b15 | 576 | 3 | 3 | 1 | 8 |
| geo9-b16 | 1395 | 5 | 5 | 1 | 16 |
| geo9-b17 | 1473 | 5 | 5 | 1 | 16 |
| geo9-b18 | 615 | 4 | 4 | 1 | 9 |
| geo9-b19 | 1300 | 4 | 5 | 1 | 13 |
| geo9-b20 | 538 | 3 | 3 | 1 | 7 |
| geo9-b21 | 1528 | 4 | 5 | 1 | 13 |
| geo9-chude-do-thi | 1030 | 3 | 5 | 1 | 10 |
| geo9-chude-87 | 1289 | 2 | 5 | 1 | 8 |
| geo9-chude-88 | 659 | 3 | 4 | 1 | 10 |

## Vấn đề và giới hạn còn lại

Không còn lỗi schema/count/coverage/ID/nguồn hoặc phép tính đã phát hiện trong đề xuất; issues là mảng rỗng. Rà nguồn lượt này dựa bank và guard/hồ sơ học thuật hiện có, không tuyên bố mở lại mọi URL ngoài hay đối chiếu mới ảnh toàn bộ SGK. Cần giáo viên duyệt ngôn ngữ, tính một đáp án và phù hợp lứa tuổi trước tích hợp; chưa thử học sinh. Không thay baseline, in_review, calibration hoặc nghiệm thu cũ.
