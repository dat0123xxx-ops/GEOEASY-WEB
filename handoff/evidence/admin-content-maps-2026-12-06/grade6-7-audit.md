# Rà soát nội dung lớp 6 và 7 — 06/12/2026

Đã đọc toàn bộ kiến thức, mục tiêu, trọng tâm, vận dụng, ví dụ, hướng dẫn tự kiểm, câu gợi mở, câu ôn sau bài, MCQ và cụm đúng–sai trong hai bank. Chỉ sửa các lỗi có thể chỉ ra cụ thể; không thay câu chữ hàng loạt để tăng số thay đổi.

| Phạm vi đã đọc | Lớp 6 | Lớp 7 |
|---|---:|---:|
| Bài học | 31 | 21 |
| Đề mục chính | 75 | 58 |
| Nhánh dưới đề mục | 53 | 61 |
| Câu gợi mở | 75 | 58 |
| Câu ôn sau bài | 98 | 83 |
| MCQ ngân hàng kiểm tra | 55 | 39 |
| Cụm đúng–sai | 8 | 8 |
| Nhận định đúng–sai | 32 | 32 |

## Những lỗi đã sửa

- **Lớp 6 Bài 4:** giữ nguyên mốc bản đồ hành chính SGK năm 2025, bổ sung hai ý cập nhật riêng tại 06/12/2026: 34 đơn vị cấp tỉnh gồm 25 tỉnh, 9 thành phố trực thuộc trung ương; Đồng Nai, Quảng Ninh và Bắc Ninh đã chuyển loại trong năm 2026. Gắn Nghị quyết 202/2025/QH15 và ba nghị quyết 30, 36, 39/2026/QH16. Không đưa điều chỉnh Hà Nội–Phú Thọ có hiệu lực 01/01/2027 thành hiện trạng.
- **13 câu gợi mở lớp 7:** thay tình huống lạc nội dung bằng tình huống đúng nhiệm vụ bài học và có đủ dữ kiện. Chẳng hạn, bài báo cáo kinh tế châu Á từng hỏi quan sát con suối; bài lịch sử Nam Phi hỏi so số dân; vị trí Nam Cực hỏi trường gần đường; đại phát kiến địa lí hỏi tưới bồn cây. Không đổi ID, số lựa chọn, vị trí đáp án hoặc cơ chế mở khóa.
- **Ba ví dụ:** chuyển ví dụ đổi giờ của 6B07 và mùa của 6B08 sang phần hệ quả; chuyển ví dụ tính mật độ của 7B06 sang phần phân bố dân cư. Học sinh không gặp ví dụ của đề mục tiếp theo trước khi mở phần đó.
- **Lời giải:** viết lại bốn nhận định của cụm đồng mức lớp 6 đang dính chữ–số, giữ phép tính và đáp án; thay cách gọi GDP/người là “giá trị sản xuất bình quân” trong một lời giải lớp 7 bằng phép tính GDP chia dân số và giới hạn của chỉ tiêu.

Không thấy lý do sửa các MCQ ngân hàng kiểm tra khác sau khi đối chiếu dữ kiện và đáp án. Các dữ kiện dân số, GDP, đô thị và rừng có mốc năm lịch sử được giữ đúng mốc. Cách xếp I-ran ở Nam Á trong lớp 7 được giữ vì bài ghi rõ cách phân nhóm của SGK; không tự thay bằng hệ phân vùng khác.

## Kiểm tra đã thực hiện

Script kiểm tra xác nhận toàn bộ ID, thứ tự và tên đề mục, nhánh, textbookAlignment, examScopes, số lượng/vị trí lựa chọn và đáp án giữ nguyên. Toàn bộ MCQ ngân hàng hai lớp không thay đổi. Tất cả sourceIds có khai báo; readingGroups khớp body, body đề mục chính khớp keyIdeas; từng ý lý thuyết không quá 45 từ. `git diff --check` không báo lỗi.

Danh sách từng đường dẫn, trước–sau và lí do nằm trong `grade6-7-changes.json`; thống kê và kết quả kiểm tra nằm trong `grade6-7-validation.json`. Đã ghi ngày biên tập 06/12/2026 cho 15 bài có sửa. Root phụ trách kiểm thử chung, dấu phiên bản bài học, build và phát hành. Không khẳng định đã có duyệt giáo viên, kiểm thử trình duyệt/thiết bị hoặc chứng nhận pháp lí hình học bản đồ.
