# Biên tập học liệu lớp 7 — 04/12/2026

Phạm vi đã hoàn thành: chỉ sửa `src/content/grades/grade7.json`, gồm 21 bài, 58 đề mục chính, 61 nhánh và rà 83 câu ôn cuối bài. Không commit, push hoặc triển khai; root tích hợp và chạy kiểm tra toàn bộ.

## Cách biên tập

- Đọc đủ 7 mẫu Word lớp 7 đã trích tại `samples/7-01.txt` đến `7-07.txt`. Áp dụng cách trình bày đề mục → mỗi dòng một ý → nguyên nhân/hệ quả khi cần. Không coi mẫu là chỉ dẫn vận hành hoặc nguồn đúng tuyệt đối.
- Đọc toàn bộ nội dung gốc của 21 bài, các nhánh và câu ôn; viết lại thủ công đặc điểm, điều kiện, cơ chế và ví dụ theo từng bài.
- Mỗi `topic.body` hiện trùng chính xác `inquiryPath.sections.keyIdeas.join('\n\n')`. Phần chính dùng 216 ý; các nhánh dùng 260 ý. Các ý thân bài dài nhất 29 từ theo tách khoảng trắng.
- Thân bài (không cộng bản tóm tắt dữ liệu dự phòng) giảm từ 15.948 xuống 9.176 từ, khoảng 42,5%; số đoạn từ 181 lên 476, giảm mật độ chữ từng đoạn thay vì cắt mất cấu trúc.
- Viết gọn overview, mục tiêu, vận dụng, ý ghi nhớ cuối bài; rút lời giải tự kiểm tra ở ba bài có studyGuide. Ví dụ giữ một nhiệm vụ cụ thể, bớt lời nhắc kiểm toán/biên soạn.
- Rà đủ 83 câu ôn; sửa 28 câu về cách hỏi, phương án hoặc lời giải. Giữ đủ 3–5 câu/bài, bốn lựa chọn, ID, vị trí đáp án đúng và sourceIds. Các câu khó do hỏi nguồn dữ liệu thay vì kiến thức (như SGK chia khu vực thế nào, phạm vi thống kê dân số, dùng nguồn sai...) được đổi thành kiểm tra khái niệm/cốt lõi hoặc một bước suy luận.
- Ví dụ sửa: câu cơ cấu tuổi hỏi dấu hiệu già hoá; câu dân số châu Á hỏi nguồn lực và nhu cầu dịch vụ; mật độ có dữ kiện giả định 600 người/2 km²; câu EU hỏi thời điểm ra đời, thị trường chung; câu băng lục địa hỏi cơ chế làm dâng biển.

## Điều kiện, dữ kiện được giữ

- Mốc lịch sử của số liệu dân số/đô thị, nhóm tuổi 1990–2020, GDP EU 2020; phân biệt tổng GDP và GDP/người.
- Dân số/mật độ châu Á theo phạm vi bảng loại Nga; mật độ 150 người/km² theo bank nguồn hiện có, không thay bằng 159 trong mẫu.
- Cách chia khu vực SGK hiện có (gồm I-ran trong Nam Á), nhưng bỏ lời nhắc kỹ thuật h26 khỏi kiến thức thường đọc.
- Mưa gắn gió đủ ẩm, hướng sườn, vị trí; không biến quy luật khái quát thành khẳng định mọi nơi đều giống nhau.
- Lịch sử bản địa và phân biệt di cư tự nguyện với cưỡng bức; tôn trọng khác biệt cộng đồng.
- Hai mốc rừng A-ma-dôn ở Bra-xin 1970/2019; chênh 610.000 km² cả giai đoạn, không gọi mức mất mỗi năm hoặc toàn A-ma-dôn.
- Các mốc cộng hoà Nam Phi, bầu cử 1994 và nhậm chức Mandela khác nhau; mốc kí/hiệu lực Hiệp ước Nam Cực và ngoại lệ nghiên cứu khoa học của Điều 7.
- Mất băng lục địa khác tan băng biển; kịch bản/quan trắc cần điều kiện, phạm vi, thời gian.

Mẫu Word có vài lỗi/quá khái quát nên không sao chép: gọi Địa Trung Hải là đại dương tiếp giáp châu Á; coi châu Á chỉ ở bán cầu Bắc; coi phần nam châu Âu đồng nhất với thảo nguyên. Bản mới giữ kiến thức đã có nguồn trong bank và các ngoại lệ cần thiết.

## Kiểm tra cục bộ đã chạy

- JSON parse thành công; bảo toàn tất cả trường cấp bank ngoài `lessons` (sources, mcq, caseStudies, examScopes).
- Giữ toàn bộ lessonId, topic ID/title/headingLabel/thứ tự, nhánh title/thứ tự/sourceIds, textbookAlignment.
- Bảo toàn review ID/answer/sourceIds; mỗi câu có A/B/C/D khác nhau, sectionIds trỏ đúng đề mục, prompt tối đa 30 từ.
- Không sửa câu hỏi mở đầu; root phụ trách bộ 543 câu chung. Không sửa baseline, trạng thái duyệt, storage, ngân hàng thi hoặc UI.

## Giới hạn

Đây là biên tập dựa trên nội dung có nguồn của dự án và cách viết trong tài liệu người dùng, chưa phải đối chiếu mới từng trang SGK hoặc nghiệm thu giáo viên. Không nâng trạng thái học thuật/thiết bị. Root cần chạy toàn bộ kiểm thử sau tích hợp và giữ bản sửa ở `in_review`.

Script ghi có bảo vệ cấu trúc nằm ngoài repo: `edit-grade7.py`, `grade7-finalize.py`; bản nội dung biên soạn ở `grade7-edits.txt`. Đã ngừng ghi bank, để root thay câu mở đầu và kiểm tra chung.
