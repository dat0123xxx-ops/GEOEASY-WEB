> Hồ sơ đề xuất trước tích hợp. Nội dung cuối đã được áp dụng trong `src/content/grades/grade9.json`; kết quả hồi quy chung nằm tại `tests.txt` và `core-audit.json` cùng thư mục.

# Tự rà đề xuất kiến thức cốt lõi lớp 9 — 01/12/2026

Đã đọc và đối chiếu toàn bộ **24 mục, 76 đề mục, 114 nhánh** trong `src/content/grades/grade9.json`, gồm nội dung chi tiết, tóm tắt, mục tiêu, vận dụng và ghi chú đối chiếu. Đã đọc `AGENTS.md`, `handoff/CONTENT_RULES.md` và bốn bộ kiểm thử `grade9OpeningReview`, `grade9AgricultureIndustryReview`, `grade9ServicesRegionsReview`, `grade9CommonTopicsReview`, cùng các ràng buộc cấu trúc liên quan.

Bản đề xuất: `grade9-proposal.json`. Có **99 ý cốt lõi**, mỗi mục 4–5 ý, và **190 tóm tắt** theo đủ thứ tự gốc. Các ý nêu kiến thức, đặc điểm, quan hệ nhân quả, phân bố hoặc quy trình thực hành cụ thể. Đã sửa lời ghi chú thành câu đọc được, thay phần lớn dấu gạch chéo bằng từ nối và bổ sung chủ ngữ, tên vùng, đơn vị cần thiết.

- Tóm tắt giảm từ **33,479 xuống 32,880 ký tự**, khoảng **1,79%**. Không ép rút ngắn các điều kiện quan trọng; bản cũ vốn đã ngắn. Ý cốt lõi tăng từ 7.837 lên 11.314 ký tự để bao phủ kiến thức cụ thể thay các lời nhắc chung, nên đây không phải mức giảm tổng dung lượng lý thuyết tương ứng.
- **188/190 tóm tắt có 1–2 câu**. Hai mục pháp lí `geo9-b21-sgk-1` và `geo9-chude-88-sgk-1` giữ 3 câu để tách chiều rộng, phân định và các quyền cho dễ đọc.
- Giữ đủ nhiệm vụ, dữ liệu cần dùng, trình tự và tiêu chí báo cáo của các bài thực hành. Bảng thu nhập vẫn ghi đầu người một tháng, giá hiện hành, nghìn đồng, năm 2010/2024; ví dụ vận tải 20 tấn vẫn ghi giả định, đơn vị và phạm vi khâu được xét.

Điểm cần giữ khi áp dụng:

- B1 giữ tỉ số giới tính dân số **96,4 năm 1999 → 99,6 năm 2024, nam/100 nữ**, phân biệt với tỉ trọng nam và tỉ số khi sinh. B4 giữ cảnh báo **địa giới khác; chưa quy đổi**. Ba phép đối chiếu chuỗi của guard đều đạt trên proposal.
- Giữ phạm vi, tên địa phương và khung vùng của SGK đang dùng, kể cả sắp xếp 2025, trong khi số liệu/bản đồ có mốc riêng, chủ yếu 2024. B16 gồm cả Duyên hải Nam Trung Bộ và Tây Nguyên; B88 là học liệu bổ trợ, không đổi thành Chủ đề chung 3.
- B15, B20 và Chủ đề 87 giữ quan trắc khác kịch bản, giảm nhẹ khác thích ứng, nhiều nhân tố ngoài khí hậu và giới hạn của một sự kiện. Các tóm tắt rừng, thuỷ sản, công nghiệp giữ phân biệt diện tích/chất lượng, khai thác/nuôi trồng, công suất/điện năng, tỉ trọng/giá trị.
- B21/B88 ghi rõ **200 hải lí từ đường cơ sở**, không cộng nối 12 + 12 + 200; thềm lục địa là **đáy và lòng đất dưới đáy biển**. Chủ quyền khác quyền chủ quyền, quyền tài phán; sơ đồ không xác lập phân định nơi chồng lấn.

Kiểm tra đã làm: schema và 24 mã bài; đủ 76 ID đề mục, 114 tên nhánh và thứ tự; 4–5 ý mỗi mục; mọi chuỗi tóm tắt có nội dung; ba guard tóm tắt; rà số, năm, đơn vị, phạm vi với body gốc; không có token số mới ngoài nội dung gốc. Chỉ viết proposal và báo cáo trong thư mục work. Không sửa `src`, tài liệu dự án, kiểm thử, Git hay Sites; không chạy lại kiểm thử ứng dụng vì chưa áp dụng nội dung vào ứng dụng.

Giới hạn: đây là biên tập và tự rà theo bản nguồn hiện có, chưa kiểm chứng lại ảnh SGK hay số liệu bên ngoài, chưa có xác nhận giáo viên. `body`, `objectives`, `application`, `sourceIds`, `studyGuide`, ngân hàng câu hỏi và trạng thái duyệt đều nằm ngoài đề xuất thay đổi.

Dấu nguồn `grade9.json` (SHA-256): `c875191c071a2b1835885d34842b7ba92708c339dd56e86f01276c7937368da4`.
