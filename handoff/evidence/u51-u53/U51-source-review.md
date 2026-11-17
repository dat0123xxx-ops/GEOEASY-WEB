# U51 — Bài 20–22, Liên bang Nga

Bản thảo: `U51-draft.json`. Chỉ ghi ngoài checkout, không sửa ứng dụng, ngân hàng câu hỏi hoặc phát hành. Ngày đối chiếu: 2026-11-17.

## Bằng chứng đã đọc

Đã mở trực tiếp bằng `view_image` từng ảnh trong `U51-pages`: trang **3 và 97–113**, tổng **18 ảnh**. Lần gọi bốn ảnh trước đó bị tràn đầu ra không được tính; sau đó đã xem lại riêng từng ảnh. URL từng trang lưu trong `evidence.urls` của JSON, lấy đúng từ cache `U47-pages/urls.json`. Không đưa ảnh sách vào repo/web.

Mục lục xác nhận:

- `geo11-b20`: **Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Liên bang Nga**, trang 97–104. Ba mục lớn; mục II có đủ sáu nhánh; mục III có hai nhánh.
- `geo11-b21`: **Kinh tế Liên bang Nga**, trang 105–112. Hai mục lớn; mục I có ba nhánh. Đã bao phủ đầy đủ các tiểu mục a/b/c của nông–lâm–thuỷ sản và a/b/c/d của dịch vụ, giữ nhãn trong body để không làm sai quan hệ phân cấp của schema một tầng.
- `geo11-b22`: **Thực hành: Tìm hiểu về công nghiệp khai thác dầu khí của Liên bang Nga**, trang 113. Ba mục in: Nội dung; Nguồn tư liệu; Thông tin tham khảo. Nhiệm vụ chính là vẽ biểu đồ khai thác 2000–2020 và nhận xét. Xuất khẩu là bảng tham khảo để đối chiếu thêm.

Giữ nguyên toàn bộ main topic IDs, thứ tự, số mục và số nhánh có sẵn. Không thêm nhánh tự đặt thành đề mục sách.

## Sửa nội dung cần chú ý

1. Bảng 21.4 trang 111–112 chọn **Trung ương, Trung tâm đất đen, U-ran, Viễn Đông**. Bản cũ dùng Tây Xi-bia thay Trung tâm đất đen. Đã sửa trong body/summary; Tây Xi-bia vẫn đúng khi giải thích phân bố ngành và bản đồ.
2. B20 phân biệt mốc **I-ê-nít-xây** dùng chia phần tự nhiên phía Tây/phía Đông với **U-ran** giữa châu Âu/châu Á và khi đối chiếu dân cư. Không nhầm hai cách phân chia.
3. Diện tích, đường biên và con số 14 nước tiếp giáp được ghi rõ **theo phạm vi bản đồ SGK**, không dùng xác nhận địa giới hay các vấn đề hiện nay. Các số liệu dân cư, rừng, khoáng sản gắn mốc sách, chủ yếu 2020.
4. **Bảng 20.3 trang 104 có nhãn năm mâu thuẫn**: tên bảng ghi 2000/2020, cột ghi 2010/2020. Bản thảo ghi rõ giới hạn; không tự sửa năm hoặc dùng cặp số đó trong bài tập định lượng. Cần giáo viên đối chiếu bản in chuẩn.
5. Hồ Bai-can: bỏ cách gọi “lớn nhất” thiếu tiêu chí. Đã đọc UNESCO để dùng “sâu nhất thế giới”, giá trị nước và sinh thái; không suy diện tích từ độ sâu.
6. Giữ con số SGK GDP 2020 **khoảng 1,5 nghìn tỉ USD**. World Bank API được đọc riêng để xác nhận cách hiểu **GDP danh nghĩa theo giá hiện hành quy ra USD, không PPP**. API hiện trả 1.49307589436214 nghìn tỉ USD cho 2020, metadata lastupdated 2026-11-11; đó là chuỗi có thể hồi tố, không thay con số sách hay gọi là GDP 2026.
7. Không chuẩn hoá các tỉ trọng ngành sách nêu thành 100%; chưa có đủ phạm vi hạch toán để tự thêm “còn lại”.

## Nguồn mới — 3 records

- `g11-sgk-u51`: SGK trên OLM, mục lục và toàn bộ trang 97–113. Đây là nguồn trực tiếp cho nội dung và bảng lịch sử. Nguồn BP 2022 là nguồn **in trong SGK**, chưa đọc bản BP gốc; không tuyên bố kiểm độc lập BP.
- `g11-wb-gdp-u51`: API World Bank dữ liệu 2020 và metadata `NY.GDP.MKTP.CD`. Hai phản hồi thực tế đã lưu: `U51-wb-gdp-2020.json`, `U51-wb-gdp-meta.json`. Trang `data.worldbank.org` bị 429 nên không ghi là đã đọc trang đó.
- `g11-baikal-u51`: https://whc.unesco.org/en/list/754/ — mở thành công, đã đọc phần mô tả và Justification for Inscription. Chỉ dùng diễn giải ngắn; không dùng hình nguồn.

Giữ mọi source cũ trong ngân hàng; JSON chỉ đề nghị thêm ba record mới và gán nguồn thực sự hỗ trợ.

## Tính lại độc lập

Dùng `decimal.Decimal`, tách đơn vị và mẫu số:

- Thương mại 2000: 114,4 − 62,4 = **52,0 tỉ USD**; 2020: 381,0 − 304,6 = **76,4 tỉ USD**; chênh lệch xuất siêu = **24,4 tỉ USD**.
- Khai thác dầu 2000–2020: 524,4 − 326,7 = **197,7 triệu tấn**; tăng **60,5142…%**, làm tròn **60,5%**. Chỉ số 2000 = 100 là **160,5**, không nhầm với tỉ lệ tăng.
- Khai thác khí 2000–2020: 557,6 − 537,1 = **20,5 tỉ m³**; tăng **3,81679…%**, làm tròn **3,8%**; chỉ số **103,8**.
- Dầu giảm giữa 2015–2020 dù 2020 vẫn cao hơn 2000; khí cao nhất trong bốn mốc ở 2010, dầu ở 2015. Không mô tả hai chuỗi là tăng liên tục.
- Tỉ số xuất khẩu/khai thác 2020: dầu 238,6/524,4 × 100 = **45,4996…% ≈ 45,5%**; khí 239,5/557,6 × 100 = **42,9519…% ≈ 43,0%**.
- MCQ giả định 80→100: (100−80)/80 × 100 = **25%**, chỉ số phát triển **125%**. Không đổi đề hoặc khoá.
- Case dùng chung Q = 10: A = 5×10+20 = **70**; B = 3×10+50 = **80**. Bộ a=true, b=false, c=true, d=false đúng; không cần sửa dữ kiện/khoá. Chỉ gửi caseNotes để root xử lí.

Không suy doanh thu, lợi nhuận hay mức bền vững chỉ từ lượng; không coi khai thác trừ xuất khẩu là tiêu dùng trong nước khi thiếu nhập khẩu, tồn kho và chuyển đổi.

## Phạm vi đầu ra và kiểm tra

JSON gồm **3 full lessons**, **3 sourcesToAdd**, **5 MCQ explanation/source patches**, **1 case note**, **3 evidence activities**, trong đó B22 có **1 phiếu 4 trường label/hint**. Bài tập lần lượt kiểm mật độ/mẫu số dân cư, cán cân thương mại và tỉ số xuất khẩu/khai thác. Không sao chép bộ số giả định MCQ sang activity mới.

Đã kiểm JSON parse, main IDs/thứ tự/nhãn/số nhánh so với baseline, body/summary/source của mọi topic/subtopic, sectionIds hợp lệ, mỗi activity đúng grade/kind/date và có bốn lựa chọn khác nhau cùng đáp án 0–3. Phiếu B22 đủ bốn trường. Nội dung giao diện đã dọn khoảng trắng bình thường. Đây là kiểm bản thảo; root chịu trách nhiệm tích hợp, build và kiểm tra giao diện.

Giới hạn còn lại: đối chiếu SGK điện tử không tương đương giáo viên duyệt nội dung. `verified_outline` chỉ xác nhận cấu trúc; giữ rõ trạng thái chờ duyệt và không tự tuyên bố toàn bộ website đã hoàn tất.
