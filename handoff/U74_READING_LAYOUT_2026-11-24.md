# U74 — bố cục đọc bài, 24/11/2026

## Phạm vi và kết quả

Phần V1 tiếp sau U73: sửa mục lục mobile và tăng độ rõ của phần nguồn. Tiếp tục dùng Mono, theme token và component hiện có. Không thêm dependency hoặc thay kiến thức, ngân hàng câu hỏi, ID đề mục và Storage.

- `LessonEngine.tsx`: khi focus chuyển từ mục lục mobile sang một node ngoài disclosure, đóng bảng mục lục. Focus trong bảng hoặc rời cửa sổ với relatedTarget null không làm đóng. Không kéo focus ngược lại khi Tab ra ngoài. Esc và chọn đề mục tiếp tục dùng hành vi sẵn có.
- `lessonLayout.css`: nút/link/input/summary trong cột đọc có scroll-margin theo offset bài học; mục lục mobile/desktop có scroll-padding để chừa chỗ cho focus. Đây là quy tắc CSS hỗ trợ, chưa là bằng chứng focus thực không bị che.
- Phần nguồn dùng cỡ chữ nhỏ chuẩn14px thay12px cho metadata, ghi chú và nhãn; summary nguồn lồng có chiều cao44px; bỏ khoảng trống đầu disclosure và giảm padding ở màn hình hẹp. Summary nguồn chính chỉ có một chevron phản ánh trạng thái mở; vẫn dùng native details.
- Hướng dẫn cuộn bảng dùng14px. Giữ bảng có caption, header theo hàng/cột, một vùng cuộn Tab được và cột đầu sticky; giới hạn dòng văn xuôi70ch/line-height1,85 giữ nguyên.

## Căn cứ và kiểm tra

Đọc caller LessonEngine → TableOfContents/LessonSectionView/SourceLink/LearningTable và helper sectionNavigation, useActiveLessonSection. Helper đã mở nguồn/ancestor details đúng khi tới hash; không sửa lại phần đã có. Mục lục mobile trước sửa chỉ đóng khi chọn mục, Esc hoặc đổi sang desktop; không có xử lý focus đi ra.

UI UX Pro Max: `focus not obscured sticky --domain ux` trả Focus Not Obscured Minimum/Enhanced phù hợp; phân biệt AA với AAA. Query bảng đầu tiên trả hướng dẫn horizontal scroll chung, không dùng như lệnh cấm vùng cuộn bảng; retry `responsive data table --domain ux` trả Table Handling phù hợp, giữ vùng cuộn riêng. Đây là gợi ý thiết kế, không thay kiểm browser.

Ponytail Full giữ bản sửa ở hai file runtime và hai hồi quy nhỏ. Hai test mới trước sửa1pass/1fail, sau2pass/0fail: focus nội bộ/ra ngoài/null, Esc, chọn mục, ref/focus và reduced motion. Dùng React test renderer/DOM fixture, không phải keyboard thật hoặc layout; CSS được bỏ qua trong test handler và được build riêng.

Toàn bộ364tests và typecheck đạt. Guard CSS production đạt trong bộ test. SSR392trạng thái bài,196phạm vi ôn,4.774đích mục lục,26liên kết3D,12queryG01 và532URL không lỗi. `evidence/u74-reading-2026-11-24/validation.json` ghi kiểm source và kết quả phát hành.

Môi trường managed chưa có cua_repl được hỗ trợ. Không chạy preview/cài browser/điều khiển thay thế. Chưa chứng nhận375px, sáng/tối, focus/scroll thật, bảng chạm/arrow keys hoặc tốc độ thiết bị. Không tự điền33case QA. Giữ0provisional/196in_review và calibration unverified.

## Bước tiếp theo

Tiếp phần V1 U75 về thao tác công cụ/Atlat theo lỗi tìm được và kế hoạch hiện hành; thử thực tế các sửa U73/U74 khi có công cụ/người thử. U72 vẫn chờ6kịch bản thiết bị thật ngày28/11. U69 đã nghiệm thu69/69=100%; đóng băng30/11, nghiệm thu01–02/12 và bàn giao03/12 giữ nguyên.
