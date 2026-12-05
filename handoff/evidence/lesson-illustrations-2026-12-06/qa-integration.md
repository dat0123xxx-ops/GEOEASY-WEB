# Rà soát tích hợp minh họa — 06/12/2026

Kết quả: chưa phát hiện lỗi cụ thể cần chặn tích hợp trong phạm vi đã kiểm. Không sửa mã nguồn, dữ liệu bài hoặc tài nguyên trong repo.

## Phạm vi và bằng chứng

- Đọc diff tích hợp tại `lessonBuilder.ts`, `LessonSectionView.tsx`, `lessonNarration.ts`, các type; đọc component/CSS và toàn bộ registry 29 hình, 85 vị trí ở 68 bài.
- Đếm độc lập được 21 ảnh, 8 sơ đồ; mỗi nút có tối đa 2 hình. Chỉ nút Sông của lớp 6 Bài 20 có 2 hình, gồm ảnh khúc uốn sông và sơ đồ hệ thống sông.
- Đọc metadata ghi công/giấy phép và bằng chứng trích nguồn đã làm sạch tại `public/assets/geoeasy/lessons/photos/ATTRIBUTION.json`. Đối chiếu địa danh ảnh với các vị trí dùng thực tế: ảnh Việt Nam được dùng ở các bài/vùng phù hợp; ảnh cảng Xin-ga-po, Tô-ky-ô, mỏ Chi-lê/Ô-xtrây-li-a, ruộng tưới Tây Á, A-ma-dôn, Nam Cực giữ địa danh thực. Ảnh ruộng lúa không có địa phương được ghi rõ giới hạn này.
- Giải mã cả 21 WebP bằng Pillow: toàn bộ kích thước thực khớp metadata. Xem bản contact sheet toàn bộ 21 ảnh: `qa-photo-contact-sheet.jpg`. Các chủ thể nhìn thấy phù hợp mô tả/quan sát; không thấy ảnh tráo chủ đề hoặc địa danh trong registry. Phạm vi này không phải xác thực mới từng trang nguồn trực tuyến.

## Kết quả đọc luồng

- Main/subsection chỉ gắn component hình bên trong nội dung đã mở; vị trí dưới nội dung tương ứng. Audio chỉ thêm caption/quan sát/giới hạn sau phần đọc tương ứng và sau kiểm đúng câu mở đề mục.
- `<figure>`/`<figcaption>` có alt thực, không thêm heading SGK; lazy/async và width/height rõ. Lỗi ảnh bỏ `<img>` bị lỗi nhưng giữ mô tả, chú thích, quan sát và nguồn. Đổi src tạo figure mới nên lỗi ảnh cũ không giữ sang ảnh mới.
- Ghi công, tác giả, giấy phép, thông báo thu nhỏ/nén ảnh vẫn hiện ở mỗi lần dùng. URL nguồn/giấy phép/ảnh lớn có `noopener noreferrer`. Liên kết ảnh lớn có nhãn mở thẻ mới và vùng chạm tối thiểu 44 px.
- CSS dùng một cột trên điện thoại và tối đa hai cột từ 768 px; `minmax(0,1fr)`, `min-width:0`, ngắt chữ và contain giữ toàn hình, không crop. Caption tối thiểu 14 px; màu ảnh không bị bộ lọc Mono/dark làm biến đổi. Sơ đồ có thể cần mở ảnh lớn để đọc nhãn ở kích thước nội tuyến nhỏ; liên kết hiện đã có.
- Các sơ đồ giữ `in_review`, nhãn giản lược và giới hạn khoa học. Phần rà hình học/khoa học SVG riêng do agent sơ đồ phụ trách.

## Kiểm tra

- Tự chạy lại đúng hai file mục tiêu: `node --import tsx --test src/utils/lessonIllustrationsUI.test.ts src/utils/lessonIllustrationContent.test.ts` — **7/7 đạt**. Bao gồm gate thật qua SectionView/audio, node/sourceId đúng, hash tài nguyên, ghi công và bảo vệ đầu vào bài gốc.
- `git diff --check` — đạt.
- Đọc log `/workspace/work/illustrations-20261206/typecheck.txt`: `tsc --noEmit` hoàn tất không có lỗi; không chạy lại TypeScript hoặc full suite khi không có thay đổi mới từ lượt QA này.

Chưa kiểm trình duyệt thật, layout/rendering 375 px/sáng–tối, bàn phím, trình đọc màn hình hoặc âm thanh thực. Không tạo server, cài browser hoặc gán các phép kiểm CPU/SSR thành nghiệm thu thiết bị/giáo viên.
