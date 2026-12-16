# Rà ba cờ nguồn SGK lớp 11 — v101

Đã rà đúng ba cờ có sẵn, đối chiếu bản v100 `4778528ce71b8057368ebef41844fdbb80bebf97`. **Chưa đóng được cờ nào: cả ba vẫn mở.** Có một câu giải thích cần làm rõ ở B29; không đề nghị đổi số liệu SGK hoặc đáp án.

Truy cập HTTP thực tế: **16/12/2026 UTC**. Thư mục rà cũ ngày 09/12 không phải ngày truy cập mới. Tất cả 12 URL trả HTTP200; reader OLM có văn bản SGK thật, ngoài khung đọc JavaScript. Chỉ đọc đúng các đoạn liên quan và năm ảnh, không nhận đã kiểm toàn sách.

## Kết luận theo bài

- **geo11-b20**: Tên Bảng 20.3 ghi 2000/2020, cột ghi 2010/2020 trong cả HTML và ảnh trang 104 hiện truy cập. Không có căn cứ chọn năm nào là năm đầu đúng. Giữ hướng dẫn chỉ nhận xét định tính và chưa tính tốc độ. Không đổi dữ liệu hoặc mốc năm.

- **geo11-b25**: Bảng 25.1/25.2 thiếu mã chỉ tiêu, thuyết minh và vintage. OECD/WB hiện hành giải thích khái niệm, không truy ra thước đo của bảng SGK năm nguồn 2022. Giữ số bảng và giới hạn hiện có. Không tự gán FDI là flow/stock hay ODA là cam kết/giải ngân/net/gross/grant-equivalent. Không cần thêm thống kê mới.

- **geo11-b29**: SGK in 0,0% riêng ở cột 2020 và có kí hiệu ô tô trên bản đồ ghi năm 2020. Chưa xác định được mã chuỗi, vintage hoặc nguyên nhân 0,0. Dữ liệu GDP hiện hành USD không tự xác định tăng trưởng theo giá cố định. Giữ 0,0 và bài tập/đáp án; giữ chú thích bản đồ lịch sử. Bỏ lời giải thích chưa chứng minh “theo cách tính và làm tròn của nguồn”. Chỉ nói tốc độ được SGK ghi riêng, chưa đủ thuyết minh để đối chiếu trực tiếp với chuỗi GDP hiện hành USD.

## Đối chiếu cache

Đã xem cache ảnh tr.104/129/130/150/151 và ảnh HTTP mới tr.104/151. Cả năm ảnh mới có pixel RGBA giống cache 17/11. Tr.104 và151 khác SHA tệp vì cache cũ RGB và phản hồi mới RGBA; đây không phải bằng chứng sách đã đổi nội dung. `cache-comparison.json` lưu SHA tệp và pixel.

## Metadata, trích đoạn và diễn giải

Bản JSON giữ URL đầy đủ, HTTP status, tiêu đề/cách xác định tiêu đề, UTC, HTTP Date/Last-Modified, SHA256 và trích đoạn ngắn. Metadata JSON không phải dữ liệu quốc gia. Chưa truy ra mã chuỗi hoặc vintage2022 của các bảng SGK; không dùng trang metadata hiện tại để xác nhận hồi tố số sách.

### sgk11-reader

- URL: https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998
- HTTP: 200; title: SGK - Địa lí 11 - Thư viện sốSGK - Địa lí 11 - Thư viện số
- UTC: 2026-12-16T02:23:18.213575+00:00
- SHA256: `7b5b6f064c82ca13902a89c1d93a61de7f45cd902d25ad0baece32586f3f854d`
- Ngày/phạm vi: HTTP retrieval date is 2026-12-16; not the date of the v100 review. Tables print source years 2022. Publication date of the book was not newly established.
- Trạng thái đọc: `read_scoped_HTML_text_and_verified_page_images`

> BẢNG 20.3. TUỔI THỌ TRUNG BÌNH VÀ SỐ NĂM ĐI HỌC TRUNG BÌNH CỦA NGƯỜI TỪ 25 TUỔI TRỞ LÊN CỦA LIÊN BANG NGA NĂM 2000 VÀ NĂM 2020
> Năm / Chỉ tiêu, 2010, 2020

> BẢNG 25.1. GIÁ TRỊ FDI VÀ ODA CỦA NHẬT BẢN VÀ THẾ GIỚI GIAI ĐOẠN 2000 – 2020
> (Đơn vị: tỉ USD)

> BẢNG 29. QUY MÔ GDP THEO GIÁ HIỆN HÀNH VÀ TỐC ĐỘ TĂNG GDP CỦA Ô-XTRÂY-LI-A GIAI ĐOẠN 2000 – 2020

> Tốc độ tăng GDP (%), 3,9, 3,2, 2,2, 2,2, 2,2, 0,0

The reader returns substantive HTML textbook text as well as a reader shell. Only the three flagged passages were read for this audit; the presence of all-book text is not an audit of all lessons. The exact table passages agree with the five page images.

### sgk11-page-104

- URL: https://cdn3.olm.vn/upload/thuvienso/sgk/2026/0428/4495883998-page-104-1777343740076.png
- HTTP: 200; title: SGK Địa lí 11 Kết nối tri thức, trang 104 (visual page label; PNG has no HTML title)
- UTC: 2026-12-16T02:23:18.217783+00:00
- SHA256: `101ac7a2fe76f890256661a277cb89ded27c4c23021af248221d8690afa6ea99`
- Ngày/phạm vi: Table prints Liên hợp quốc, 2022. HTTP Last-Modified is an asset header, not publication or statistical-vintage proof.
- Trạng thái đọc: `read_visual_page`

> Tên Bảng 20.3: năm 2000 và năm 2020. Cột bảng: 2010; 2020. (Nguồn: Liên hợp quốc, 2022)

The year conflict remains visible in the current page. The page does not establish which first year is correct. The current restriction on calculating rates is justified.

### sgk11-page-129

- URL: https://cdn3.olm.vn/upload/thuvienso/sgk/2026/0428/4495883998-page-129-1777343748788.png
- HTTP: 200; title: SGK Địa lí 11 Kết nối tri thức, trang 129 (visual page label; PNG has no HTML title)
- UTC: 2026-12-16T02:23:18.465917+00:00
- SHA256: `3370e3bb809d02b69714e942b0c942a1c0ea425e5585273ff4317d55dd1a3958`
- Ngày/phạm vi: Table prints Ngân hàng Thế giới, 2022; not a series code, release date, or archived dataset identifier.
- Trạng thái đọc: `read_visual_page_via_identical_previous_RGBA_pixels`

> BẢNG 25.1. GIÁ TRỊ FDI VÀ ODA CỦA NHẬT BẢN VÀ THẾ GIỚI GIAI ĐOẠN 2000–2020. (Đơn vị: tỉ USD). (Nguồn: Ngân hàng Thế giới, 2022)

The table has FDI and ODA rows, years and USD units, but no flow/stock or ODA commitment/disbursement/net/gross/grant-equivalent metadata. Its citation does not identify the exact WDI series or 2022 vintage.

### sgk11-page-130

- URL: https://cdn3.olm.vn/upload/thuvienso/sgk/2026/0428/4495883998-page-130-1777343749100.png
- HTTP: 200; title: SGK Địa lí 11 Kết nối tri thức, trang 130 (visual page label; PNG has no HTML title)
- UTC: 2026-12-16T02:23:18.479023+00:00
- SHA256: `e71ae77df5493052a9f90324008f128f0ebb108b073a2273d242440fa5664ad7`
- Ngày/phạm vi: Table 25.2 labels year 2021 and cites World Bank, 2022.
- Trạng thái đọc: `read_visual_page_via_identical_previous_RGBA_pixels`

> BẢNG 25.2. MƯỜI QUỐC GIA VÀ VÙNG LÃNH THỔ NHẬN ĐẦU TƯ FDI NHIỀU NHẤT CỦA NHẬT BẢN NĂM 2021. Giá trị FDI.

Recipient direction and year are visible; table title alone does not resolve flow/stock or identify a WDI series/vintage. The separate Vietnam project/registered-capital paragraph is not metadata for all table values.

### sgk11-page-150

- URL: https://cdn3.olm.vn/upload/thuvienso/sgk/2026/0428/4495883998-page-150-1777343754896.png
- HTTP: 200; title: SGK Địa lí 11 Kết nối tri thức, trang 150 (visual page label; PNG has no HTML title)
- UTC: 2026-12-16T02:23:18.737656+00:00
- SHA256: `a9ca79a889ead35902de11d12dc971702d705e5e69133b405858ae604a3e47d4`
- Ngày/phạm vi: Table labels 2000–2020 and cites Ngân hàng Thế giới, 2022.
- Trạng thái đọc: `read_visual_page_via_identical_previous_RGBA_pixels`

> BẢNG 29. QUY MÔ GDP THEO GIÁ HIỆN HÀNH VÀ TỐC ĐỘ TĂNG GDP CỦA Ô-XTRÂY-LI-A GIAI ĐOẠN 2000–2020. Tốc độ tăng GDP (%): cột 2020 = 0,0.

0,0 is printed as a separate growth-rate value. This page supplies no series code, calculation, rounding rule, calendar/fiscal-year method, archived 2022 extract, or revision history. It supports quoting the book, not explaining why the value is 0,0 or changing it.

### sgk11-page-151

- URL: https://cdn3.olm.vn/upload/thuvienso/sgk/2026/0428/4495883998-page-151-1777343755152.png
- HTTP: 200; title: SGK Địa lí 11 Kết nối tri thức, trang 151 (visual page label; PNG has no HTML title)
- UTC: 2026-12-16T02:23:18.936102+00:00
- SHA256: `7f19eeb466d738453c3f7d6c6b7715c49357269cd122e78ebf6f1a29af11259d`
- Ngày/phạm vi: Map caption explicitly says 2020. The adjacent GDP figure cites World Bank, 2022; do not silently assign that figure citation to every map symbol.
- Trạng thái đọc: `read_visual_page`

> Hình 29.1. Bản đồ kinh tế Ô-xtrây-li-a năm 2020. Chú giải: Sản xuất ô tô.

Car symbols are present on the historical map. They do not establish present-day assembly operations. The existing historical-map qualification is appropriate; no current automotive-industry claim was newly verified.

### oecd-fdi

- URL: https://www.oecd.org/en/data/indicators/fdi-flows.html
- HTTP: 200; title: FDI flows | OECD
- UTC: 2026-12-16T02:23:18.214358+00:00
- SHA256: `95af07d68def97593ad29aa8dfc103045602ba551f6466e195f4eedef4a1aa53`
- Ngày/phạm vi: No publication date for the definition established; current page retrieved on 2026-12-16.
- Trạng thái đọc: `read_scoped_definition_HTML`

> Foreign direct investment (FDI) flows is the value of cross-border transactions related to direct investment over time.

> FDI is when an investor resident in one economy establishes a lasting interest in and a significant degree of influence over an enterprise resident in another economy.

Supports the existing conceptual distinction and FDI definition. A general flows definition does not demonstrate that an incompletely labelled SGK table uses this measure.

### oecd-oda

- URL: https://www.oecd.org/en/topics/official-development-assistance-oda.html
- HTTP: 200; title: Official development assistance (ODA) | OECD
- UTC: 2026-12-16T02:23:18.214873+00:00
- SHA256: `5d41cfdd1141bbc2ca7f7d171eae15ad7bd785a0af23fbf58341e79136694e1c`
- Ngày/phạm vi: No publication date for the definition established; current page retrieved on 2026-12-16. Current news/statistical values were excluded from the audit.
- Trạng thái đọc: `read_scoped_definition_and_key_message_HTML`

> Official development assistance (ODA) is government aid that promotes and specifically targets the economic development and welfare of developing countries.

> It mainly consists of either grants or “soft” loans

Supports the ODA concept in the lesson. It does not identify the measure, exact series or 2022 release used in Table 25.1. Do not apply the FDI flow/stock distinction indiscriminately to ODA.

### worldbank-gdp-current

- URL: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/NY.GDP.MKTP.CD/~/home
- HTTP: 200; title: Glossary | DataBank
- UTC: 2026-12-16T02:23:18.215298+00:00
- SHA256: `2bfdb9c65b40c3fb84a17986125c4dd0526af88468e5a4923da9602e0d91fa33`
- Ngày/phạm vi: Page states WDI updated November 11, 2026; a current metadata page, not the textbook 2022 snapshot.
- Trạng thái đọc: `read_scoped_metadata_HTML`

> Indicator NameGDP (current US$)

> This indicator is expressed in current prices, meaning no adjustment has been made to account for price changes over time. This indicator is expressed in United States dollars.

Explains the current-price USD measure. The percent change between current-USD values should not be substituted for an independently printed real-growth series.

### worldbank-gdp-growth

- URL: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/NY.GDP.MKTP.KD.ZG
- HTTP: 200; title: Glossary | DataBank
- UTC: 2026-12-16T02:23:18.215842+00:00
- SHA256: `60af4d2704e3b16ab45903a9026f20c37e32280c45d3a08d92d570cb98ca3826`
- Ngày/phạm vi: Page states WDI updated November 11, 2026. This is current metadata, not a 2022 archived Australian observation.
- Trạng thái đọc: `read_scoped_metadata_HTML`

> Indicator NameGDP (annual % growth)

> This indicator denotes the percentage change over each previous year of the constant price (base year 2015) series in United States dollars.

> Rebasing of national accounts can alter the measured growth rate of an economy and lead to breaks in series that affect the consistency of data over time.

Shows why the standard World Bank growth measure differs from current-USD change and why vintage matters. It does not prove which series/vintage supplied the 0,0 value, nor prove rounding was its cause.

### worldbank-fdi-outflows

- URL: https://api.worldbank.org/v2/indicator/BM.KLT.DINV.CD.WD?format=json
- HTTP: 200; title: Foreign direct investment, net outflows (BoP, current US$)
- UTC: 2026-12-16T02:23:18.216538+00:00
- SHA256: `2eeda40e9a0c209a5e68fada64a9fad0c9401b833dcd0b8564089a97d5d99731`
- Ngày/phạm vi: Current API indicator metadata; no country observation requested and no textbook-2022 vintage established.
- Trạng thái đọc: `read_indicator_metadata_JSON_only`

> Foreign direct investment, net outflows (BoP, current US$)

> This series shows net outflows of investment from the reporting economy to the rest of the world. Data are in current U.S. dollars.

Illustrates an explicit World Bank FDI definition with direction and measure. Table 25.1 does not print BM.KLT.DINV.CD.WD, so this is a candidate definition, not an attribution of that code to the table.

### worldbank-oda-donor

- URL: https://api.worldbank.org/v2/indicator/DC.ODA.TOTL.CD?format=json
- HTTP: 200; title: Net ODA provided, total (current US$)
- UTC: 2026-12-16T02:23:18.217198+00:00
- SHA256: `666575df3378550bcab32399b66f064407bb177c8e9cf404a98cea1f3f15015b`
- Ngày/phạm vi: Current API indicator metadata; no country observation requested and no textbook-2022 vintage established.
- Trạng thái đọc: `read_indicator_metadata_JSON_only`

> Net ODA provided, total (current US$)

> Net Official development assistance (ODA) comprises grants or loans to developing countries and territories on the OECD/DAC list of aid recipients that are undertaken by the official sector with promotion of economic development and welfare as the main objective and at concessional financial terms.

Illustrates an explicitly named net donor-ODA series. The textbook does not print DC.ODA.TOTL.CD or enough metadata to assign it. No ODA values or modern statistics were imported.

## Phạm vi bàn giao

Không sửa app/bank, bài tập, đáp án, nguồn trong bank, trạng thái duyệt; không commit/deploy. Raw HTML/PNG và toàn văn chỉ ở scratch ngoài Git. Chỉ `audit.json`/`audit.md` là báo cáo giới hạn có metadata/trích đoạn để root chọn đưa vào evidence.
