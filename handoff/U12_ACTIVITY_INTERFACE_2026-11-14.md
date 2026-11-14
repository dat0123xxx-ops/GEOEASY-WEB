# GEOEASY U12 — Giao diện hoạt động học

Hoàn tất đợt ngày 14/11/2026, Asia/Saigon; tiếp nối U11 ở Site v20, nguồn `9834f78320d2461ff17d555e796d9cda0b12ed05` và commit hồ sơ `0fe7fc9`. Nhánh `codex/u12-activity-interface`. Đã phát hành U12 thành Site phiên bản 21, nguồn `9fef17828297d6784800d483a489d43c811e6476`, giữ quyền riêng cho chủ sở hữu.

## Kết quả phát hành

Sites trả `succeeded`, deployment `appgdep_6af7c0cd9a7c8191b3da3767fa58ec12`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_5a23c375ef4881918aac43a0bbd30617`. Đã đọc lại saved version: số 21, SHA nguồn `9fef17828297d6784800d483a489d43c811e6476` khớp. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ quyền riêng cho chủ sở hữu.

Git main v20 được xác nhận là tổ tiên của bản mới; remote HEAD sau khi đẩy khớp SHA nguồn, checkout sạch trước phát hành. Archive từ cùng bản dựng có raw SHA-256 `363a989f78a82bb56dd877fe1cd5384052c2615574dca8e6b24b2eb59dfa3714`, hash Sites `sha256:203e344f4b45be738fa85c28d1d7e4af13d534ded4c892e91961042a5a8698bd`. Helper plugin không có trên máy; dùng cùng credential Sites qua stdin ẩn/bộ nhớ, kiểm tra remote trước/sau và đóng gói đúng manifest/static. Không lưu credential vào file hoặc hồ sơ. Commit hồ sơ sau phát hành chỉ có tài liệu; không thay SHA nguồn đã phát hành. Triển khai thành công không thay nghiệm thu trình duyệt.

## Thay đổi

Thêm các thành phần dùng chung `ActivityChoices`, `ActivityStatus`, `ActivityFeedback` và xử lí tiêu điểm sau khi làm lại từng câu. Các lựa chọn dùng radio nguyên bản, có chữ A/B/C/D, nhãn và trạng thái bằng chữ; giữ ngữ nghĩa chọn một đáp án và điều hướng bàn phím. Trạng thái chưa chọn, đã chọn, đã kiểm tra khác nhau rõ ràng. Lời giải có kết quả, đáp án và phần “Vì sao?”; live region chỉ chứa kết quả ngắn, tách khỏi đoạn giải thích dài.

Áp dụng cùng cách trình bày cho câu hỏi trong bài, bài luyện minh họa và thẻ ôn tập. Câu đã kiểm tra trong bài/ôn tập khóa lựa chọn, có nút làm lại; nút giữ vị trí trong DOM. Khi làm lại từng câu, yêu cầu đưa tiêu điểm về radio đầu tiên của câu đó sau khi mở khóa, không tự di chuyển khi khôi phục dữ liệu đã lưu. Làm lại toàn bộ câu hỏi đưa tiêu điểm về tiêu đề khu tự kiểm tra. Các hành vi tiêu điểm này được cài đặt nhưng chưa thử trong trình duyệt.

Phần dữ kiện và bảng được tách khỏi thẻ câu hỏi trong `Grade6StudyExercise`. Bảng có vùng cuộn ngang lấy được tiêu điểm, tên đọc và chú thích cuộn; giữ caption, tiêu đề hàng/cột. Nội dung dài có thể xuống dòng; bố cục lựa chọn, nút và nhãn trạng thái thu về một cột khi màn hình hẹp. Nút chính, radio lựa chọn và đúng–sai có vùng bấm tối thiểu 44 px theo CSS. Giao diện dùng token sáng/tối hiện có, giữ kính mờ nhẹ và giảm chuyển động của U07.

Bài tính có hướng dẫn nhập dấu phẩy/chấm thập phân, đơn vị liên kết với ô nhập, phân biệt số không hợp lệ với đáp án sai. Giữ nguyên phép phân tích số và sai số chấp nhận; nút làm lại phép tính xóa ô và yêu cầu đưa tiêu điểm về ô nhập.

Các tình huống châu Âu có số thứ tự/tổng số, tên tình huống đang học và trạng thái được chọn. Vẫn dùng `key={scenario.id}` để bắt đầu câu hỏi từ đầu khi đổi tình huống; không đổi bộ dữ kiện. Nút toàn cục đổi tên thành “Đặt lại minh họa”; nếu có phiếu nháp, ghi rõ thao tác này xóa cả lựa chọn và phiếu. Nút “Làm lại câu này” chỉ xóa lựa chọn/phản hồi của câu, không remount phiếu nháp là thành phần cùng cấp. Chưa thử trực tiếp việc nhập, giữ phiếu và đổi tình huống trong trình duyệt.

## Giữ nguyên phạm vi dữ liệu

Không sửa nội dung, nguồn, mã bài, đề mục, đáp án hoặc phạm vi đề. Không nâng baseline duyệt. Tổng vẫn 196 mục, 340 câu, 56 cụm đúng–sai, 44 bài có minh họa; 173 provisional và 23 in_review. Giữ toàn bộ dữ liệu 12 tình huống châu Âu và các bài luyện trước.

Giữ hàm chọn/kiểm tra/làm lại/lưu câu hỏi của bài, chỉ thêm yêu cầu tiêu điểm khi làm lại toàn bộ. Không đổi schema tiến độ, định dạng ôn tập, cách tính điểm, thời hạn thi, đường dẫn, mô hình, G01, assets hay phụ thuộc. Chế độ thi vẫn không có kiểm tra từng câu và chỉ mở lời giải sau khi nộp. Earth Viewer camera/trục/zoom giữ đến giai đoạn cuối.

## File chính

- `src/components/learning/ActivityUI.tsx`, `activityUI.css`: lựa chọn, trạng thái, kết quả và kiểu dáng chung.
- `src/features/lessons/engine/LessonActivityBlock.tsx`: câu hỏi trong bài, giữ cơ chế lưu và tính điểm.
- `src/features/lessons/visuals/{MapSkillControls,Grade6StudyExercise,VisualControls,EuropeStudyVisual,LessonVisualLearning}.tsx`: dữ kiện, bài luyện, phép tính, tình huống và phạm vi đặt lại.
- `src/features/review/QuestionCards.tsx`, `src/index.css`: thẻ ôn tập và nhập CSS chung.
- `src/utils/activityPresentation.test.ts`: bảy kiểm thử hồi quy có liên quan đến ẩn lời giải, nhóm radio, khóa đáp án, đếm lựa chọn sai/đúng và nhãn nhập số.

## Kiểm tra thực tế

TypeScript, 163 kiểm thử (0 lỗi, 0 bỏ qua) và build đạt. Còn cảnh báo chunk lớn đã biết. Sau khi môi trường khởi động lại, đã kiểm tra nhánh, diff và bằng chứng còn nguyên; nguồn ứng dụng không đổi so với các phép kiểm tra này.

Kiểm tra React/HTML tĩnh dùng provider thật, bỏ portal khi không có document:

- 240 trạng thái trang: toàn bộ 196 bài ở chế độ chi tiết và 44 bài có minh họa ở chế độ nhanh.
- 1 980 trạng thái thẻ ôn tập: 340 câu và 56 cụm × năm trạng thái chưa chọn/đã chọn/đúng/sai/thi chưa nộp.
- 1 360 trạng thái câu hỏi trong bài: 340 câu × bốn trạng thái chưa chọn/đã chọn/đúng/sai.
- Nội dung bài/câu và lời giải giữ đủ; radio cùng nhóm; chưa kiểm tra chưa lộ đáp án; nút kiểm tra có điều kiện; nhóm đã kiểm tra bị khóa; nguồn, ID duy nhất, ARIA/label, mục lục, vùng bảng, nhãn phiếu và phạm vi đặt lại hợp lệ.
- 68 phép tính tương phản của token sáng/tối và nền kính trên nền đơn đạt; tỉ lệ chữ nhỏ nhất trong nhóm kiểm tra là 4,727. Đây không phải kiểm toán accessibility bằng trình duyệt hoặc tương phản trên mọi nền ảnh.
- So sánh nguồn v20 xác nhận toàn bộ nội dung, baseline, dữ liệu minh họa, schema/hàm lưu, dữ liệu ôn tập, cấu hình mô hình/bản đồ, tài nguyên và phụ thuộc không đổi. Bốn tham chiếu tài nguyên cục bộ trong HTML build tồn tại.

Bằng chứng ở `handoff/evidence/geoeasy-u12-*.log`, `u12-static-render.json`, `u12-contrast.json`, `u12-scope-integrity.json`, `u12-content-totals.json`; harness và HTML mẫu trong `/workspace/work/geoeasy-u12-*`.

Chưa nghiệm thu trực tiếp trình duyệt. Môi trường managed Linux không có `cua_repl.js` hoặc công cụ browser/NodeREPL được hỗ trợ; theo skill Sites, không khởi động preview, cài browser hay dùng đường điều khiển thay thế. Chưa kiểm tra bố cục tính toán ở 375 px/máy tính, nhấp/chọn/kiểm tra/làm lại, chuyển tiêu điểm, nhập/giữ phiếu, đổi tình huống, thông báo đọc màn hình, giảm chuyển động trực tiếp, storage, bản đồ hoặc 3D. Phát hành thành công không thay các nghiệm thu này.

## Tiếp theo

U13 — Lớp 7 Bài 9–10: châu Phi, tự nhiên và dân cư. Giữ phân bổ 69 đợt; các bước nghiệm thu trình duyệt và học thuật còn chờ được ghi riêng.
