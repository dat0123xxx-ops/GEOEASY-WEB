# Biên tập lớp 12 — 04/12/2026

Đã sửa duy nhất `src/content/grades/grade12.json`.

- 35/35 bài, 102 đề mục chính, 136 nhánh được chuyển sang các ý ngắn trong phần kiến thức chính.
- 728 ý trong body đề mục/nhánh, tối đa 35 từ/ý; tổng số từ phần này giảm từ 39.543 xuống 13.550 (65,7%). Đây là số đo độ dài, không phải thước đo nghiệm thu học thuật.
- Main `body` khớp `inquiryPath.sections[].keyIdeas.join('\n\n')`; các trường summary đồng bộ cùng nội dung để tránh hai nguồn kiến thức khác nhau.
- Giữ thứ tự/nhãn/tiêu đề/ID của mọi đề mục và nhánh. Giữ sourceIds, textbookAlignment; không thay nguồn, MCQ thi, caseStudies, examScopes hoặc baseline.
- Giữ 151 câu ôn, 3–5 câu/bài, bốn lựa chọn/câu. Rút cách diễn đạt 15 prompt; chỉnh cách viết một đáp án đúng cho khớp câu hỏi mới (b31-câu2), không đổi kiến thức/đáp án chữ cái.
- Không sửa 102 câu mở đầu, root đang xử lý chung.

## Hành văn

Đọc mẫu 8-01,9-01,9-05,9-08; học cấu trúc đề mục, từ khoá và mạch nguyên nhân → hệ quả. Không đưa sai sót/khẳng định tuyệt đối của mẫu vào học liệu. Nguồn DOCX là mẫu hành văn, không tự trở thành nguồn kiểm chứng mới.

Dùng ý cốt lõi đã có làm khung, kết hợp kiểm dữ kiện và biên tập thủ công các phần dày hoặc dễ hiểu sai. Đã loại phương án tách tự động số liệu từ câu dài vì có nguy cơ tạo dòng số mất chủ thể; bản cuối dùng câu hoàn chỉnh và điều kiện đủ. Những phần được viết lại kỹ gồm vị trí/lãnh thổ và luật biển, gió mùa, đất feralit, các đai cao, dân số–lao động, đô thị hoá, cơ cấu kinh tế, nông nghiệp, thực hành biểu đồ/báo cáo, rừng, vùng kinh tế và ứng phó khí hậu.

Chuyển ứng dụng thành các bước ngắn thay cho khối văn bản; giữ yêu cầu, dữ kiện giả định và mốc số liệu. Giữ ví dụ và các điều kiện có ích cho suy luận. Các bài thực hành vẫn dạy chọn vấn đề → nguồn → biểu hiện/nguyên nhân/ý nghĩa → kết luận, thay vì chỉ còn một khẩu hiệu.

## Điểm khoa học giữ rõ

- Điểm cực đất liền khác phạm vi biển, đảo; hệ địa giới/vùng trong SGK2026 được gắn với dữ liệu năm2024.
- Lãnh hải12 hải lí; giới hạn ngoàiEEZ tối đa200 hải lí từ đường cơ sở; quyền chủ quyền/quyền tài phán khác chủ quyền. Thềm lục địa không là cột nước phía trên, chồng lấn phải phân định. UNCLOS không tự quyết chủ quyền mọi đảo tranh chấp.
- Gió đông bắc phía nam Bạch Mã chủ yếu là Tín phong; tính mùa phụ thuộc hoàn lưu, biển và địa hình. Đất đỏ vàng không đồng nghĩa giàu mọi dưỡng chất.
- 600–700m/900–1000m là giới hạn trung bình của đai nhiệt đới, có điều kiện theo nơi; không áp cho mọi sườn.
- Dân số trung bình năm2024 khác thời điểm01/04/2024; nhóm tuổi khác lực lượng lao động. Thất nghiệp/thiếu việc làm khác đối tượng và mẫu số.
- Cơ cấuGDP không thiếu phần thuế sản phẩm trừ trợ cấp; giá hiện hành không tự cho tăng trưởng thực; tỉ trọng khác mức tuyệt đối; MW khác kWh/MWh.
- Tổng rừng khác rừng tự nhiên/chất lượng; diện tích trồng mới khác tổng rừng trồng; số cơ sở khác sản lượng.
- Bảng22.2 có chênh dòng tổng33,6 với hai thành phần33,7: giữ và nêu giới hạn, không tự sửa số liệu hay suy cơ cấu chính xác.

## Kiểm tra

Script kiểm JSON so với backup xác nhận:35bài đều đổi kiến thức;102đề mục/136nhánh giữ định danh/tiêu đề/nguồn; các bank ngoài lessons giữ nguyên; mainbody==keyIdeas; mọi ý≤35từ;151review cóA/B/C/D và một đápán hợp lệ;102opening chưa đổi. Kết quả máy: `grade12-checks.json` cùng thư mục.

Không commit/push/deploy hoặc chạy fulltest theo phân công. Chưa có nghiệm thu giáo viên/HS hoặc xác nhận lại toàn bộ SGK; không nâng approval/in_review hoặc tiến độ nghiệm thu dự án. Script trung gian ở workfolder ngoài repository; JSON là sản phẩm cuối.
