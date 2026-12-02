> Hồ sơ biên tập trước tích hợp. Nội dung hiện hành ở bank tương ứng; kết quả toàn bộ xem inquiry-audit.json và tests.txt.

# Rà soát đề xuất câu dẫn dắt và ôn tập Địa lí 12 — 02/12/2026

Đề xuất ở `grade12-inquiry.json`, đủ **35 bài / 102 đề mục chính**, đúng thứ tự và ID của bank. Chưa tích hợp vào website, chưa giáo viên duyệt; không thay trạng thái học thuật. Lớp phản hồi dự kiến: trả lời sai xem hint, trả lời đúng mới mở đề mục và explanation. File này chỉ đề xuất nội dung cho luồng đã chốt, chưa kiểm nghiệm hiệu quả học tập hay hành vi mở khoá trên giao diện.

## Phạm vi và số lượng

- 102 câu dẫn dắt; mỗi câu có 4 lựa chọn, 1 đáp án, 1 hint và 1 explanation.
- 151 câu ôn cuối bài, phân bổ 3–5 câu theo tổng số từ `body.split()` của topic + subtopic, bỏ phần vận dụng. Có 7 bài × 3 câu, 10 bài × 4 câu và 18 bài × 5 câu.
- 204 ý trọng tâm: mỗi đề mục đúng 2 ý, dựa trên summary v74 đã đối chiếu body; đề mục phân hoá tự nhiên Bài 3 tách thành hai ý về hướng phân hoá và nguyên nhân. Các nhánh in SGK tiếp tục giữ riêng bên dưới theo brief.
- 35 ví dụ, mỗi bài 1 ví dụ gắn đề mục phù hợp; dữ liệu tự đặt ghi rõ giả định, ví dụ/số liệu SGK giữ mốc, đơn vị và phạm vi.
- 253 câu hỏi có ID và prompt riêng biệt, dẫn 29 sourceIds thực trong bank. Mỗi câu ôn gắn sectionIds hợp lệ; hợp các sectionIds phủ **102/102 đề mục**. Bài 17 có 7 đề mục: câu liên hệ năng lượng phủ t1+t2, công đoạn giá trị cao phủ t3+t6, chỉ tiêu thực phẩm–đồ uống phủ t4+t5; câu giày dép phủ t7.

## Biên tập và tự rà

Đã đọc AGENTS.md, CONTENT_RULES.md, brief của đợt, toàn bộ body/topic/subtopic lớp 12, summary và nguồn gắn trong bank; đối chiếu các giới hạn được giữ trong `grade12OpeningLearning.test.ts`, `grade12IndustryRegionsLearning.test.ts`, `grade12ClosingLearning.test.ts`. Không mở lại từng tài liệu nguồn trên web trong phạm vi nghiên cứu này; sourceIds được dùng theo nội dung và chú giải nguồn hiện có của bank.

Đã tự rà từng prompt, 4 phương án, đáp án, hint, lời giải, ý trọng tâm và ví dụ với nội dung tương ứng. Gate dùng dự đoán, so sánh, nguyên nhân, phát hiện giới hạn hoặc chọn cách thực hiện; các phép tính có đủ số liệu trong câu. Không hỏi nhớ số thống kê ẩn trước khi mở nội dung. Sau phản hồi rà mẫu, đã thay nhiễu hình thức ở toàn bộ 102 gate bằng lỗi suy luận, nhầm chỉ tiêu hoặc biện pháp cùng ngữ cảnh; câu cảng Bài 1 nêu rõ nút thắt kết nối hậu phương. Đã sửa tình huống giày dép Bài 17 để các phép so hiện vật có đủ số, chỉ kết luận lợi nhuận là chưa đủ căn cứ.

Không chép phương án đúng vào hint, không nêu chữ đáp án trong hint. Prompt dẫn dắt và ôn tập không trùng; vòng rà độ tương đồng không phát hiện cặp cùng bài có Jaccard từ ngữ trên 0,65. Đáp án được rải lại để tránh chu kì: gate A26/B26/C25/D25; ôn tập A38/B38/C38/D37. Việc kiểm tra đơn nghĩa và chất lượng nhiễu là biên tập nội bộ, chưa thay nghiệm thu giáo viên.

## Các giới hạn học thuật đã giữ

- Địa giới và hệ vùng dùng SGK 2026 sau sắp xếp 2025; số liệu tham chiếu 2024 vẫn là số liệu 2024, không đổi thành hiện trạng 2026. Không gắn tổng số vùng cũ vào danh mục địa phương mới. Giữ Duyên hải Nam Trung Bộ và Tây Nguyên là cùng một vùng; Đông Nam Bộ và Đồng bằng sông Cửu Long theo phạm vi sách cập nhật.
- Phân biệt dân số thời điểm 01/04/2024 với trung bình năm, tỉ lệ với quy mô, ngành với thành phần, dân số nhóm tuổi với lực lượng lao động; mật độ gộp dùng tổng dân/tổng diện tích.
- Giữ giá hiện hành/giá so sánh, giá trị sản xuất/GDP/GRDP, thuế sản phẩm trừ trợ cấp, tỉ trọng/điểm phần trăm/tốc độ tăng. Không suy tăng trưởng thực từ bảng tiền chưa nêu hệ giá; bán kính hình tròn theo căn bậc hai tỉ số tổng.
- Phân biệt MW với MWh/kWh, vận chuyển tấn với luân chuyển tấn.km, thuê bao với người, doanh thu với lợi nhuận, diện tích gieo trồng với đất tự nhiên, trữ lượng với sản lượng và quặng với alumin. Không cộng dầu tấn và khí m³.
- Dùng đầy đủ “vùng đặc quyền kinh tế”, không để EEZ chưa giải nghĩa. Giới hạn tối đa 200 hải lí tính từ đường cơ sở, không cộng thêm 12; khác chủ quyền lãnh hải. Thềm lục địa là đáy và lòng đất dưới đáy biển ngoài lãnh hải theo quy định, không đồng nhất cột nước/vùng trời. Không tự phân định vùng chồng lấn hoặc suy chủ quyền đảo chỉ từ khoảng cách; không coi UNCLOS tự quyết mọi chủ quyền đảo.
- Phân biệt quy hoạch/tiềm năng/thành lập với kết quả/vận hành; kịch bản tương lai với quan trắc, giảm nhẹ với thích ứng và trường hợp có đồng lợi ích. Không quy mọi hạn, mặn, sạt lở cho một nguyên nhân.

## Issue thực tế và phần cần người duyệt

**Bài 22:** Bảng 22.2 SGK ghi tổng khách lữ hành 2024 là **33,6 triệu lượt**, trong khi hai thành phần 23,0 + 10,7 = **33,7**. Đề xuất giữ từng dòng, dùng dòng tổng khi nhận xét tổng, ghi chênh lệch và chưa suy cơ cấu chính xác. Chưa có số gốc để kết luận nguyên nhân chính xác; không khẳng định chắc chắn do làm tròn và không tự sửa số. Phạm vi chỉ là khách do cơ sở lữ hành phục vụ ở Việt Nam, không gồm khách Việt đi nước ngoài; không thay toàn bộ lượt du lịch hay người duy nhất.

Không phát hiện issue mới buộc phải bỏ một đề mục hoặc để câu hỏi trống; `issues` trong JSON để rỗng. Những giới hạn sẵn có của bank nêu trên vẫn cần giáo viên xem cùng đề xuất. Chưa cập nhật trạng thái học thuật, chưa chạy thử người học hoặc xác nhận mức độ khó.

## Kiểm tra đã thực hiện

Script Python chạy trực tiếp trên bank và đề xuất: JSON/schema cơ bản, đủ và đúng thứ tự 35 bài/102 ID đề mục, ID câu hỏi, 4 options/1 answer, text lựa chọn không trùng trong câu, sourceIds thuộc bank, đủ hint/explanation, 2–4 keyIdeas, ít nhất 1 ví dụ/bài, số câu ôn theo ngưỡng, sectionIds và coverage, ID/prompt không trùng, không placeholder, không EEZ đứng riêng. **Đạt, 0 lỗi.**

Đã kiểm số học riêng cho năng suất lúa 64,2 tạ/ha; bán kính 3,55 cm; mật độ gộp 260 người/km²; ngoại thương 786,9 và +24,9 tỉ USD; tỉ trọng nuôi trồng 60,2%; chỉ số phát triển 555,9%; cơ cấu GRDP Đông Nam Bộ cộng 100%; tổng thành phần lữ hành 33,7 khác dòng tổng 33,6. Không sửa src/docs/tests/Git hoặc gọi Sites trong nhiệm vụ này; không chạy lại bộ kiểm thử ứng dụng vì chưa thay ứng dụng.

| Bài | Từ body chính+nhánh | Gate | Câu ôn | Đề mục được ôn | Ý trọng tâm | Ví dụ |
|---|---:|---:|---:|---:|---:|---:|
| geo12-b01 | 871 | 2 | 4 | 2/2 | 4 | 1 |
| geo12-b02 | 1118 | 2 | 5 | 2/2 | 4 | 1 |
| geo12-b03 | 1210 | 3 | 5 | 3/3 | 6 | 1 |
| geo12-b04 | 394 | 3 | 3 | 3/3 | 6 | 1 |
| geo12-b05 | 883 | 2 | 4 | 2/2 | 4 | 1 |
| geo12-b06 | 521 | 3 | 3 | 3/3 | 6 | 1 |
| geo12-b07 | 1336 | 3 | 5 | 3/3 | 6 | 1 |
| geo12-b08 | 1242 | 3 | 5 | 3/3 | 6 | 1 |
| geo12-b09 | 838 | 2 | 4 | 2/2 | 4 | 1 |
| geo12-b10 | 601 | 3 | 4 | 3/3 | 6 | 1 |
| geo12-b11 | 1030 | 2 | 5 | 2/2 | 4 | 1 |
| geo12-b12 | 1557 | 4 | 5 | 4/4 | 8 | 1 |
| geo12-b13 | 1172 | 2 | 5 | 2/2 | 4 | 1 |
| geo12-b14 | 690 | 3 | 4 | 3/3 | 6 | 1 |
| geo12-b15 | 515 | 2 | 3 | 2/2 | 4 | 1 |
| geo12-b16 | 564 | 3 | 3 | 3/3 | 6 | 1 |
| geo12-b17 | 1347 | 7 | 5 | 7/7 | 14 | 1 |
| geo12-b18 | 408 | 2 | 3 | 2/2 | 4 | 1 |
| geo12-b19 | 356 | 2 | 3 | 2/2 | 4 | 1 |
| geo12-b20 | 941 | 2 | 4 | 2/2 | 4 | 1 |
| geo12-b21 | 1662 | 2 | 5 | 2/2 | 4 | 1 |
| geo12-b22 | 1625 | 2 | 5 | 2/2 | 4 | 1 |
| geo12-b23 | 561 | 3 | 3 | 3/3 | 6 | 1 |
| geo12-b24 | 1613 | 3 | 5 | 3/3 | 6 | 1 |
| geo12-b25 | 1641 | 3 | 5 | 3/3 | 6 | 1 |
| geo12-b26 | 713 | 3 | 4 | 3/3 | 6 | 1 |
| geo12-b27 | 1610 | 3 | 5 | 3/3 | 6 | 1 |
| geo12-b28 | 2293 | 3 | 5 | 3/3 | 6 | 1 |
| geo12-b29 | 714 | 3 | 4 | 3/3 | 6 | 1 |
| geo12-b30 | 2400 | 4 | 5 | 4/4 | 8 | 1 |
| geo12-b31 | 2000 | 4 | 5 | 4/4 | 8 | 1 |
| geo12-b32 | 981 | 3 | 4 | 3/3 | 6 | 1 |
| geo12-b33 | 2355 | 5 | 5 | 5/5 | 10 | 1 |
| geo12-b34 | 749 | 3 | 4 | 3/3 | 6 | 1 |
| geo12-b35 | 1032 | 3 | 5 | 3/3 | 6 | 1 |

Nguồn bank SHA-256: `942bbab2ac3565ed94a7f8faf717899163f492950cd56f95262a1a8fa839fc94`.
Đề xuất SHA-256 tại lúc kiểm: `9838a038b47f8d3bae3be30a7b1780876175e1f641e25bb0e1f7e4aa648df18a`.
