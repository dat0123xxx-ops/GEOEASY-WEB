# U104 — biên soạn có giới hạn, 25/11/2026, Asia/Saigon

Payload `u104-content.json` có format `{update,date,timezone,status,lessons:[...],counts}`. Chưa sửa `src`, chưa tích hợp runtime, chưa commit hoặc phát hành. Parent chịu trách nhiệm tích hợp và nối CTA/các hoạt động U105–U107. Script `author-u104.py` giúp tái lập từ nội dung hiện có và chặn sai authored hash; không cần đưa script scratch vào app.

## Phạm vi

| Bài | Đề mục | Nhánh | Summary |
|---|---:|---:|---:|
| geo9-b02 |2|0|2|
| geo11-b01 |2|2|4|
| geo11-b02 |2|6|8|
| geo12-b11 |2|3|5|
| Tổng |8|11|19|

Bốn danh sách3–5ý ghi nhớ, bốn studyGuide có misconception và hai selfChecks mỗi bài (tổng8), nguồn chỉ dùng IDs đã tồn tại. Giữ nguyên full body, overview, mục tiêu, application, textbookAlignment, IDs/titles/order, source registry, bank MCQ/cases/examScopes. Không thêm guide cho geo11-b03 hoặc geo12-b31 (không thuộc U104).

## Những điều đã đối chiếu

- Đọc AGENTS/START_HERE/CURRENT_STATE/ROADMAP/CONTENT_RULES, bốn U87 pilot briefs, full authored lessons và source records.
- geo9-b02: công thức/người/km², cùng năm/địa giới, trung bình khác điểm cụ thể; chú giải màu và quy mô điểm dân cư SGK2024; nhiều nguyên nhân; không suy quần cư/đời sống từ mật độ.
- geo11-b01: hai nhóm phát triển khác bốn nhóm thu nhập WB và phương pháp Atlas theo năm; GNI/người khác tổng quy mô; HDI ba chiều/chuẩn hoá/ngưỡng bốn mức, bình quân chưa phản ánh mọi người. Giữ năm dữ liệu2020/2021 khác năm nguồn2022 và hàng thuế sản phẩm trừ trợ cấp; không khẳng định mọi nước trong nhóm giống nhau.
- geo11-b02: đủ hai mục/sáu nhánh: biểu hiện–hệ quả–ảnh hưởng toàn cầu hoá; biểu hiện–hệ quả–ý nghĩa khu vực hoá. Giữ SGK2000–2020 có năm giảm2019→2020; EU/ASEAN/MERCOSUR/APEC khác cơ chế, APEC là diễn đàn/nền kinh tế; ưu đãi/cam kết có điều kiện, cơ hội đi cùng phụ thuộc/rủi ro, tác động môi trường.
- geo12-b11: ngành/thành phần/lãnh thổ; giữ cả số tỉ trọng2010/2024 và thuế sản phẩm trừ trợ cấp; Nhà nước chủ đạo khác tỉ trọng lớn nhất; ngoài Nhà nước không chỉ doanh nghiệp tư nhân. Sáu vùng và địa giới theo bodySGK2026, không tự quy đổi số2024. Phân biệt tỉ trọng/điểm phần trăm/quy mô/tăng trưởng thực/hệ giá.

Không mở lại SGK/nguồn ngoài trong nhiệm vụ này; nguồn và dấu đối chiếu11/2026 được kế thừa từ body/registry, không khai đọc bản in hay kiểm dữ liệu hiện hành mới. Không đưa ngưỡng tiền WB hoặc xếp hạng HDI hiện hành vào payload. Nội dung mới vẫn `in_review`, giáo viên chưa duyệt. Các ví dụ tự kiểm giả định có nhãn, độc lập số SGK hoặc bài vận dụng hiện hữu.

## Kiểm đã chạy

`u104-validation.json`: thử tích hợp trong bộ nhớ với `buildLessonDetailContent`/`LessonSectionView` thật;4authoredSHA-256guards,19summaryfields,8questions,8reading modes đạt; heading anchors/self-check có, in_review đúng. So body/IDs/titles/order/sources/objectives/application/textbookAlignment/bank/scopes trước–sau bất biến. CSS/browser/GPU không chạy. Không chạy toàn bộ suite vì không sửa repo.

## Rủi ro cần parent xử lí khi tích hợp

- `src/utils/solarLessonGuide.test.ts` hiện whitelist10guide/20checks: cần bổ sung cảU100/U104 và tổng18guide/36checks (nếuU100 cũng4bài).
- `gradeContentLoading.test.ts` phải có fixture override mới đúng8IDs; không thay old fixtures U71/U88/U92/U96.
- `LessonStudyGuide` hiện chưa có CTA riêng cho4bàiU104; parent nối nguồn minh hoạ/mật độ/chuỗi/cơ cấu và trang U105–U107 theo phạm vi, không lái sang solar/water.
- `grade11OpeningLearning.test.ts`, `grade9OpeningReview.test.ts`, `grade12OpeningLearning.test.ts` đã đọc/rg: không thấy literal summary assertion nhắm đúng4bài bị thay. Những test bài khác vẫn cần giữ. Tests visual/bank dùng số hiện hữu không nằm trong payload này.
- Parent cần kiểm SSR và outline hai chế độ với wrapper/runtime sau nối hoạt động; phép thử trong bộ nhớ không chứng nhận giao diện375px hoặc browser.
