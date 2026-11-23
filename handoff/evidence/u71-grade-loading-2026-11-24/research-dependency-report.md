# U71 — nghiên cứu phụ thuộc ngân hàng theo lớp

Ngày: 24/11/2026. Chỉ đọc mã nguồn; không sửa app, Git, phụ thuộc, trình duyệt hoặc phát hành. Đọc AGENTS.md và Ponytail Full. Mốc nguồn được nghiên cứu là v54 trước sửa U71.

## Kết luận

Có thể tách ngân hàng thành 7 dynamic import theo lớp mà giữ nguyên các hàm đồng bộ cho script/kiểm định. Cần đổi cả bốn đường runtime sau, nếu bỏ sót một đường thì cả 7 bank vẫn bị tải ở một thời điểm:

1. `LessonDetailPage.tsx:3` nhập `lessonData.ts`; module này nhập `getAuthoredLesson` từ `learningContent.ts:3`, vốn static import cả 7 JSON ngay dòng1–7.
2. `ReviewPage.tsx:5` trực tiếp nhập aggregate `GRADE_LEARNING_CONTENT`, dùng cho settings theo query, đọc snapshot, tạo đề, chấm/lịch sử và render paper.
3. `ReviewSetup.tsx:5` cũng trực tiếp nhập aggregate. Dù sửa ReviewPage mà không đổi ReviewSetup thì cả 7 bank vẫn nằm trong static closure. Nó dùng bank hiện tại và bank của lớp được bấm để tìm defaultScope.
4. `EarthLessonFollowup.tsx:14` dynamic import `lessonData` khi không được truyền `detail`. Đây là tải sau mount trên các trang mô hình; không xuất hiện trong số đo cold static route. Nó sẽ kéo lại cả 7 bank nếu vẫn dùng facade cũ.

`PILOT_LESSON_GEO6_B01 = getLessonDetailContent('geo6-b01')!` tại `lessonData.ts:54` là eager call. Giữ nó trong facade chỉ cho script/test; không chuyển eager call này sang runtime builder nếu muốn vào lớp12 chỉ cần bank12.

## Những phần không kéo ngân hàng

- `utils/curriculum.ts` chỉ nhập kiểu và `curriculumData.ts`. Catalog đã có grade, ID, tên và thứ tự đủ để xác định bank trước tải. `curriculumData.ts` không nhập grade JSON.
- `lessonApproval.ts` chỉ nhập baseline JSON + type AuthoredLesson, giữ phép so revision nguyên vẹn khi builder nhận bank.
- `contentIndex.ts` nhập chỉ mục nhẹ, không nhập aggregate. Số lượng toàn hệ thống và fallback hoạt động vẫn dùng được trước khi tải bank.
- `utils/review.ts` không nhập bank; mọi hàm tạo/khôi phục/chấm nhận bank hoặc map bank qua tham số. `restoreReviewAttempt` chỉ dùng bank của `a.settings.grade`, không duyệt đủ 7 lớp.
- ReviewPaper, QuestionCards, ReviewHistory, reviewPresentation không nhập aggregate. ReviewPaper đã nhận prop bank đúng mẫu cần dùng lại.
- `visualLearning.ts` nhập tất cả đặc tả minh họa nhưng không nhập grade JSON; các module grade*Learning được rà chỉ nhập type. Nó vẫn là dữ liệu tĩnh lớn, song là công việc tách biệt với bank; giữ nguyên trong đợt tối ưu ngân hàng này nếu số đo không yêu cầu thêm.
- `LessonEngine`, các visual component và earthLearningFlow không quay lại learningContent hoặc lessonData; engine đã nhận LessonDetailContent qua prop.

Các caller aggregate còn lại đều thuộc `.test.ts` hoặc `scripts/audit-review-bank.ts`; chúng có thể tiếp tục dùng facade đồng bộ như hiện tại.

## Thiết kế nhỏ nhất được đề xuất

- Thêm loader theo GradeNumber với 7 literal dynamic import `gradeN.json`. Cache promise theo lớp; lỗi phải bỏ pending để nút thử lại chạy được. Không cài package mới.
- Tách builder từ lessonData thành hàm nhận lesson ID và đúng GradeLearningContent. Kiểm grade khớp catalog, dùng cùng lessonApproval/visualLearning/curriculum; giữ mapping đề mục, nguồn, câu hỏi, metadata và fallback đang có.
- Giữ `learningContent.ts` và `lessonData.ts` là facade đồng bộ dùng cho test/script. Facade có thể gọi builder mới, nhưng runtime không được import facade, kể cả qua barrel export.
- LessonDetailPage xác thực ID/redirect sai lớp bằng catalog trước khi tải. Tải bank theo grade thật, sau đó build detail. Hủy/bỏ qua kết quả cũ khi đổi bài; lỗi tải hiện thông báo thử lại thay vì chuyển 404. Giữ search/hash/state khi canonical redirect.
- EarthLessonFollowup dùng loader/detail async cùng đường runtime, giữ fallback label/lien kết khi tải lỗi. Không cần bank để dựng chính backlink vì catalog/contentIndex đã đủ.
- ReviewSetup nhận bank hiện tại và callback đổi lớp. Callback gốc đợi bank mới rồi mới tạo defaultScope; đổi period vẫn dùng bank đã có. Không giữ aggregate trong component.
- ReviewPage có bootstrap tải query bank và, nếu khác, bank của snapshot đã lưu. Sau bootstrap giữ một Session component ổn định, không key/remount theo grade/query; attempt/history/refs/timer tiếp tục sống khi tải lớp cấu hình khác.

## Yêu cầu giữ đúng dữ liệu ôn

`REVIEW_BANK_VERSION` vẫn `2026.11-sgk-student-2`; giữ key `geoeasy_review_attempt_v1` và `geoeasy_review_history_v1`, seed, MCQ/case IDs, settings, startedAt/deadline/submittedAt và quy tắc khôi phục hiện có.

Đọc JSON snapshot **một lần**, chỉ dùng grade gợi ý đã kiểm số nguyên6–12 để chọn bank. Sau await, đưa chính snapshot đó vào `restoreReviewAttempt(snapshot, {[grade]: bank})` rồi `finishAttempt(...,'timeout',Date.now())`. Đừng lấy grade từ một lần đọc và sau await đọc lại payload khác, vì tab khác có thể thay snapshot. Đây là gợi ý tải; mọi validation đủ schema, bankVersion, phạm vi, câu/ý/đáp án vẫn do helper restore cũ quyết định.

Nếu query lớp6 nhưng lượt lưu lớp12, phải tải cả bank6 và12 trước khi render đường resume/chấm; không dùng bank cấu hình để chấm attempt. Lớp mới đang tải hoặc tải lỗi không được ghi attempt null, xóa snapshot cũ hay reset lịch sử RAM. Đổi lớp liên tiếp phải dùng token latest để kết quả lớp trước không thắng lựa chọn sau.

Wrapper bootstrap không được đặt lại Session thành loading/null mỗi khi query đổi. Trước bootstrap hoàn tất, query đổi cũng phải được Session đồng bộ theo query mới, không để snapshot params cũ thắng URL hiện tại. Giữ cơ chế bỏ own-navigation token hiện có; tải async không phải lý do bỏ guard này.

## Kiểm thử lifecycle ưu tiên

1. Bootstrap query6 + attempt12: loader chỉ yêu cầu6/12; resume/paper/history dùng12; đáp án/seed/thứ tự giữ nguyên.
2. Cho fetch bank bị treo đến sau deadline: hoàn tất khôi phục phải tự nộp đúng deadline gốc, không bắt đầu đồng hồ mới hoặc ghi submittedAt bằng thời điểm fetch xong.
3. Tạo attempt bằng bank mới rồi roundtrip serialize/restore với map chỉ một bank; so paper shuffle, answers (cả boolean false), checkedIds và điểm với facade cũ.
4. Tạo một lượt practice/exam, làm vài câu, đổi cấu hình sang lớp khác khi Storage lỗi: attempt/history RAM và mounted Session không mất. Paper vẫn dùng bank attempt cũ.
5. Click lớp12 rồi7; cho promise7 xong trước12: UI/scope cuối cùng phải là7, lớp12 không ghi đè. Bao gồm external Back/Forward/query đổi trong khi promise đang chờ.
6. Fetch lỗi rồi retry: snapshot/history/RAM hiện tại giữ nguyên, retry có thể tải lại; không cache vĩnh viễn rejection.
7. Trong lúc chờ bank, Storage đổi bởi tab khác: controller chỉ khôi phục đúng snapshot đã đọc, không ghép grade gợi ý từ payloadA với nội dungB.
8. Query sai lớp/mã không có thật: giữ fallback/canonical URL theo catalog, không tải bank từ grade không tin cậy; query/hash/state không mất.
9. Lesson tải chậm rồi chuyển sang bài/lớp khác: kết quả cũ không hiện vào route mới. Bài mới có đúng sections/nguồn/activities và trạng thái phê duyệt như facade đồng bộ.
10. Lặp loader cùng lớp đồng thời chỉ load một lần; sau thành công dùng cache; sau lỗi có thể retry.
11. Kiểm tích hợp 196 detail builder against facade, 196 phạm vi, và ngân hàng 340MCQ/56case cùng baseline/IDs bất biến.
12. Guard/build graph: không có learningContent/lessonData facade hoặc grade JSON static import trong runtime closure; gradeN JSON emitted thành các chunk tải riêng. Kiểm cả EarthLessonFollowup sau mount.

Các test React Node mới kiểm logic mount/effect/state và promise; không được gọi chúng là browser QA hoặc số đo LCP/FPS.

## Số đo nguồn tham khảo

`research-bank-sizes.json` đo minified JSON nguồn (không phải Vite JS): tổng2.484.437byte; tổng gzip9 tách riêng7JSON là618.478byte. Mỗi lớp khoảng38.400–126.456byte gzip9, nên có cơ sở đo lợi ích tách lớp. Đo build thực sau thay đổi vẫn là bắt buộc.

Khi báo tối ưu, không chỉ cộng static route shell vì bank đã bị chuyển thành dynamic import. Phải báo **shell + đúng bank được tải + static closure của chunk bank**, đủ7lớp và ca query6+attempt12 cần2bank. Phân biệt cold lần đầu, cache đã có, và những feature dynamic sau mount. Giữ ngân sách U68 của trang lớp/Atlat/địa cầu; không cộng sai tất cả chunk được emit như thể mọi route đều tải chúng.

Chưa chạy browser/GPU/network timing; không sửa app hoặc các helper kiểm định.
