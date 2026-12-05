# QA cấu trúc — chỉ đọc, 05/12/2026

**Không còn phát hiện actionable trong phạm vi đã kiểm.** Hai lỗi đã báo giữa lượt (active child bị đưa về parent; đoạn kết bị chuyển thành intro) đã được root sửa; đã đọc và đối chiếu lại bản sửa.

Kiểm mã đang sửa tại `/workspace/sites/geoeasy`; không sửa repo, không commit, không chạy suite rộng. Chạy hai đối chiếu nhỏ trực tiếp builder/curriculum/JSON của 196 bài và helper/narration của 34 nhánh metadata.

## Kết quả xác minh

- **196/196 bài** builder khớp curriculum về `title`, `chapterTitle`, `chapterId`, `lessonNumber`; ID duy nhất, đủ authored lesson, mỗi `lesson.group` trùng tên nhóm cha. Có 188 bài đánh số và 8 mục không số: Mở đầu 6, hai Chủ đề chung 7, hai Chủ đề chung 8, hai Chủ đề chung 9, bổ trợ 9. Không thấy gán Bài 0 hoặc số bài cho Chủ đề/Bổ trợ.
- Heading chính 196 bài vẫn đúng `topic.headingLabel || topic.title`; raw lớp 6–9 không có diff. B5 lớp 8 vẫn không số; e/g và 48 nhánh không tiền tố lớp 6–9 được giữ. `geo9-chude-88` vẫn có `status=supplement` và nhóm HỌC LIỆU BỔ TRỢ.
- Metadata có **34 nhánh cha / 89 nhánh con / 17 bài**. Mọi bodySignature khớp prose hiện hành; chỉ số không trùng/chệch phạm vi; sourceIds có trong bank. Helper mới resolve được 34/34; không có fallback ngoài ý muốn sau guard cho đoạn giữa chưa phân nhóm.
- Helper giữ intro trước firstUsed, conclusion sau lastUsed và từ chối khi khoảng giữa có nội dung chưa được phân nhóm. Component và audio nay đọc 11 đoạn kết sau các nhánh. Kiểm trực tiếp B19 lớp 11: câu “Các hoạt động này cần quản lí nguồn lợi…” nằm trong conclusion, audio sau “c) Thuỷ sản”. Nhánh dịch vụ vẫn được sắp theo SGK do các agent nguồn đối chiếu.
- Nhóm biên tập thành p/strong, không thêm h3/h4. Nhánh so sánh mở rộng `geo10-b06` được loại khỏi cây SGK và không còn heading khóa/mở. Tên nhánh SGK có ID ổn định ở khóa/mở; thân và report inset chỉ render khi unlocked. Narration return trước thân khóa; chưa thấy leak kiến thức/đáp án.
- `getLessonReadingTargets` flatten cây đúng thứ tự; hook giữ child/detail ID khi navigation và quét vị trí các child. Engine giữ target ID sau gate, mobile summary tìm đúng nested target; gate vẫn dùng parent ID. TOC lồng ol/li, focus/reveal và modifier click được giữ theo code.

## Giới hạn

Đã kiểm logic và đường đi dữ liệu, không chạy browser/thiết bị hoặc nghe âm thanh thực; không suy kiểm này thành QA viewport/focus DOM thực. Việc tên 89 nhánh con và đường dẫn Phần/Chương khớp ảnh SGK thuộc chứng cứ các agent nguồn, không nhận đã đọc lại ảnh trong lượt QA độc lập này. Không tự nâng nghiệm thu học thuật, baseline hoặc calibration.
