> Hồ sơ đề xuất trước tích hợp. Nội dung cuối đã được áp dụng trong `src/content/grades/grade12.json`; kết quả hồi quy chung nằm tại `tests.txt` và `core-audit.json` cùng thư mục.

# Rà kiến thức cốt lõi lớp 12

Hoàn tất ngày 01/12/2026, tiếp nối bản lưu 26/11. Đây là đề xuất biên tập ngoài mã nguồn, chưa áp dụng và không phải phê duyệt giáo viên.

- Đề xuất: `grade12-proposal.json`, đủ **35 bài, 102 topic, 136 subtopic, 238 summary và 151 takeaway**; mỗi bài có 3–5 ý riêng biệt.
- Đã đọc mọi body topic/subtopic, summary và takeaway của Bài 1–35 trong `src/content/grades/grade12.json`; tự đối chiếu từng câu đề xuất với nội dung tương ứng và các nhánh con khi viết summary khái quát.
- Đã đọc `AGENTS.md`, `handoff/CONTENT_RULES.md`; không thêm số liệu hay địa danh từ nguồn ngoài. Các số liệu là dữ kiện đã có trong body, không coi số liệu 2024 của SGK 2026 là hiện trạng năm 2026.
- Chỉ ghi các tệp trong thư mục work. Không sửa source, tài liệu dự án, kiểm thử, fixture, Git hoặc Site.

## Hướng biên tập

Takeaway nêu khái niệm, đặc điểm, phân bố, cơ chế và hướng phát triển của các mảng chính; lời nhắc kiểm nguồn chỉ giữ khi chính là kĩ năng của bài thực hành. Summary thường 1–2 câu, bảo toàn điều kiện và quan hệ địa lí–kinh tế; bài thực hành giữ nhiệm vụ, quy trình và sản phẩm. Đã viết đầy đủ “vùng đặc quyền kinh tế” và bỏ lối liệt kê bằng nhiều dấu gạch chéo, giữ dấu chia trong công thức và đơn vị.

Tổng summary là 55,141 kí tự so với 181,470 kí tự body (khoảng 30.4%). Summary cũ có 46,549 kí tự: bản đề xuất dài hơn vì thay một số chỉ dẫn chung bằng kiến thức cụ thể; không khẳng định từng summary đều ngắn hơn bản nhanh cũ. Nội dung chi tiết vẫn được giữ nguyên.

## Kết quả kiểm tra

- Kiểm schema, đủ bài, thứ tự, lessonId/topic ID, tiêu đề subtopic, 3–5 takeaway không trùng và độ dài tối thiểu: đạt.
- Trộn đề xuất vào bản sao trong bộ nhớ rồi loại riêng takeaway/summary: toàn bộ phần còn lại bằng dữ liệu nguồn, gồm body, tiêu đề/headingLabel, mục tiêu, vận dụng, sourceIds, studyGuide, ngân hàng, examScopes và trạng thái căn chỉnh. Không ghi bản trộn ra source.
- Đối chiếu guard từ `grade12OpeningLearning.test.ts`, `grade12IndustryRegionsLearning.test.ts`, `grade12ClosingLearning.test.ts`, `lessonData.test.ts`, `coreKnowledge.test.ts`, `gradeContentLoading.test.ts`, `u100u104LessonGuide.test.ts`, `waterLessonGuide.test.ts` và phần giữ cấu trúc của `u108Transfer.test.ts`.
- Kiểm cục bộ trực tiếp trên bản trộn: cụm guard thềm lục địa; 200 hải lí từ đường cơ sở; không suy mọi nơi tới 350; Tín phong khác gió mùa Đông Bắc; ngưỡng 600–700 m/900–1000 m và không áp cứng mọi sườn; cơ cấu công nghiệp khác GDP; điện lượng khác công suất: đạt.
- Đã rà riêng dân số trung bình/thời điểm; dân số nhóm tuổi/lực lượng lao động/lao động có việc; thuế sản phẩm; giá trị sản xuất/GDP/GRDP; giá hiện hành/giá so sánh; diện tích gieo trồng/đất; năng suất/sản lượng; mẫu số vùng/cả nước; rừng trồng mới/tổng rừng; vận chuyển/luân chuyển; MW/kWh; dầu/khí; lượt/người; lữ hành/toàn ngành; mục tiêu/kết quả.
- Không chạy kiểm thử ứng dụng, typecheck, build, SSR hoặc browser trong nhiệm vụ chỉ làm đề xuất. Không sửa hoặc hạ điều kiện kiểm thử. Khi tích hợp, cần kiểm lại fixture phiên bản hiện hành theo thay đổi được phép và chạy các guard liên quan.

## Điểm cần lưu ý

1. **B22 – chênh số gốc đã có:** Bảng 22.2 năm 2024 ghi 23,0 + 10,7 = 33,7 triệu lượt, khác dòng tổng 33,6. Summary dùng đúng dòng tổng 33,6 và phạm vi cơ sở lữ hành; không tự sửa body hoặc suy cơ cấu chính xác từ hai thành phần.
2. **B1 – ngoại lệ độ dài pháp lí:** summary phạm vi lãnh thổ dùng 4 câu để giữ vùng đất, 34 đơn vị cấp tỉnh theo mốc 2025, các chế độ biển, 200 hải lí từ đường cơ sở không cộng 12, thềm lục địa ngoài lãnh hải, vùng trời và chồng lấn. Cụm guard được giữ.
3. **B31 – nhánh tổng hợp tương đối dài:** 2 câu giữ cả lúa, các nhóm thực phẩm, diện tích gieo trồng, năng suất và hai mẫu số nuôi trồng: 75,5% trong sản lượng thuỷ sản vùng; 69,3% là phần nuôi trồng của vùng trong cả nước.
4. **B33 – pháp lí và địa danh:** 2 câu tương đối dài để không làm mất giới hạn đường cơ sở, chế độ vùng biển, phân định chồng lấn và mốc địa danh 2025.

## Danh sách đã rà

Cột topic/subtopic đếm đúng bản gốc; “Đã rà” là đọc và tự kiểm biên tập của agent, không là nghiệm thu học thuật.

| Bài | Takeaway | Topic | Subtopic | Tự rà |
| --- | ---: | ---: | ---: | --- |
| geo12-b01 | 4 | 2 | 4 | Đã rà |
| geo12-b02 | 4 | 2 | 7 | Đã rà |
| geo12-b03 | 5 | 3 | 6 | Đã rà |
| geo12-b04 | 3 | 3 | 0 | Đã rà |
| geo12-b05 | 4 | 2 | 5 | Đã rà |
| geo12-b06 | 3 | 3 | 0 | Đã rà |
| geo12-b07 | 4 | 3 | 7 | Đã rà |
| geo12-b08 | 4 | 3 | 7 | Đã rà |
| geo12-b09 | 4 | 2 | 2 | Đã rà |
| geo12-b10 | 4 | 3 | 0 | Đã rà |
| geo12-b11 | 5 | 2 | 3 | Đã rà |
| geo12-b12 | 5 | 4 | 4 | Đã rà |
| geo12-b13 | 4 | 2 | 5 | Đã rà |
| geo12-b14 | 4 | 3 | 0 | Đã rà |
| geo12-b15 | 4 | 2 | 0 | Đã rà |
| geo12-b16 | 4 | 3 | 0 | Đã rà |
| geo12-b17 | 5 | 7 | 2 | Đã rà |
| geo12-b18 | 4 | 2 | 0 | Đã rà |
| geo12-b19 | 4 | 2 | 0 | Đã rà |
| geo12-b20 | 4 | 2 | 6 | Đã rà |
| geo12-b21 | 5 | 2 | 8 | Đã rà |
| geo12-b22 | 5 | 2 | 5 | Đã rà |
| geo12-b23 | 4 | 3 | 0 | Đã rà |
| geo12-b24 | 5 | 3 | 6 | Đã rà |
| geo12-b25 | 5 | 3 | 6 | Đã rà |
| geo12-b26 | 4 | 3 | 0 | Đã rà |
| geo12-b27 | 4 | 3 | 6 | Đã rà |
| geo12-b28 | 5 | 3 | 11 | Đã rà |
| geo12-b29 | 4 | 3 | 0 | Đã rà |
| geo12-b30 | 5 | 4 | 10 | Đã rà |
| geo12-b31 | 5 | 4 | 8 | Đã rà |
| geo12-b32 | 4 | 3 | 2 | Đã rà |
| geo12-b33 | 5 | 5 | 12 | Đã rà |
| geo12-b34 | 4 | 3 | 0 | Đã rà |
| geo12-b35 | 5 | 3 | 4 | Đã rà |

Nguồn `grade12.json` SHA-256: `284a6717fe2659101877fb442f14b847492f09c3d94eba9c7a694696d02afee7`.

Đề xuất SHA-256: `beaaff3022be3ab89b50a755a18a7c44b471976c5a84e9b874db94cd94757498`.
