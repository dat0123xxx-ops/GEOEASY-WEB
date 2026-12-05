# C3.1 — biên tập phần đọc lớp 9

Trạng thái: **NGỪNG GHI**. Chỉ ghi `src/content/grades/grade9.json`; không ghi bank lớp khác, mã ứng dụng, kiểm thử hoặc hồ sơ chung. Root phụ trách QA tích hợp và phát hành.

## Phạm vi đã đọc và kết quả

- Đã đọc đủ **24 bài/học liệu, 76 đề mục, 114 nhánh**, gồm các bài 1–21, chủ đề đô thị, chủ đề hai châu thổ và học liệu bổ trợ biển đảo.
- Đã biên tập **185/190 thân phần**; 5 phần vốn rõ được giữ nguyên. Nội dung chính có **815 ý**, tất cả không quá **45 từ/ý**. Đã rà, làm mạch lạc overview và toàn bộ takeaways; không thay các bài tập vận dụng hoặc câu hỏi.
- Đã thêm `readingGroups` tại **103 phần từ 4 ý trở lên**, tổng **227 nhóm**, mỗi phần có 2–4 nhóm, mỗi nhóm có ít nhất 2 ý. Tiêu đề dài 3–9 từ, theo nội dung từng phần.
- Đã tận dụng 163 bản soạn lớp 9 từ `edit-grades8-9.py` bằng cách đọc AST và lấy các lời gọi có đối số lớp 9. Không chạy script cũ, không gọi lệnh lớp 8. Sau đó hoàn thiện các chủ đề cuối và các câu còn rút gọn trong bản nháp.

## Điểm biên tập chính

- Câu có chủ thể rõ, giải thích từ điều kiện tới hoạt động, tác động hoặc cách sử dụng dữ liệu. Chẳng hạn, “Cần vốn, công nghệ, lao động có kĩ năng…” được viết thành “Sản xuất điện tử, máy vi tính cần vốn, công nghệ, lao động có kĩ năng, hạ tầng và chuỗi cung ứng.”
- Các liệt kê điện tín được chuyển thành câu. Chẳng hạn, “Gốm Bát Tràng, đúc đồng Đại Bái, thêu ren Văn Lâm.” trở thành “Nghề truyền thống tiêu biểu gồm làm gốm Bát Tràng, đúc đồng Đại Bái và thêu ren Văn Lâm.”
- Các chủ đề dài được phân cấp theo lập luận: đô thị công nghiệp theo động lực, không gian, số liệu và sức ép; hai châu thổ theo di sản, bằng chứng khí hậu, tác động và giải pháp; học liệu biển theo vùng và chế độ quyền.
- Phân biệt quy mô và tỉ lệ, phần trăm và điểm phần trăm, công suất và điện năng, diện tích hiện có và trồng mới, tổng và thành phần, giá hiện hành và sức mua; làm rõ điều kiện thống kê thất nghiệp, thiếu việc làm.
- Giữ số liệu, đơn vị, mốc SGK 2024, địa giới và phạm vi của SGK 2026. Việc bỏ lần nhắc lặp “92,7%” trong câu phủ định ở B16 không làm mất dữ kiện: đoạn vẫn giữ 678,6 nghìn ha, 92,7% và giải thích mẫu số là diện tích cà phê cả nước.
- Giữ giới hạn khoa học: quan trắc khác kịch bản; một sự kiện chưa đủ quy kết khí hậu; mặn/ngập còn phụ thuộc lưu vực, triều, sụt lún và công trình; hiệu quả kinh tế cần đủ chi phí; phục hồi rừng cần chất lượng, chức năng; vùng biển có chế độ pháp lí khác nhau.

## Kiểm tra đã đạt

`validate-grade9.py` so sánh trực tiếp với `before/grade9.json`, kết quả lưu trong `grade9-validation.json`:

- JSON hợp lệ; 24 bài, 76 đề mục, 114 nhánh và thứ tự được giữ.
- Bản sao loại đúng các trường được phép biên tập còn lại **giống hoàn toàn** bản backup. Do đó toàn bộ nguồn, ID, tên/nhãn/thứ tự SGK, `textbookAlignment`, các câu hỏi/lựa chọn/đáp án/hint/preparation, `selfChecks.prompt`, `application`, `studyGuide`, `mcq`, `caseStudies`, `examScopes` được giữ nguyên.
- Mọi `topic.body` bằng `inquiryPath.sections[sectionId].keyIdeas.join('\n\n')`.
- Mọi `readingGroups.flatMap(g => g.points)` đúng thứ tự và bằng các đoạn body; không có nhóm rỗng, nhóm một ý hoặc phần từ 4 ý thiếu nhóm.
- Không có ý body, overview hoặc takeaway quá 45 từ; mọi tiêu đề nhóm đạt 3–9 từ.
- **17/17 kiểm thử lớp 9 đạt** qua bốn file `grade9OpeningReview`, `grade9AgricultureIndustryReview`, `grade9ServicesRegionsReview`, `grade9CommonTopicsReview`. Không sửa kiểm thử.

## Giới hạn và bước tiếp theo

Đây là rà soát diễn đạt, phân cấp và kiểm tra tính toàn vẹn theo dữ liệu/nguồn hiện có, chưa phải nghiệm thu giáo viên, học sinh hoặc thiết bị. Không thay trạng thái duyệt học thuật. Chưa phát sinh mâu thuẫn học thuật cụ thể cần thay nguồn trong phạm vi lần rà này; việc duyệt với bản SGK đang dùng tiếp tục thuộc quy trình nghiệm thu của root/chủ sở hữu.

Các tệp làm việc: `finish-grade9.py`, `grade9-candidate.json`, `grade9-candidate-reading.txt`, `validate-grade9.py`, `grade9-validation.json`. Script hoàn thiện chỉ có một đường ghi nguồn là `grade9.json`, khi gọi với `--apply`.
