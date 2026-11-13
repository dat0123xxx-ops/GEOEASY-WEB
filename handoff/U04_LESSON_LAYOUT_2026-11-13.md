# GEOEASY U04 — Bố cục trang bài học

Ngày: 13/11/2026, Asia/Saigon. Nhánh: `codex/u04-lesson-layout`, tiếp nối U03 ở Site v12 và commit hồ sơ `b522322`. Đã phát hành U04 thành Site phiên bản 13, nguồn `3bb5eeeb9ea80639a67fd16a30b0f263832b6ca2`.

## Kết quả phát hành

Sites trả `succeeded`, deployment `appgdep_6af6d141692c8191b967ae662d8f9244`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_7800701a357c81918dc414860d526885`. Đã đọc lại saved version: số 13 và SHA nguồn khớp chính xác. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ nguyên quyền riêng cho chủ sở hữu; có thể cần Continue with ChatGPT.

Archive cục bộ từ cùng mã ứng dụng đã build có SHA-256 `33e5e49bc60945c57826081f6e9787f698bc2539e17570465a1247a6a7a3958e`. Hash lưu trữ do Sites trả là `sha256:18e92fe1756723857bcff894e800376b262d5e6dec83dabc540958f4201b8067`. Đã kiểm tra main phía server là tổ tiên v12, Git sạch, và remote HEAD khớp SHA nguồn sau khi đẩy. Thông tin xác thực mới chỉ truyền qua stdin ẩn và bộ nhớ tiến trình, không ghi vào mã/tài liệu.

Commit cập nhật hồ sơ sau phát hành chỉ chứa tài liệu; không dùng SHA hồ sơ thay SHA nguồn ở trên. Thành công triển khai chưa xác nhận nghiệm thu trình duyệt hoặc duyệt học thuật.

## Kết quả thực hiện

- Phần đầu bài gọn hơn, có nút Đọc bài, Ôn tập bài này, trạng thái nội dung và thông tin cập nhật. Giữ ghi chú SGK, thông báo lớp 11–12 và đường về danh mục. Công cụ Atlat/Địa cầu chuyển thành liên kết gọn, dùng cùng query quay về bài.
- Thanh Học chi tiết / Ghi nhớ nhanh tách rõ khỏi phần giới thiệu. Giữ khóa `geoeasy_learning_mode_pref`, cách khôi phục lựa chọn và hai nguồn kiến thức đang dùng.
- Cột đọc khai báo rộng tối đa 800 px; đoạn văn tối đa 70ch, cỡ thân bài 1rem và line-height 1,85. Mục kiến thức/vận dụng dùng màu và kích thước của U02, khoảng cách rõ hơn, nút hoàn thành có vùng chạm tối thiểu 44 px theo CSS. Chưa đo kích thước thực trong trình duyệt.
- Từ 1024 px, mục lục nằm cạnh cột đọc, bám dưới header và có cuộn riêng nếu dài. Màn hình hẹp có disclosure mục lục bám dưới header; tên mục hiện tại ở thanh mở. Mã xử lí đóng khi chọn mục hoặc Escape, trả tiêu điểm về summary khi Escape, và đóng khi chuyển sang bố cục máy tính.
- Một danh sách mục lục dùng chung cho hai bố cục, theo đúng thứ tự đọc: mục tiêu, kiến thức, minh họa, mô hình, vận dụng, nhớ nhanh, địa cầu, câu hỏi, nguồn. Chỉ thêm tính năng có thật, mỗi tính năng xuất hiện một lần, kể cả khi bài không có vận dụng hoặc có nhiều mục vận dụng. Bổ sung neo `section-takeaways`; giữ các ID cũ.
- Mã theo dõi vị trí đọc cập nhật mục hiện tại khi cuộn, đổi kích thước hoặc nội dung đổi chiều cao; gom phép đo theo animation frame và dọn listener/observer khi rời trang. Liên kết vào mô hình con vẫn chọn mục 3D cha. Dùng lại cơ chế mở phần thu gọn, tiêu điểm và giảm chuyển động hiện có.
- Tên mục và tên bài trước/sau được xuống dòng đầy đủ. Bảng so sánh có vùng cuộn ngang lấy được tiêu điểm và header cột có `scope`. Tiến độ chỉ tính các mục kiến thức/vận dụng có thật; giữ dữ liệu hoàn thành cũ và phản hồi thao tác.

## Phạm vi mã nguồn

Sửa `LessonDetailPage.tsx`, `LessonEngine.tsx`, `TableOfContents.tsx`, `LessonSectionView.tsx`. Thêm `lessonLayout.css`, `useActiveLessonSection.ts`, `lessonOutline.ts` và `lessonOutline.test.ts`.

Không sửa `src/content`, schema/khóa tiến độ, tiện ích lưu tiến độ và điều hướng đề mục, header/trang chủ, Atlat, Earth Viewer, các mô-đun 3D, minh họa, logo, tài nguyên, phụ thuộc hoặc cấu hình Site. Danh mục vẫn 196 mục, 340 câu, 56 cụm đúng–sai; 177 bài tạm duyệt và 19 bài chờ duyệt. Trạng thái học thuật không nâng sau thay đổi giao diện.

## Kiểm tra đã hoàn tất

| Kiểm tra | Kết quả |
| --- | --- |
| `npm run typecheck` | Đạt |
| `npm test` | 126 đạt; 0 lỗi, 0 bỏ qua |
| `npm run build` | Đạt; giữ cảnh báo chunk lớn đã biết |
| `git diff --check` | Đạt |
| 5 kiểm thử hồi quy mới | Thứ tự mục và công cụ không lặp; tính năng vắng mặt; đủ 196 bài; vị trí đọc với mục dài và offset; liên kết mô hình con chọn đúng mục cha |
| Render React/HTML tĩnh | 204 trạng thái: 196 bài Học chi tiết, 7 mẫu Ghi nhớ nhanh (mỗi lớp một bài), 1 lựa chọn chế độ hỏng trở về mặc định |
| Liên kết trong HTML tĩnh | Hai mục lục mỗi bài khớp nhau; mỗi đích có một ID theo thứ tự đọc; toàn bộ ID không trùng; bài trước/sau, query quay về từ Atlat/3D và trạng thái duyệt giữ đúng |
| Hai fixture bổ sung | Tiến độ mục lục bỏ ID hoàn thành cũ không còn tồn tại; bảng so sánh có vùng lấy tiêu điểm và scope cột |
| Bản dựng/CSS | 4 tham chiếu tài nguyên cục bộ ở trang vào đều tồn tại; CSS bố cục được xuất, không thiếu định nghĩa biến dùng mới; các đường dẫn nguồn cần giữ không đổi |

Bằng chứng ở `handoff/evidence/u04-*`. Kiểm tra render dùng React server, bỏ CSS và thay callback feedback bằng stub để không cần portal; không chạy effect hoặc điều khiển trình duyệt. HTML và hàm chọn vị trí đã kiểm tra không chứng minh bố cục, cuộn, tiêu điểm hay bấm thật hoạt động trên thiết bị.

Build: chunk trang bài học khoảng 116,48 kB (gzip 32,28 kB); chunk nội dung vẫn tải riêng khoảng 1.148,56 kB. Không tối ưu chia bundle hoặc tải mô hình trong U04.

## Giới hạn nghiệm thu và phát hành

Môi trường managed không cung cấp `cua_repl.js`. Theo [Sites SKILL.md](skill://plugin_connector_1p_689987207de08191979cf68eca2941c6/sites/SKILL.md): “If `cua_repl.js` is unavailable, skip browser QA: do not start a preview server, install a browser, or improvise another browser-control path.” Vì vậy chưa nghiệm thu hình ảnh và thao tác ở 375 px, máy tính, sáng/tối, bàn phím hoặc giảm chuyển động. Các kiểm tra độc lập ở trên hoàn tất; phát hành thành công không thay nghiệm thu trình duyệt.

Khi có công cụ hỗ trợ, thử mục lục dài, cuộn qua mục dài, bấm và Escape trên điện thoại, đổi kích thước, tiêu điểm không bị che bởi header/mục lục, chuyển hai chế độ, bảng ngang, khôi phục đánh dấu hoàn thành và các đường mở lại bài từ 3D/Atlat. Giữ cùng Site và quyền riêng cho chủ sở hữu. Không chuyển mã hoặc tài liệu lên GitHub.

## Bước tiếp theo

U05: rà soát nội dung lớp 6 nhóm 1, Bài 7, 8, 9, 10, theo lịch cập nhật nhỏ. U07 tiếp tục phần animation; camera/trục/zoom Earth Viewer giữ ở đợt tinh chỉnh cuối.
