# U53 — nghiên cứu và bản thảo Bài 26–29 lớp 11

Ngày đối chiếu: **17/11/2026**. Chỉ soạn trong `/workspace/work/u51-u53`, không sửa checkout, không triển khai. Đầu ra: `U53-draft.json`; script tái tạo `build-u53.py`; ảnh chỉ lưu trong `U53-pages` ngoài checkout.

## Đã xem trực tiếp SGK học sinh

Đọc SGK Địa lí 11 Kết nối tri thức, mã **G1HHYD001h26**, bản OLM tại [trình đọc](https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998). **Đã dùng `view_image` xem đủ 22 ảnh: trang 3 và 131–151**. Trang 3 là mục lục. Không dựa riêng vào lời giải hoặc trạng thái `verified_outline`. URL từng trang được lưu đầy đủ trong `evidence.urls` của JSON.

| Bài / mã | Tên và phạm vi xác nhận | Trang | Main / nhánh cấp hiện có |
| --- | --- | --- | --- |
| B26 / geo11-b26 | Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Trung Quốc | 131–138 | 3 / 8 |
| B27 / geo11-b27 | Kinh tế Trung Quốc | 139–147 | 2 / 5 |
| B28 / geo11-b28 | Thực hành: Viết báo cáo về sự thay đổi của kinh tế vùng duyên hải Trung Quốc | 148–149 | 4 / 0 |
| B29 / geo11-b29 | Thực hành: Tìm hiểu về kinh tế của Ô-xtrây-li-a | 150–151 | 4 / 0 |

Giữ nguyên **13 main topics, 13 subtopics, tất cả mã, tên cấp hiện có và thứ tự**. Không phát hiện nhãn bị rút gọn. B27 có cấp sâu in trong SGK: dưới II.1 là a) Nông nghiệp, b) Lâm nghiệp, c) Thuỷ sản; dưới II.3 là a) Thương mại, b) Giao thông vận tải, c) Du lịch, d) Tài chính ngân hàng. Do schema chỉ một cấp subtopic, cả bảy nhánh này được giữ trong **body và summary** của nhánh mẹ, không tự tạo thêm topic. Khung gợi ý báo cáo B28/B29 và các gạch đầu dòng cũng được bao phủ trong nội dung mục 3, không tự gán thành đề mục mới.

## Nội dung bàn giao

`U53-draft.json` có bốn `AuthoredLesson` đầy đủ: overview, objectives, takeaways, application; body/summary của mọi topic và nhánh. Lời văn mới, ngắn đoạn, hướng tới tự học; không đưa ảnh SGK vào sản phẩm.

- **2 nguồn thêm**: `g11-sgk-u53` và `g11-abs-method-u53`; không xoá hay sửa nguồn cũ của bank.
- **6 MCQ patches**, chỉ explanation/sourceIds; giữ câu hỏi, phương án, đáp án D/A/B/C/D/A và liên kết/phạm vi.
- **2 case notes**, chỉ báo kiểm tra; không sửa dữ kiện, nhận định, đáp án, liên kết, examScopes.
- **4 evidence activities**, đúng grade 11 và ngày 2026-11-17, mỗi bài một bảng / bốn lựa chọn / một đáp án / giải thích.
- **2 phiếu**, mỗi phiếu đúng bốn trường label/hint, dành cho B28 và B29; học sinh tự viết/vẽ trong vở, không hứa giao diện tự vẽ.

## Nguồn primary thực sự đã truy cập

1. **SGK tr.3, 131–151**: xem ảnh trực tiếp; xác nhận toàn bộ đề mục, hình và bảng liên quan. Nguồn mới `g11-sgk-u53`.
2. [China Geological Survey — Geological Features of China](https://en.cgs.gov.cn/Facts/201603/t20160309_266151.html): đọc đoạn địa thế thấp dần từ tây sang đông. Không dùng độ cao cũ hoặc suy ranh giới.
3. [World Bank — China Economic Update, December 2020](https://thedocs.worldbank.org/en/doc/264421608625565168-0070022020/original/ceuDecember2020Final.pdf): đọc phần III, đặc biệt trang in 43–47, về điều kiện ban đầu, đặc khu, cải cách, vốn, đô thị hoá, chênh lệch và liên kết vùng. Chỉ dùng giải thích lịch sử, không thay định nghĩa 11 địa phương hay số bảng SGK.
4. [ABS — Australian Industry, 2023–24](https://www.abs.gov.au/statistics/industry/industry-overview/australian-industry/2023-24): đọc reference period, selected industries, bảng IVA/OPBT và liên kết phương pháp. Không lấy khảo sát doanh nghiệp thay cơ cấu GDP toàn quốc.
5. [ABS methodology, 2023–24](https://www.abs.gov.au/methodologies/australian-industry-methodology/2023-24): đọc phạm vi và định nghĩa IVA; IVA khác doanh thu/lợi nhuận, còn có điều chỉnh so với GVA tài khoản quốc gia. Nguồn mới `g11-abs-method-u53`.
6. [ABARES — Snapshot of Australian Agriculture 2026](https://www.agriculture.gov.au/abares/products/insights/snapshot-of-australian-agriculture): đọc nội dung phân bố theo khí hậu, nước, đất, thị trường và hướng xuất khẩu. Không đưa số mới hoặc dự báo vào bài SGK. Có chênh 12,4% trong phần chữ với 12,2% ở alt text hình 1 nên **không dùng cả hai trị số**.
7. [DFAT — Trade in goods and services](https://www.dfat.gov.au/trade/trade-and-investment-data-information-and-publications/trade-statistics/trade-in-goods-and-services): đọc phân biệt năm dương lịch/năm tài chính, hàng hoá/dịch vụ và hướng dẫn điều chỉnh. Không tải XLSX nên không nhận là đã kiểm số từng mặt hàng.
8. [NBS — Statistical Communiqué 2024](https://www.stats.gov.cn/english/PressRelease/202502/t20250228_1958822.html): mở đọc phần tổng quan để đối chiếu cách ghi quy mô, tốc độ, tỉ trọng. **Không đưa số sơ bộ 2024 thay các chuỗi lịch sử SGK**, không nhận đã đọc toàn thông cáo.

URL CAS khí hậu trong nguồn cũ timeout. Không nhận đã đọc hoặc dùng để bổ sung khẳng định. MCQ khí hậu dùng nội dung SGK trang 133 đã xem.

## Kiểm tra số và những điểm cần giữ khi tích hợp

**B26:** 1.439,3 triệu dân và 61,0% dân thành thị là số **năm 2020 in SGK**. Chuỗi SGK dẫn World Bank 2022; không ghép với số NBS khác phạm vi, không gọi “đông nhất thế giới hiện nay”. Hoạt động tuổi: 13,0−5,6=7,4 điểm phần trăm, chưa suy quy mô bằng người nếu thiếu tổng dân số. Diện tích khoảng 9,6 triệu km² ghi là theo SGK; không đưa khẳng định mới về quyền tài phán/địa giới.

**B27:** Hình 27.1 cho 1978→2020: nông–lâm–thuỷ sản 27,7→7,7%; công nghiệp–xây dựng 47,7→37,8%; dịch vụ 24,6→54,5%. Tránh câu chung rằng cả công nghiệp và dịch vụ đều tăng tỉ trọng qua hai mốc ấy. Bảng 27.4: năm 1978 xuất 6,8, nhập 7,6, tức nhập siêu 0,8 tỉ USD; năm 2020 xuất 2.723,3, nhập 2.357,1, tức xuất siêu 366,2 tỉ USD, tổng 5.080,4 tỉ USD. Không nói luôn xuất siêu. Thuỷ sản: tổng 44,5→65,0 triệu tấn; khai thác giảm 2,1 nhưng nuôi trồng tăng 22,6. Không đồng nhất sản lượng, doanh thu, lợi nhuận; lượt khách khác doanh thu toàn ngành và riêng quốc tế.

**B28:** Tr.148 định nghĩa đúng 11 địa phương: Liêu Ninh, Thiên Tân, Hà Bắc, Sơn Đông, Giang Tô, Thượng Hải, Chiết Giang, Phúc Kiến, Quảng Đông, Quảng Tây, Hải Nam. Tr.149 cộng 11 hàng khớp **4.410 / 9.500 tỉ USD (2011/2021), giá hiện hành**. Tăng 5.090, gấp 2,154195..., tăng tương đối 115,4195...%; không phải tăng trưởng thực. Quảng Đông tăng tuyệt đối 1.109 tỉ USD (lớn nhất); Hải Nam tăng số lần cao nhất 102/36≈2,8333. Tỉ trọng khoảng **53,6% GDP cả nước là năm 2021** của SGK, không phải xuất khẩu hoặc dịch vụ. Không suy mẫu số chính xác từ một tỉ trọng đã làm tròn.

**B29:** Bảng 29 giữ nguyên GDP hiện hành USD và tốc độ in riêng **0,0% năm 2020**, không lấy thay đổi của GDP USD hiện hành để sửa tốc độ. Hình 29.2 năm 2020 có đủ **2,0 + 25,5 + 66,3 + 6,2 = 100%**; hàng thứ tư là thuế sản phẩm trừ trợ cấp sản phẩm, không phải dịch vụ hoặc ngành mới. Năm 2000: 3,1+24,6+64,4+7,9=100%. Giữ bản đồ năm 2020 là tư liệu lịch sử; kí hiệu ô tô trên bản đồ chưa đủ khẳng định dây chuyền hiện tại. Cơ cấu xuất khẩu, doanh thu doanh nghiệp, lượt khách và cơ cấu GDP là các chỉ tiêu khác phạm vi.

**Case final2-1:** độc lập tính 100/200; dịch vụ 40→50%, +10 điểm phần trăm; công nghiệp 50→90 dù tỉ trọng 50→45%. Đáp án true/true/false/false đúng. Case giả định nêu rõ tổng đúng ba khu vực, vì vậy **không thêm hàng thuế Australia**.

**Case final2-2:** thêm chế biến mở rộng chuỗi; thiếu giá, chi phí, chất lượng, nhu cầu nên chưa xếp lợi nhuận; nước/chất thải cần xem xét; xuất khẩu quặng không xác định ngành lớn nhất GDP. Đáp án true/false/true/false đúng. Không sửa case hoặc gán vùng S cho quốc gia thật.

## Giới hạn nghiệm thu

Đã xác nhận trực tiếp toàn bộ ảnh SGK và tự tính lại số dùng trong các hoạt động. Chưa giáo viên nghiệm thu, chưa kiểm DOM/click/focus/layout/WebGL trong trình duyệt. Root tích hợp, chạy typecheck/test/build và quyết định mốc phát hành. `verified_outline` chỉ là cấu trúc đã đối chiếu; không phải giáo viên đã duyệt toàn bộ nội dung. Không chạm baseline, engine, routes, dữ liệu tiến độ hoặc tài sản.
