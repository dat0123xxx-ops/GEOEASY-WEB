# GEOEASY V1 — audit tiến độ bài và điều hướng, 23/11/2026

Phạm vi: ứng dụng học Địa lí 196 mục; giả định một học sinh học trong một trình duyệt, dữ liệu lưu cục bộ. Đọc AGENTS.md và Ponytail audit. Đây là báo cáo chỉ đọc, không sửa app/Git/phụ thuộc.

## Must fix

1. **Fallback không giữ tiến độ khi trình duyệt đọc storage được nhưng từ chối ghi.**
   - Mã: `src/utils/learningProgress.ts:32–40,71–82`; caller thật: `LessonEngine.tsx:65–73`, `LessonActivityBlock.tsx:56–60,72–75`.
   - Hiện tại: `saveStoredProgress` ghi vào `memoryFallback` khi `setItem` ném lỗi; `getStoredProgress` chỉ đọc fallback nếu không lấy được đối tượng storage. Khi storage còn đọc được, lần đọc tiếp trả dữ liệu cũ/rỗng.
   - Tình huống xác nhận: localStorage.getItem trả null, setItem ném `QuotaExceededError`. `toggleSectionCompleted` trả true nhưng đọc ngay sau trả `[]`; `markLessonOpened` và `saveQuizResult` cũng biến mất ở lần đọc kế. LessonEngine đọc lại ngay sau click nên cả dấu hoàn thành lẫn lời báo đều sai. Quiz giữ state khi còn mount nhưng mất khi quay lại bài trong cùng phiên.
   - Vá nhỏ tương thích: giữ memory snapshot ở mọi lần ghi và cờ có bản ghi tạm chưa lưu; ưu tiên snapshot này sau lỗi đọc/ghi, thử ghi lại ở mutation sau và xóa cờ khi ghi thành công. Giữ key `geoeasy_learning_progress_v1`, version1, ID và dạng dữ liệu hiện có. Chỉ cảnh báo mất tính bền vững nếu product cần; không phải điều kiện để vá lỗi.
   - Nếu bỏ qua: học sinh trên trình duyệt đầy quota/giới hạn storage không dùng được dấu hoàn thành và mất câu đang làm khi rời trang.
   - Proof đã chạy: `nav-storage-proof.mts`, case `readable-storage-write-quota-error`; exit0.

## Should fix

2. **JSON hợp lệ nhưng sai kiểu trường con làm trang bài học rơi vào màn lỗi.**
   - Mã: `learningProgress.ts:42–61` chỉ kiểm tra root là object, không kiểm tra map hoặc từng entry; `LessonEngine.tsx:66` gọi `.filter`; `LessonActivityBlock.tsx:60` gọi `.filter` trên checkedIds.
   - Tình huống xác nhận: dữ liệu cục bộ hỏng/không đúng schema ở key hiện có. `completedSections['geo6-b01']={}` gây TypeError ngay lúc mở bài. `quizResults['geo6-b01'].checkedIds={}` gây TypeError trong effect khôi phục câu hỏi; đã mount **component thật** bằng React test renderer và error boundary nhận lỗi, render `route failed`.
   - Giới hạn bằng chứng: chưa xác nhận writer hiện tại tự tạo ra hai giá trị sai kiểu này; đây là độ bền parser trước dữ liệu localStorage không tin cậy, không phải lỗi được phát sinh bởi luồng ghi đúng của bản hiện hành.
   - Vá nhỏ tương thích: normalize ba map và entry khi đọc, chỉ giữ completedSections là array string và answers là map string/boolean; checkedIds nếu có phải array string, nếu không có giữ hành vi legacy dùng Object.keys(answers). Lọc riêng entry hỏng để không mất tiến độ hợp lệ của bài khác. Giữ key/version/ID; không xóa toàn bộ dữ liệu khi một entry lỗi.
   - Nếu bỏ qua: storage hỏng dù JSON còn parse được khiến bài tương ứng không mở lại được; retry route không tự sửa dữ liệu.
   - Proof: `malformed-completed-section-entry` và `actual-lesson-activity-restore-invalid-checkedIds`, exit0.

## Điều hướng đã đối chiếu

- App route → Layout key theo pathname → LessonDetailPage → canonicalLessonTarget; alias Earth dùng earthViewerAliasTarget. Alias sửa sai lớp giữ search/hash/state. getMostRecentLesson chỉ nối route với ID có trong catalog và timestamp hữu hạn.
- ScrollToTop dùng hash qua anchorId/waitForSection; section navigation mở ancestor details, focus và scroll theo reduced motion; callback cleanup observer/frame.
- Lesson TOC, outline và active-section hook dùng ID chung; chuỗi bài trước/sau dùng cùng grade catalog. Chưa thấy lỗi mới được chứng minh trong phần điều hướng đã đọc.
- Không báo lại lỗi RouteErrorBoundary remount theo query đã sửa ở v52.

Kết luận: ưu tiên lỗi fallback trước; thêm parser phòng hỏng dữ liệu cùng module là phạm vi vá nhỏ hợp lý. Chưa kiểm tra browser, visual, Back/Forward thực tế, timing lazy mount hoặc storage đa tab. Proof là Node/React test renderer, không phải nghiệm thu giao diện.

Chạy lại proof từ repo: `node --import tsx /workspace/work/v1-risk-audit-2026-11-23/nav-storage-proof.mts`. Output đã lưu: `nav-storage-proof-output.jsonl`. Script proof hiện tại khẳng định trạng thái lỗi trước vá; sau root sửa, cần đổi assertions thành kết quả đúng trong test hồi quy chính thức.
