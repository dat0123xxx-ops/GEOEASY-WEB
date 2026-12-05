# Ảnh và sơ đồ minh họa học liệu — 06/12/2026

Đã rà toàn bộ196 bài/mục lớp 6–12, chọn hình phục vụ quan sát và giải thích tại đúng đề mục. Đợt này bổ sung **21 ảnh thật +8 sơ đồ SVG gốc**, dùng tại **85 vị trí trong68 bài**. Các bản đồ, mô hình3D và hoạt động đọc dữ kiện hiện có vẫn được giữ; không thêm ảnh trang trí vào mọi bài chỉ để đủ số lượng.

## Học liệu được bổ sung

Ảnh thật: các-xtơ Hạ Long, ruộng bậc thang Mù Cang Chải, đồng bằng sông Cửu Long, lúa nước, cà phê gần Đà Lạt, điện gió Bạc Liêu; rừng mưa, xa van, hoang mạc, vịnh hẹp, băng Nam Cực, san hô, khúc uốn sông, đá uốn nếp, dung nham; cảng Xin-ga-po, công nghiệp và đô thị Nhật Bản, mỏ than Ô-xtrây-li-a, mỏ đồng Chi-lê, tưới tròn tại A-rập Xê-út.

Tám sơ đồ tự vẽ: ba tầng đất, mạng sông/phụ lưu/chi lưu/lưu vực, nước trong lỗ rỗng đất đá, hai ví dụ cấu trúc rừng, xử lí/tái sử dụng một phần vật chất chăn nuôi, hai nguồn thuỷ sản và chuỗi sản phẩm, hơi nước–mây–mưa, sóng/thuỷ triều/dòng biển. Đây là hình khái quát có quy ước và giới hạn; không phải sao chép ảnh SGK hoặc ảnh chụp thực tế.

## Vị trí và cách học

Hình nằm trong phần kiến thức chính hoặc nhánh con có liên quan, chỉ dựng thẻ ảnh khi học sinh trả lời đúng câu mở đề mục. Chú thích và hướng dẫn quan sát được đọc cùng thứ tự phần học chính; khi còn khóa không tải hình và không đọc chú thích. Mỗi hình có mô tả thay thế, kích thước khai báo, lazy loading, nguồn/tác giả/giấy phép và liên kết xem ảnh lớn. Ảnh lỗi vẫn giữ mô tả và ghi công; ảnh không bị cắt mất phần quan sát. Tiêu đề hình không trở thành đề mục h3/h4 SGK.

Giữ địa điểm đúng với ảnh: không gọi mỏ đồng là mỏ than, không gán ảnh Ô-xtrây-li-a hoặc Tô-ky-ô cho Việt Nam. Ảnh lúa chỉ xác nhận Việt Nam nên không dùng chứng minh riêng một vùng lúa. Ảnh vệ tinh có thời điểm và lưu ý xử lí; không suy dân số, năng suất, chất lượng nước hoặc xu thế khí hậu từ một ảnh.

## Nguồn và quyền sử dụng

Từng ảnh được kiểm nguồn và giấy phép tại Commons/USGS/ESA/NASA; có tác giả, trang nguồn, giấy phép, thông báo thu nhỏ/nén, hash và kích thước. Ghi công cạnh hình và lưu đầy đủ tại `public/assets/geoeasy/lessons/photos/ATTRIBUTION.json`, `NOTICE.md`. Các bản WebP giữ giấy phép tương ứng, gồm ShareAlike; giấy phép mã ứng dụng không thay giấy phép ảnh. Ảnh chỉ thu nhỏ/nén, giữ toàn khung; không chỉnh màu hay dựng lại nội dung.

Tổng ảnh21 file **1.108.434byte**, SVG8 file **40.700byte**. Bản gốc, ảnh loại bỏ và PNG xem thử nằm ngoài gói web; không sao chép ảnh SGK vào ứng dụng. Sơ đồ do GEOEASY tự biên soạn theo kiến thức có nguồn, vẫn chờ giáo viên duyệt.

## Kiểm định

- 544/544 kiểm thử toàn hệ thống, typecheck và11 kiểm tra sau rà cuối đạt.
- Kiểm85 vị trí với lessonId/sectionId/subtopicIndex và sourceIds của node; mọi hình được dùng và tải từ tài nguyên cục bộ.
- Kiểm21 WebP bằng hash/giải mã/kích thước, xem ảnh thật và ghép tấm để QA;8 SVG qua XML/render librsvg và xem từng hình. Đã sửa gradient nước ngầm, mức giếng và nhãn chạm nhau.
- Kiểm nguồn/giấy phép, alt/chú thích, lỗi tải ảnh, giữ hình/chú thích sau gate, audio đúng thứ tự, không đổi heading SGK.
- Toàn bộ7 bank bài học, câu hỏi/đáp án/nguồn, curriculum, hierarchy/baseline và lockfile khớp mốcab0f73b. Mã câu hỏi, revision lưu đáp án và lịch sử học không thay. Chỉ68 model hiển thị được thêm hình/ngày cập nhật;128 model còn lại khớp fingerprint v91. Fixture lịch sử giữ nguyên.

Chưa thay kiểm thử bằng trình duyệt/thiết bị thật hoặc nghiệm thu của giáo viên bằng kết quả Node/SSR. Trạng thái hình là `in_review`; không tự chốt học thuật/U109/U110/V1/22of24/hiệu chuẩn. Kết nối Cloudflare chưa được xác nhận; GitHub duy nhất vẫn GEOEASY-WEB/main và Site hiện tại giữ riêng cho chủ sở hữu.

Chi tiết: `handoff/evidence/lesson-illustrations-2026-12-06/content-audit.json`, inventory196 dòng, nguồn/giấy phép và báo cáo QA trong cùng thư mục. Bản dựng, ngân sách và biên nhận triển khai được ghi sau khi phát hành thành công.

## Biên nhận phát hành

Sites v92 đã succeeded tại https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site, giữ quyền riêng cho chủ sở hữu. Source a2b1c362f95a4c231585980d2391c0944d1171d5 khớp bản dựng sạch và phiên bản đã lưu. GitHub CI47548759693 thành công đầy đủ, gồm kiểm giọng Việt WASM thật. Build149file, gói151file/33.122.073byte (dưới32MiB), mọi hash đã kiểm và ba ngân sách mã đạt. Biên nhận source/archive/native và CI nằm trong thư mục evidence. Sau phát hành chỉ ghi thêm hồ sơ, không phát hành lại vì commit tài liệu.
