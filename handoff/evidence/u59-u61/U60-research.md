# U60 — lớp 12, Bài 20–23

Bản thảo nội bộ ngày 17/11/2026, chưa nghiệm thu giáo viên. Chỉ nghiên cứu và tạo tệp `U60-*` trong `/workspace/work/u59-u61`; không sửa checkout, Git, giao diện Mono, phụ thuộc, baseline duyệt hoặc triển khai.

Đã dùng workflow nghiên cứu có giới hạn của skill Sites; đọc `AGENTS.md`, `START_HERE.md`, `handoff/CURRENT_STATE.md`, `handoff/ROADMAP.md`, `handoff/CONTENT_RULES.md`, schema bài lớp 12 và `src/types/visualLearning.ts`. Đối chiếu mẫu `U57-final.json`. Bộ nguồn lớp 12 đầu vào có 34 nguồn; bản thảo chỉ đề nghị thêm bốn nguồn riêng, giữ nguyên mọi nguồn cũ.

## Phạm vi đã xem trực tiếp

Nguồn SGK học sinh Kết nối tri thức, [bản điện tử cập nhật 2026](https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859). Native web mở trang sách; dùng cache do root chỉ định để định vị URL. URL ảnh lấy từ `urls.json` ở chỉ số `page - 1`, tải bằng `urllib.request`. Đã gọi `view_image` thật cho từng ảnh sau, không chỉ đọc HTML/alt:

| Phần | Trang đã xem | Kết quả cấu trúc |
| --- | --- | --- |
| Mục lục | 3 | B20 bắt đầu 87; B21 90; B22 96; B23 102; B24 103 |
| Bài 20 | 87–89 | I Vai trò; II sáu nhân tố, đủ nhãn 1–6 |
| Bài 21 | 90–95 | I sáu loại hình; II.1 Bưu chính, II.2 Viễn thông; Bảng 21.1–21.2 và bản đồ 21.1 |
| Bài 22 | 96–101 | I.1 Nội thương, I.2 Ngoại thương; II.1 Sự phát triển ngành du lịch, II.2 Phân hoá lãnh thổ du lịch, II.3 Du lịch với phát triển bền vững; bảng/biểu đồ/bản đồ và chú thích |
| Bài 23 | 102 | I Nội dung, II Nguồn tư liệu, III Gợi ý thực hiện; hai lựa chọn và bốn ý gạch đầu dòng |

Tổng **17 ảnh**. `evidence.pagesViewed` và `evidence.urls` trong JSON ghi đầy đủ số trang và URL chính xác. Không đưa ảnh SGK vào ứng dụng hay học liệu phân phối.

## Thay đổi đề nghị

Giữ bốn mã bài, chín `topicID` và thứ tự. Giữ toàn bộ 17 nhánh đầu vào; chỉ bổ sung hai nhánh đánh số thật ở B21 II: Bưu chính và Viễn thông. Kết quả có 19 nhánh. B20 II, nhánh 4/6 và B22 II nhánh 1/2 được hoàn chỉnh nhãn SGK. Hai cấp sâu a/b của B22 nằm trong `body`/`summary`; các vai trò ở B20 và bốn gợi ý ở B23 vẫn là nội dung văn bản, không tạo đề mục giả.

Thông báo sớm ban đầu từng nói B21 thiếu Đường ống. Đây là nhận định sai do output đọc bị cắt, đã đính chính với root trước khi soạn. Checkout vốn có đủ sáu loại hình và bản thảo giữ nguyên thứ tự đó.

Viết lại đủ `overview`, `objectives`, `takeaways`, `application` và mọi `body`/`summary`, có nguồn cho các lớp nội dung. Có bốn hoạt động `evidence`, mỗi hoạt động có bốn lựa chọn, một đáp án 0–3, bảng hoặc bằng chứng và lời giải; B23 có phiếu bốn trường khớp bốn ý SGK. Dữ liệu SGK và tình huống giả định đều có nhãn phạm vi rõ.

Rà bảy MCQ liên quan, chỉ đề nghị `explanation`/`sourceIds`; không sửa câu dẫn, lựa chọn, đáp án, dữ kiện, liên kết hoặc phạm vi thi. Case `g12-mid2-case2` chỉ có ghi chú và đề nghị nguồn; **root giữ toàn bộ lời giải cũ**.

## Dữ liệu và giới hạn cần giữ

- B20: 42,4% là tỉ trọng dịch vụ trong GDP năm 2024, không phải tốc độ tăng.
- Bảng 21.1 đo **hàng hoá vận chuyển bằng nghìn tấn**, không đo luân chuyển. Đường bộ 2010/2024 là 587.014/2.029.957; đường sắt 7.862/5.092. Đường sắt giảm nên không nói mọi loại hình đều tăng. Bảng không có cột đường ống.
- Luân chuyển bằng lượng hàng nhân cự li, đơn vị **tấn.km**. MCQ 20 × 150 = 3.000; case 60 × 200 = 12.000 và 60 × 250 = 15.000. Luân chuyển lớn hơn do tuyến dài hơn chưa chứng minh hiệu quả; phương án 14 giờ vượt hạn 12 giờ.
- Số cảng/sân bay ghi đúng mốc SGK 2024: 34 cảng biển, 296 bến; 23 cảng hàng không, 12 quốc tế. Tên hệ thống cảng Bà Rịa – Vũng Tàu giữ theo ngữ cảnh 2024. Không cộng sân bay đang xây dựng vào cơ sở khai thác.
- Bảng 21.2: doanh thu bưu chính/viễn thông dùng nghìn tỉ đồng; thuê bao dùng triệu thuê bao. Thuê bao không phải số người. Bảng không nêu hệ giá ngay cạnh số, nên chưa suy tăng trưởng thực.
- Hình 22.1 ghi **giá hiện hành**: 1.677,3/3.223,2/4.847,6/6.447,4 nghìn tỉ đồng các năm 2010/2015/2020/2024. Không đổi thành tăng khối lượng thực.
- Bảng 22.1: năm 2024 xuất 405,9; nhập 381,0; tổng 786,9; cán cân +24,9 tỉ USD. Cán cân các năm 2010/2015/2020/2024 là −12,6/−3,7/+19,8/+24,9; không nói cả chuỗi đều xuất siêu. Xuất khẩu FOB và nhập khẩu CIF theo phương pháp thống kê, giữ chuỗi SGK thay vì ghép thông cáo sơ bộ.
- Bảng 22.2 chỉ gồm khách và doanh thu **do cơ sở lữ hành phục vụ**, không gồm khách Việt Nam đi nước ngoài. Tổng khách dùng triệu lượt người; doanh thu dùng nghìn tỉ đồng. Không thay bằng series khách quốc tế nhập cảnh, tổng khách nội địa hoặc tổng thu toàn ngành. Năm 2024 dòng tổng 33,6, hai dòng thành phần 23,0 và 10,7 cộng thành 33,7. Chưa có số gốc để xác định chính xác nguyên nhân; giữ số, ghi sai khác 0,1 và không suy cơ cấu chính xác từ các số này.
- Bản đồ năm 2024 trong SGK 2026 dùng nhiều địa danh, địa giới cập nhật. Không ghép số tỉnh/vùng cũ với địa giới mới. Phân biệt hiện trạng, cơ sở được công nhận, tiềm năng và định hướng/quy hoạch.
- Doanh thu khác lợi nhuận; kim ngạch khác giá trị tăng thêm trong nước. Không chứng minh thu nhập cộng đồng hoặc bảo tồn chỉ từ số lượt khách tăng.

## Nguồn phương pháp thực đọc

Các trang sau đã mở bằng native web tool. Chỉ thêm nguồn khi dùng, giữ định danh nguồn cũ:

1. [NSO: Khối lượng hàng hoá vận chuyển và luân chuyển](https://www.nso.gov.vn/du-lieu-dac-ta/2019/12/htcttkqg-khoi-luong-hang-hoa-van-chuyen-va-luan-chuyen/): đọc định nghĩa tấn/cự li. Công thức không hiển thị trong lớp văn bản, nên mở thêm nguồn 2. Giữ `g12-transport`.
2. [Hướng dẫn của Cục Thống kê cho Phiếu 2.3/DN-MAUVTKB](https://xaydungchinhsach.chinhphu.vn/dieu-tra-doanh-nghiep-2025-huong-dan-cach-ghi-phieu-so-23-dn-mauvtkb-119250401143054403.htm): đọc mục hàng hoá, phép nhân lượng hàng với cự li và đơn vị tấn.km. Thêm `g12-gso-transport-guide-u60`; không dùng biểu mẫu như kết quả.
3. [NSO: Phương pháp thống kê thương mại](https://www.nso.gov.vn/du-lieu-dac-ta/2019/03/giai-thich-thuat-ngu-noi-dung-va-phuong-phap-tinh-mot-so-chi-tieu-thong-ke-thuong-mai/): tổng bán lẻ/doanh thu tiêu dùng, xuất FOB/nhập CIF, cán cân. Thêm `g12-nso-trade-methods-u60`; không dùng ngưỡng pháp lí cũ cho chợ/siêu thị.
4. [NSO: Cán cân thương mại hàng hoá](https://www.nso.gov.vn/du-lieu-dac-ta/2023/11/htcttkqg-can-can-thuong-mai-hang-hoa/): xác nhận dấu xuất/nhập siêu; không thêm nguồn trùng vì nguồn 3 đã hỗ trợ cùng phương pháp.
5. [NSO: Phương pháp thống kê du lịch](https://www.nso.gov.vn/du-lieu-dac-ta/2019/10/giai-thich-thuat-ngu-noi-dung-va-phuong-phap-tinh-mot-so-chi-tieu-thong-ke-du-lich/): doanh thu lữ hành, khách nội địa, bình quân một lượt/ngày khách. Thêm `g12-nso-tourism-methods-u60`; không lấy định nghĩa này để khẳng định mọi series khách có cách ghi nhận giống nhau.
6. [World Bank: Viet Nam 2045 — Trading Up](https://www.worldbank.org/en/country/vietnam/publication/viet-nam-2045-trading-up-in-a-changing-world): đọc giá trị trong nước, chuỗi giá trị và nâng công đoạn; chỉ dùng cơ chế cho MCQ, không đưa các tỉ lệ khảo sát vào bài. Giữ `g12-trade`.

Nguồn SGK thêm riêng `g12-sgk-u60`; tổng nguồn đề nghị thêm là **4**. Không claim đã mở cổng du lịch hoặc đọc lại mọi nguồn cũ.

## Tạo và kiểm tra

Chạy `python /workspace/work/u59-u61/U60-compose.py` để tái tạo `U60-draft.json`. Script kiểm đủ bài/mục/nhánh, giữ thứ tự ID, nguồn hợp lệ, giới hạn patch MCQ, bốn hoạt động có lựa chọn/đáp án/bằng chứng và phiếu B23 bốn trường; kiểm phép tính ngoại thương, luân chuyển, sai khác tổng khách. Kiểm cú pháp JSON độc lập và rà Unicode NFC/khoảng trắng ở nội dung.

Kết quả chạy cuối và kiểm JSON ghi trong `U60-validation.json` và `U60-compose.log`. Đây là kiểm dữ liệu bản thảo, không thay typecheck/build ứng dụng, QA trình duyệt, rà soát giáo viên hoặc xác nhận phát hành.
