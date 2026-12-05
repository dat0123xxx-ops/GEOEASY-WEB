# Audit phân cấp SGK lớp 6–9 — 05/12/2026

Phạm vi chỉ đọc trên checkout `/workspace/sites/geoeasy`, mốc được giao main `5ec505f` / Sites v90. Đã đọc AGENTS.md, CONTENT_RULES.md, phần hiện hành START_HERE/CURRENT_STATE/ROADMAP, SOURCE_OF_TRUTH; kiểm dữ liệu JSON gốc, curriculum và hồ sơ đối chiếu cũ. Không sửa repo, không chạy phát hành, không nhận đã mở lại ảnh SGK trong phiên này. Các chứng cứ “đã đọc ảnh” bên dưới là biên nhận của đợt trước.

## Kết luận dùng ngay

Dữ liệu lớp 6–9 **đã có tầng Chương → Bài → đề mục → nhánh**, chưa thấy nhãn số chính bị mất trong JSON. Mỗi `topic` có `headingLabel`; số thứ tự thường ở trường này, không ở `title`. `lessonBuilder.ts:49` đã ưu tiên `headingLabel || title`. Vì vậy không đánh lại số hàng loạt từ vị trí mảng. Nếu UI/mục lục đang phẳng, cần sử dụng đúng trường và quan hệ có sẵn.

`readingGroups` là nhóm ý biên tập của C3.1, không phải đề mục SGK: `handoff/TEACHER_READING_2026-12-05.md` nói rõ “Các nhóm ý không phải đề mục SGK mới.” Tổng 995 nhóm toàn 6–12; lớp 6–9 có 580 nhóm (116+171+66+227). Không biến nhóm thành a/b/c hoặc coi 995 nhóm là nhánh sách đã xác minh.

Đối chiếu máy trực tiếp các snapshot `outline`/`exactOutline` trong evidence U26–U36 với JSON hiện hành: **10/10 bài cuối lớp 8 và 24/24 mục lớp 9 trùng hoàn toàn** về ID/thứ tự/số đề mục, title, headingLabel, thứ tự/tên nhánh; không phát hiện khác biệt. Các bài lớp 6–7 và bốn bài đầu lớp 8 có tests/biên nhận ảnh củng cố cấu trúc, nhưng chưa có phép so toàn bộ với một exactOutline thống nhất ở lượt này.

## Số đếm từ JSON gốc

“Đề mục có số” đếm `headingLabel` khớp chữ số đầu; “nhánh có chữ” đếm `title` a)/b)/…/đ); “không tiền tố” là nhánh hợp lệ không có a/b, không đồng nghĩa thiếu nhãn.

| Lớp | Bài/mục | Topics | headingLabel có số | headingLabel không số | Thiếu headingLabel | Subtopics có chữ | Subtopics không tiền tố | Nhóm biên tập |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 6 | 31 | 75 | 75 | 0 | 0 | 53 | 0 | 116 |
| 7 | 21 | 58 | 58 | 0 | 0 | 52 | 9 | 171 |
| 8 | 14 | 37 | 36 | 1 | 0 | 36 | 4 | 66 |
| 9 | 24 | 76 | 76 | 0 | 0 | 79 | 35 | 227 |

Cả 246 `topic.title` đều không mang số; nhãn chính xác nằm ở `headingLabel`. Cả 268 subtopics chưa có `headingLabel` riêng, dùng trực tiếp `title` (bao gồm a/b nếu SGK có). Không có `subtopics` lồng trong subtopic. `src/types/learning.ts:13` hiện chỉ mô hình topic→subtopic; `src/types/lessonEngine.ts:55` cũng một tầng subsections. Chưa có chứng cứ trong phạm vi hồ sơ đã đọc để tự bổ sung tầng chính thức sâu hơn; nội dung chi tiết/gạch đầu dòng dưới nhánh có thể tồn tại trong body hoặc readingGroups.

## Lớp 6

- Nguồn chính: `g6-reader-h26`, SGK mã `G1HH6U001h26`, phần Địa lí tr.98–189; không lấy ghi chú hạn chế của nguồn sơ khai `g6-sgk` làm kết luận rằng các đợt sau chưa đối chiếu.
- `src/content/curriculumData.ts:140`: Mở đầu riêng (không gán Bài 0/Chương 0), bảy chương; B1–5, B6–9, B10–14, B15–18, B19–21, B22–26, B27–30. Các bài mang đúng lessonNumber 1–30.
- 75 mục chính có `1.`, `2.`…; 53 nhánh có a/b… Các trường hợp ít nhánh/không nhánh có nguồn, ví dụ B6/B11 ghi rõ hai mục và không có a/b. B26/B30 có nhóm phương pháp năm nhánh a/b/c/d/đ; không chuyển đ thành e.
- Chứng cứ: `handoff/evidence/u21/source-review.json` (mở đầu/B1–3); `u22/source-review.json` (B4/5/6/11, phục hồi sáu nhánh); `u23/source-review.json` (B13/14/15/19); `u24-u25/source-review.json` (B22/25/27/29); `u05/u06/u08/u09-source-review.json` (các nhóm bài còn lại). Biên nhận U09 nêu B30 kết thúc tr.189, tr.190 là thuật ngữ.
- Tests cấu trúc có ích: `grade6OpeningLearning.test.ts`, `grade6MapsEarthRelief.test.ts`, `grade6ReliefAtmosphereWater.test.ts`, `grade6Review*.test.ts` trong src/content. Chúng giữ anchor, số nhánh và một số tên nhánh, không thay ảnh SGK.
- Khuyến nghị chắc chắn: giữ 75 headingLabel và 53 tên nhánh hiện hành; đưa chương và Bài vào cây trình bày nếu đang thiếu. Chưa có sửa nhãn/nhánh dữ liệu nào đủ chứng cứ mới cần áp dụng.

## Lớp 7

- Nguồn chính: `g7-reader-h26`, `G1HH7U001h26`, tr.96–174; `g7-student-page-170` xác nhận “Đô thị: Lịch sử và hiện tại”.
- `curriculumData.ts:649`: Chương 1 châu Âu B1–4; Chương 2 châu Á B5–8; Chương 3 châu Phi B9–12; Chương 4 châu Mỹ B13–17; Chương 5 châu Đại Dương và châu Nam Cực B18–19; hai Chủ đề chung riêng. Không đánh hai chủ đề thành Bài 20/21.
- 58 mục chính đủ nhãn; 52 nhánh có chữ. Chín nhánh không tiền tố là B15 mục3 bốn phương thức khai thác tài nguyên đất/nước/rừng/khoáng sản và B16 mục1 năm đới khí hậu. Đây là cấu trúc đã đối chiếu, không tự thêm a–d/a–e. B7 mục2 dùng đúng a/b/c/d/e/g (bỏ f), không chuẩn hoá lại bảng chữ cái.
- Chứng cứ: `handoff/evidence/u15-source-review.json` tr.139–148; `u16-source-review.json` tr.149–155; các evidence `u10/u11/u13/u14/u18/u19-source-review.json`, `handoff/GRADE7_EUROPE_2026-11-13.md`. U19 ghi hai Chủ đề chung có cấu trúc 3 mục/2 nhánh và 2 mục/4 nhánh.
- Tests: `grade7NorthAmericaLearning.test.ts:11` bảo toàn đúng bốn tên nhánh không chữ; `grade7SouthAmericaLearning.test.ts:11` giữ năm đới; `grade7AsiaRegionsLearning.test.ts:10` giữ a/b/c/d/e/g; Europe/Africa/CommonTopics/OceaniaAntarctica tests giữ các nhóm tương ứng.
- Khuyến nghị chắc chắn: bảo toàn các ngoại lệ không chữ và e/g; không đổi các nhóm tài nguyên/đới khí hậu thành nhãn tự sinh. Chưa có chứng cứ mới về nhánh SGK thiếu.

## Lớp 8

- Nguồn chính: `g8-sgk-student`, bản điện tử cập nhật 2026; evidence U25 tr.95–119, U26–U28 tr.120–171.
- `curriculumData.ts:1000`: bốn chương B1–3/B4–8/B9–10/B11–12 và hai Chủ đề chung. Không ép chủ đề chung vào một chương có số.
- **Ngoại lệ có nguồn rõ:** `geo8-b05` chỉ một hoạt động “Đọc biểu đồ khí hậu”, `headingLabel` không có `1.`. `handoff/evidence/u26-u30/source-review.json:757`: “B5 one unnumbered activity… Do not invent numbered branches for B5”. Giữ nguyên.
- 12/37 `topic.title` rút gọn so với headingLabel đầy đủ: B1 mục3, B2 mục3, B3 mục2/3, B7 mục3, B8 mục2, B9 mục3, B10 mục2, chủ đề64 mục1/2/3, chủ đề65 mục2. Ví dụ B10 title “Vì sao cần bảo tồn đa dạng sinh học?” nhưng headingLabel là “2. Tính cấp thiết của vấn đề bảo tồn đa dạng sinh học ở Việt Nam”. **UI hoặc cây nào lấy title trực tiếp sẽ sai tên SGK.** Sửa đường đọc dữ liệu nếu gặp, dùng headingLabel, không cần sửa nội dung nguồn.
- 40 nhánh gồm 36 có chữ và bốn giai đoạn lịch sử không tiền tố dưới chủ đề65 mục3. Đoạn nối 1884–1945/từ1945 đã nằm trong giai đoạn cuối đúng theo sách; không tự tách thành các nhánh có chữ mới. Evidence `u26-u30/source-review.json`/handoff U26–U30 xác nhận; `grade8WaterEnvironmentReview.test.ts:34` giữ cấu trúc chủ đề65 [0,2,4].
- Chứng cứ/tests: `handoff/U24_U25_GRADE6_FINISH_GRADE8_OPENING_2026-11-15.md`, `U26_U30_GRADE8_REVIEW_GRADE9_2026-11-16.md`; evidence tương ứng; `grade8OpeningReview.test.ts:7`, `grade8WaterEnvironmentReview.test.ts:34`. ExactOutline mười bài cuối trùng JSON, không có nhánh mới bị mất.
- Khuyến nghị chắc chắn: hiển thị headingLabel đầy đủ cho 12 title rút gọn, giữ B5 không số và bốn giai đoạn không chữ. Không tự bổ sung một tầng sâu hơn từ prose lịch sử.

## Lớp 9

- Nguồn chính: `g9-kntt`, ảnh SGK tr.117–229; `g9-student-page-151` ưu tiên nhiệm vụ khu công nghiệp/khu công nghệ cao của B9 so với mục lục HTML/OCR cũ.
- `curriculumData.ts:1243`: Chương 1 dân cư B1–4; Chương 2 ngành kinh tế B5–11; Chương 3 phân hoá lãnh thổ B12–21; hai Chủ đề chung. `geo9-chude-88` ở **HỌC LIỆU BỔ TRỢ** (`curriculumData.ts:1606`), `textbookAlignment.status=supplement`; ba mục của bài này không phải Chủ đề chung 3 SGK. Bảo toàn phân biệt đó.
- 76 mục chính đủ số; 79 nhánh có chữ, 35 không chữ. Nhánh không chữ: B7 mục1 bốn mô hình + mục3 Mở đầu/Nội dung chính (6); B8 mục2 năm ngành (5); B14 mục2 sáu nhóm tự nhiên (6); B18 mục3 ba hướng (3); B19 mục3 Dân cư/Xã hội (2); B20 mục3 hai hướng (2); B21 mục2 bốn ngành, mục3 hai ý nghĩa, mục4 năm hướng bảo vệ (11). Tổng35.
- B8 năm ngành là gạch đầu dòng, **không có a–đ**: `handoff/U31_GRADE9_AGRICULTURE_INDUSTRY_2026-11-16.md:14`, `grade9.json` alignment của B8, và exactOutline U31 cùng xác nhận. B10 nhân tố dùng a/b/c/d/e/g theo tr.153, không thêm f. B21 thứ tự du lịch → giao thông biển → khoáng sản → khai thác/nuôi hải sản đã sửa theo tr.216–219, không sắp lại theo suy đoán.
- Chứng cứ: `handoff/evidence/u26-u30/source-review.json` exactOutline B1–4; `u31/source-review.json` B5–8; `u32-u34/source-review.json` B9–21; `u35-u36/source-review.json` hai Chủ đề chung và supplement. Phép so đủ24 mục với bốn hồ sơ này không có khác biệt.
- Các tests hiện hành grade9 Opening/AgricultureIndustry/ServicesRegions/CommonTopics tập trung nhiều vào nội dung khoa học hơn nhãn; nếu có thay UI cây, cần hồi quy trực tiếp từ JSON gốc cho số/nhãn/ngoại lệ, không chỉ dựa fixture cũ.
- Khuyến nghị chắc chắn: giữ nhóm supplement tách biệt; giữ e/g và 35 nhánh không chữ. Chưa có sửa nhãn/nhánh dữ liệu mới nào được chứng minh cần áp dụng.

## Đề xuất thực hiện giới hạn trong yêu cầu phân cấp

1. Dùng CURRICULUM_GROUPS làm Chương/Chủ đề chung/Học liệu bổ trợ; dùng lessonNumber chỉ khi có; cho Mở đầu và chủ đề chung giữ danh tính riêng.
2. Dùng topic.headingLabel cho đề mục; dùng subtopic.title nguyên văn cho nhánh. Không sinh nhãn số/chữ từ index khi đã có nguồn.
3. Cây SGK chỉ lấy topics/subtopics. Các readingGroups vẫn là nhãn hỗ trợ đọc trong thân bài, không trở thành các nhánh SGK được công bố chính thức.
4. Chưa nâng schema cho nhánh sâu hơn chỉ vì 995 nhóm biên tập. Nếu muốn tìm tầng sâu thật sự, đọc lại đúng ảnh những bài cụ thể và ghi bằng chứng trang/nhãn trước khi thêm; hiện không có mismatch đã chứng minh để sửa hàng loạt.

Audit không tự nâng verified_outline thành nghiệm thu học thuật, không đổi baseline/revision/tiến độ học, không đổi trạng thái teacher review. Chỉ tạo báo cáo này ngoài repo.
