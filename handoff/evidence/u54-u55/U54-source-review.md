# U54 — Cộng hoà Nam Phi, Bài 30–31 lớp 11

Đối chiếu ngày **17/11/2026**. Chỉ viết trong `/workspace/work/u54-u55`; không sửa checkout, không tạo commit hoặc triển khai.

## Đã xem SGK học sinh

Đã dùng `view_image` xem trực tiếp **14 ảnh** của Địa lí 11 Kết nối tri thức, mã **G1HHYD001h26**: mục lục tr.3 và toàn bộ tr.152–164. [Trình đọc OLM](https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998). URL từng ảnh trong `U54-draft.json` → `evidence.urls`; ảnh nằm ngoài checkout tại `U54-pages`.

| Bài | Tên/phạm vi | Trang | Mục chính / nhánh hiện có |
| --- | --- | --- | --- |
| geo11-b30 | Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Cộng hoà Nam Phi | 152–158 | 3 / 8 |
| geo11-b31 | Kinh tế Cộng hoà Nam Phi | 159–164 | 2 / 3 |

Giữ nguyên **5 topic / 11 subtopic**, ID, tên, nhãn đề mục và thứ tự. Không phát hiện nhánh thiếu ở cấp hiện có. B31 có a) Nông nghiệp, b) Lâm nghiệp, c) Thuỷ sản dưới II.1; bốn gạch đầu dòng Ngoại thương/Giao thông vận tải/Tài chính ngân hàng/Du lịch dưới II.3. Các cấp này được giữ đầy đủ trong body và summary nhánh mẹ, phù hợp schema một tầng subtopic. **B31 là bài kinh tế, không phải thực hành**; không tự gán phiếu báo cáo như nhiệm vụ in trong SGK.

Tr.165 đã tải nhưng chưa xem, là bảng thuật ngữ ngoài hai bài nên không tính vào 14 ảnh.

## Đầu ra

`U54-draft.json` gồm:

- Hai `AuthoredLesson` đầy đủ: overview/objectives/topics và mọi subtopic/body/summary/takeaways/application/alignment.
- Hai nguồn thêm: `g11-sgk-u54` và `g11-sa-gdp-u54`; giữ các source record cũ nguyên trạng.
- Bốn MCQ patches, chỉ explanation/sourceIds; đáp án B/C/D/A không thay đổi.
- Một case note cho `geo11-case-final2-2`: giữ cả lời giải U53, passage, dữ kiện, nhận định, đáp án T/F/T/F, liên kết và phạm vi. Root có thể thêm SGK U54 vào sourceIds.
- Hai evidence activities, mỗi bài một bảng/bốn lựa chọn/một đáp án/lời giải; không notebook. Dữ liệu lịch sử được ghi năm, đơn vị, nguồn và giới hạn làm tròn.

Script tạo nháp `build_u54.py` có bước polish riêng và đã chạy. Nội dung là lời văn tự học mới, không chép ảnh SGK vào sản phẩm.

## Nguồn chuyên môn thực sự đã đọc

1. [Government of South Africa — Geography and climate](https://www.gov.za/about-sa/geography-and-climate): đọc các phần the land, oceans/coastline, rivers/lakes, relief và climate. Nguồn dựa Yearbook 2015/16. Dùng địa hình, vị trí, hệ dòng ấm Mozambique–Agulhas phía đông/nam và Benguela lạnh phía tây; phân hoá mưa, đặc biệt Western Cape mưa mùa đông. Không dùng danh sách tám di sản, tên Swaziland hoặc các số sinh vật cũ như hiện trạng.
2. [USGS — South Africa](https://www.usgs.gov/centers/national-minerals-information-center/south-africa): đọc overview, minerals in national economy, mineral trade trong trang dữ liệu 2024. Dùng phân biệt sản xuất/khai khoáng, GDP, xuất khẩu; không lấy số 2024 thay bảng SGK 2020. Không nhận đã đọc toàn bộ trang dài.
3. [Statistics South Africa — P0441, GDP Q4 2024](https://www.statssa.gov.za/publications/P0441/P04414thQuarter2024.pdf): web tool trả 403, nhưng tải trực tiếp qua Python urllib thành công (1.163.448 byte). Đã chuyển PDF bằng `pdftotext` và đọc tr.2,8,9,19. Tr.2 tách tốc độ quý có điều chỉnh mùa vụ và giá cố định; tr.8 có ước tính năm và danh nghĩa; tr.9 có giá trị tăng thêm cùng thuế trừ trợ cấp; tr.19 giải thích cập nhật số liệu. Chỉ dùng cách đọc chỉ tiêu, không thay số SGK.

Các URL cũ Stats SA webpage `?p=18124`, Census2022 `?p=16716` trả403 qua web tool, không tính là đã đọc. USGS Gold MCS2022 PDF trả403 cả web và urllib; không dùng như bằng chứng đã đọc. SAWS FAQ chỉ trả nội dung rỗng, không tính là nguồn đã đọc đầy đủ. Nguồn g11-sa-water cũ không cần dùng để thêm khẳng định mới khi SGK và gov.za đã hỗ trợ câu giải thích khí hậu.

## Các điểm chính khi tích hợp

**B30:** Phần đất liền 22°–gần35° vĩ Nam, 17°–33°Đ và sáu nước tiếp giáp được ghi theo SGK; dùng chữ “vĩ Nam” để tránh nhầm N với Bắc. Mưa không có một mùa đại diện toàn quốc; phần lớn mưa mùa hạ, miền tây nam nổi bật mưa mùa đông, ven biển nam có chuyển tiếp. Khí hậu không chỉ do một dòng biển. Không đưa một con số độ cao trung bình gây xung đột: SGK diễn đạt cao nguyên khoảng2.000m, gov.za plateau trung bình1.200m với phạm vi địa hình khác; bản thảo chỉ giữ cấu trúc địa hình và ảnh hưởng.

Bảng30.1 là **trữ lượng2020**, không phải khai thác hằng năm: vàng5.000tấn, kim cương120triệu ca-ra, than53,2tỉtấn. Các tỉ trọng9,3/6,7/3,5% dùng ba mẫu số thế giới riêng; không cộng đơn vị hoặc tỉ trọng. Trữ lượng, sản lượng, doanh thu, lợi nhuận khác nhau.

Bảng30.2: dân số44,9→59,3triệu (2000→2020); dưới15tuổi35,2→28,7%, 15–64tuổi60,6→65,3%, 65+4,2→6,0%. Hoạt động tự tính dưới15: **44,9×35,2/100=15,8048triệu; 59,3×28,7/100=17,0191triệu**. Tỉ trọng giảm6,5điểm phần trăm nhưng số người tăng khoảng1,2triệu. Kết quả gần đúng từ số gốc làm tròn. Tỉ lệ tuổi không tự cho số có việc làm. Năm2020 dân thành thị67,4%, mật độ49người/km²; không đại diện mọi vùng. Bảng30.3 tuổi thọ58,5→65,3năm, học trung bình25+7,3→11,4năm; bình quân không thay hoàn cảnh từng người.

**B31:** GDP2020 hiện hành335,4tỉUSD và tốc độ−6,4% là hai chỉ tiêu riêng; không lấy tỉ số USD hiện hành để sửa tốc độ thực. Cơ cấu **2,5+23,4+64,6+9,5=100%**, hàng cuối là thuế sản phẩm trừ trợ cấp sản phẩm. Năm2000:2,6+28,2+61,2+8,0=100%. Dịch vụ tăng3,4điểm phần trăm, công nghiệp–xây dựng giảm4,8; riêng tỉ trọng chưa cho giá trị hay lợi nhuận. 64,6%GDP dịch vụ khác72,4%laođộng; không cộng hai mẫu số.

Không lặp lời SGK “sản xuất vàng lớn nhất thế giới” như thứ hạng hiện nay; chỉ nêu vai trò, sản lượng và yêu cầu chỉ tiêu/năm khi xếp hạng. Không lặp riêng Kép-tao là trung tâm tài chính lớn nhất vì chưa có thước đo, thời điểm đủ rõ. Vị thế G20 trong sách gắn2020; bản thảo tránh khẳng định “duy nhất châu Phi hiện nay”. Không cần đưa số thành viên mới để hoàn thành bài.

Bảng31.3: vàng189→96tấn, than257,2→248,1triệu tấn (2010→2020); kim cương8,9→8,2→8,5triệu ca-ra, không giảm đều hay tăng liên tục. Bảng31.4 hàng hoá+dịch vụ2020:93,2+78,3=171,5tỉUSD; cán cân93,2−78,3=+14,9; 2005 và2015 nhập siêu, nên không nói luôn xuất siêu. Dữ liệu khách quốc tế10,2triệu và doanh thu quốc tế8,4tỉUSD là năm2019, khácGDP.

## Giới hạn

Đã xác nhận ảnh SGK và tự tính các phép toán hoạt động. Chưa giáo viên nghiệm thu, chưa kiểm DOM, click, bàn phím, focus, bố cục, CSS hay WebGL. Root tích hợp, kiểm thử và phát hành. Không sửa baseline, engine, routes, nguồn cũ hoặc bất kỳ câu/nhận định/đáp án/dữ kiện nào.
