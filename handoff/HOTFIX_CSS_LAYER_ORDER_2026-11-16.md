# Sửa hồi quy giao diện do thứ tự CSS — 16/11/2026

Yêu cầu của người dùng: sửa lỗi giao diện trong ảnh Cốc Cốc. Ảnh cho thấy tiêu đề trang chủ thu nhỏ, menu dính chữ, nút và thẻ mất khoảng đệm. Nhánh `codex/fix-global-css-layer-order`, mốc hồ sơ `6b3dca25d6db02da3e13fa5558923df1efc1cefe`; ứng dụng trước đợt là v37, source `5e2b4ae775fd32767038b540604aacbb52b935cb`. Đây là bản sửa của U36, không bắt đầu U37 hoặc thêm một đơn vị vào lịch 69 đợt.

## Nguyên nhân và thay đổi

Trong v37, main.tsx import App trước index.css. App mới nhập ThreeDRouteBoundary, component đó nhập threeDLibrary.css, đăng ký layer components trước khi Tailwind đăng ký base. Vì vậy reset mặc định trong base có ưu tiên cao hơn các normal rules của components dù selector component cụ thể hơn. Nó ghi đè padding/margin về 0, cỡ và độ đậm heading về inherit. Bản cập nhật thư viện 3D đã làm phát sinh hồi quy này.

Đối chiếu archive v36/v37 xác nhận:

| Bản web | Thứ tự đăng ký layer lần đầu | Kết quả |
| --- | --- | --- |
| v36 | properties → theme → base → components → utilities | Base đứng trước components |
| v37 | components → properties → theme → base → utilities | Base ghi đè components |
| Bản sửa | properties → theme → base → components → utilities | Khôi phục thứ tự ưu tiên |

Chỉ đổi bootstrap: import index.css đầu tiên trong main.tsx, trước App và các stylesheet tính năng. Thêm chú thích giải thích lí do. Giữ CSS của boundary để trạng thái tải/lỗi vẫn có định dạng; không thêm !important hoặc sửa rời từng tiêu đề/nút. Toàn bộ CSS nguồn và component markup giữ nguyên; không đổi nội dung học, dữ liệu tiến độ, routes, theme, U35/U36, mô hình hoặc tài nguyên.

Thêm một kiểm thử hồi quy tạo build production mới trong bộ nhớ với Vite, đọc stylesheet được index.html thực sự tham chiếu rồi kiểm thứ tự đăng ký layer. Xử lí cả @layer a,b,c; và block @layer a{…}, không hardcode hash hoặc đọc nhầm dist cũ. Kiểm thử đã chạy trước khi sửa và thất bại đúng thứ tự v37; sau sửa đạt trong toàn bộ npm test.

## Xác minh

Typecheck, **248 kiểm thử** (0 lỗi/skip), build đạt. Audit CSS production hiện tại cho thứ tự đúng; bảy tập khai báo của h1 trang chủ, section hero, nav link, nút, nút lớn, thẻ chọn lớp và thẻ cấp học giống hệt v37 — chỉ ưu tiên cascade thay đổi. CSS entry có hash mới để trình duyệt nhận bản sửa. Bốn tham chiếu nội bộ trong entry build có file.

Đã so Git: ngoài main.tsx chỉ thêm file test; CSS, toàn bộ nội dung, câu hỏi, baseline, markup các trang, routes/storage, U12/G01/U20/U29/U35/U36, engine/camera/trục/zoom/GLB và phụ thuộc không đổi. Nghiên cứu đối chiếu được rà độc lập ở phạm vi đọc nguồn/build; người sở hữu checkout sửa và phát hành.

Môi trường vẫn thiếu cua_repl.js và công cụ trình duyệt được hỗ trợ; theo hướng dẫn Sites không mở preview hoặc cài browser thay thế. Audit xác nhận lỗi thứ tự CSS từ ảnh đã được xử lí ở production bundle, không thay kiểm tra ảnh/computed layout/Cốc Cốc, màn hình 375 px, click/focus hay 3D thực. Ảnh của người dùng là bằng chứng lỗi trước sửa, không phải ảnh nghiệm thu bản sửa.

## Phát hành

Đã phát hành Site v38, source `3d8eed87a915df6c5b01e268e824b385f9aba722`, deployment `appgdep_6afb231082a08191a7b416f63c591f4a`. Khi khôi phục checkout cho U37, công cụ Sites xác nhận lại version 38/source/deployment và archive 45 file, content hash `sha256:5789698f47bc45a499f9e3ad40d1e5b00ebf642bd54972ecc9821d9fbbbc0254`. Quyền riêng cho chủ sở hữu giữ nguyên.

## Kế hoạch giữ nguyên

36/69 đợt = 52,2%; giai đoạn 5 hoàn tất 7/7, tiếp theo U37 thuộc giai đoạn 6. 196 mục/340 MCQ/56 case/93 minh hoạ; 106 provisional/90 in_review. Bản sửa này không tăng số đợt kế hoạch, không thay trạng thái duyệt học thuật. Lớp 9 có học liệu bổ trợ 88, không đổi thành chủ đề SGK.
