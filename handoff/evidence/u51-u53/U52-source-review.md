# U52 — Ba bài Nhật Bản lớp 11

Ngày đối chiếu: **17/11/2026**. Bản thảo ngoài checkout; root tích hợp, kiểm thử và phát hành. Không thay mã nguồn, assets, renderer hay dữ liệu ngân hàng hiện có.

## Tệp kết quả

- `/workspace/work/u51-u53/U52-draft.json`: 3 AuthoredLesson đầy đủ; 3 nguồn mới; 5 bản vá lời giải/nguồn MCQ; 1 ghi chú case dùng chung; 3 hoạt động evidence, trong đó B25 có phiếu 4 trường.
- Ảnh SGK chỉ nằm ở scratch: `/workspace/work/u51-u53/U52-pages/`. URL từng ảnh nằm trong `U52-draft.json:evidence.urls` và `U52-pages/urls.json`.
- `/workspace/work/u51-u53/build_u52.py` là bản tạo thô phục vụ nghiên cứu. **JSON là đầu ra cuối** đã chuẩn hoá khoảng trắng và kiểm dữ liệu; không cần chạy lại script thô để tích hợp.

## Bằng chứng SGK đã xem

Đã gọi `view_image` và đọc trực tiếp đủ **18 ảnh**: mục lục tr.3 và toàn bộ tr.114–130 của SGK học sinh Địa lí 11, Kết nối tri thức với cuộc sống, mã G1HHYD001h26, book ID 4495883998. Đầu ra xem bốn ảnh ở lần thử đầu bị cắt; đã xem lại tất cả trong các lượt 1–2 ảnh, không dựa vào đầu ra bị cắt đó.

Reader: https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998

| Trang | Nội dung đã đối chiếu |
| --- | --- |
| 3 | Tên và thứ tự B23, B24, B25; B23 bắt đầu 114, B24 121, B25 129. |
| 114 | B23: tên đầy đủ, thông tin dân số 2020; I. Vị trí địa lí, bốn đảo, biển, toạ độ và hai mặt vị trí. |
| 115 | II. Điều kiện tự nhiên và tài nguyên thiên nhiên; bản đồ 23.1, đảo, núi, hồ, rừng, khoáng sản, dòng biển. |
| 116 | Nhánh 1. Địa hình và đất; 2. Khí hậu (bắc–nam, đông–tây, độ cao); 3. Sông, hồ; 4. Sinh vật. |
| 117 | 5. Khoáng sản; 6. Biển; III. Dân cư và xã hội, 1. Dân cư. |
| 118 | Bảng 23.1 cơ cấu tuổi 1950/2000/2020; bản đồ dân cư năm 2020. |
| 119 | Phân bố, đô thị hoá năm 2020; 2. Xã hội, văn hoá, nhân lực. |
| 120 | Giáo dục, y tế, HDI; bảng 23.2 tuổi thọ và số năm đi học; luyện tập và vận dụng. |
| 121 | B24: I. Tình hình phát triển kinh tế; các giai đoạn, bảng GDP giá hiện hành và tăng GDP. |
| 122 | II. Các ngành kinh tế; 1. Nông nghiệp, lâm nghiệp và thuỷ sản; bản đồ phân bố năm 2020. |
| 123 | a) Nông nghiệp, bảng nông sản 2000–2020; b) Lâm nghiệp. |
| 124 | Bảng lâm nghiệp; c) Thuỷ sản; 2. Công nghiệp, các ngành và phân bố. |
| 125 | Bản đồ công nghiệp năm 2020; các hướng đầu tư ngành. |
| 126 | 3. Dịch vụ; a) Thương mại, hình xuất nhập hàng hoá và dịch vụ 2000–2020; b) Giao thông vận tải. |
| 127 | Tiếp giao thông; c) Tài chính ngân hàng; d) Du lịch; III. Các vùng kinh tế và Hô-cai-đô. |
| 128 | Tiếp bảng vùng: Hôn-su, Xi-cô-cư, Kiu-xiu; luyện tập, vận dụng. |
| 129 | B25 tên đầy đủ; 1. Nội dung; 2. Nguồn tư liệu; 3. Gợi ý cấu trúc báo cáo; 4. Thông tin tham khảo, bảng 25.1. |
| 130 | Bảng 25.2 mười đối tác nhận FDI năm 2021; thương mại, đầu tư, Việt Nam và chuyển giao công nghệ. |

## Cấu trúc và nội dung

Giữ nguyên **10 topic chính, 11 subtopic**, mọi ID, thứ tự, nhãn chính và nhãn nhánh của đầu vào: B23 có 3 topic và 8 nhánh; B24 có 3 topic và 3 nhánh; B25 có 4 topic, không nhánh. Không có ngoại lệ cần thay main count hoặc route.

B24 có cấp sâu a–c trong nông–lâm–thuỷ và a–d trong dịch vụ. Vì schema hiện có một cấp subtopics, nhãn và kiến thức của các cấp này được ghi đủ trong cả `body` lẫn `summary`; không tự dựng thêm topic. Bốn đảo trong bảng 24.4 được giải thích trong mục III đúng vai trò bảng. B25 giữ khung khái quát và a) xuất nhập khẩu; b) FDI và ODA, phân biệt hai hình thức; c) chuyển giao công nghệ ở mục 3.

Ba bài đều viết lại overview, objectives, mọi body/summary, takeaways, application. Phần chữ chính và tóm tắt có khoảng 2 630 / 2 439 / 1 582 từ ngăn cách bằng khoảng trắng (cách đếm kỹ thuật, không phải số từ ngôn ngữ học). B23 bao phủ đủ sáu nhóm tự nhiên, cơ chế kiến tạo, các hướng khí hậu, sông/hồ, rừng, khoáng sản–suối nóng, dòng biển, phân bố dân cư, tuổi và nguồn lực xã hội. B24 có giai đoạn, chỉ tiêu GDP, ba nhóm ngành, bốn dịch vụ và bốn đảo. B25 có phương pháp nguồn, báo cáo, phép tính, lịch sử và giới hạn thước đo.

`verified_outline` chỉ là đối chiếu cấu trúc; ghi chú từng bài nói rõ chưa thay giáo viên nghiệm thu. `checkedAt` là 2026-11-17. Nội dung gắn các số liệu 2020/2021/2019 đúng năm, không biến thành tình hình 2026. Cách gọi Hô-cai-đô theo SGK dùng trong văn bản mới; không đổi ID.

## Nguồn hỗ trợ thực sự đã đọc

Ba nguồn thêm mới, ID riêng và không đụng nguồn cũ:

1. **g11-sgk-u52**: SGK và các ảnh/trang nêu trên.
2. **g11-oecd-oda-u52**: https://www.oecd.org/en/topics/official-development-assistance-oda.html — đã đọc Definition và Key messages về nguồn chính thức, mục tiêu phát triển/phúc lợi, grants và soft loans. Chỉ dùng phân biệt ODA với FDI; không nhập thống kê mới từ trang.
3. **g11-oecd-fdi-u52**: https://www.oecd.org/en/data/indicators/fdi-flows.html — đã đọc Definition về giao dịch trong kỳ, lasting interest và significant influence, khác stock. Không áp nghĩa flow/stock vào bảng SGK còn thiếu thuyết minh.

Nguồn cũ được đọc lại và dùng hỗ trợ:

- **g11-japan-quake**: https://www.jma.go.jp/jma/en/Activities/jishintsunami/jishintsunami_low.pdf — booklet March 2013; mục *Seismic Activity in and around Japan*, PDF p.2, đoạn plate subduction/stress/interplate/intraplate earthquakes. Dùng cơ chế, không coi số tần suất động đất cũ là thống kê hiện tại.
- **g11-japan-trade**: https://www.customs.go.jp/toukei/suii/html/time_e.htm — bảng theo Calendar Year Data/Monthly Data; ghi chú Value Unit: JPY1000. Dùng kiểm phạm vi/kỳ/tiền tệ. Không dùng trang này thay cho hình SGK hàng hoá cộng dịch vụ bằng USD.
- **g11-gvc**: https://www.worldbank.org/en/publication/wdr2020 — About và Key Messages về công nghệ, năng suất, liên kết sản xuất và hàng hoá/dịch vụ đi qua nhiều biên giới. Dùng cơ chế chuỗi cung ứng, không trích các dự báo/tỉ trọng năm 2020 như hiện tại.

**Giới hạn nguồn cũ:** `g11-japan` (Statistical Handbook of Japan 2024, `2024half_1.pdf`) trả **404** qua công cụ web ở phiên này. Không đánh dấu đã đọc, không lấy số 2024; bản thảo sử dụng SGK đã xem. Record nguồn cũ do root giữ nguyên ngoài phạm vi bản vá nguồn thêm mới.

## Hoạt động và số học

- B23: cơ cấu tuổi thật trong SGK năm 2020, 12% + 59% + 29% = 100%. Tính 29/59 × 100 ≈ **49,2** người 65+ trên 100 người 15–64; nhấn mạnh tỉ số theo tuổi không cho số người thực tế làm việc hoặc phụ thuộc kinh tế.
- B24: hình 24.3 cùng phạm vi hàng hoá và dịch vụ. 2010: 859,2 − 782,1 = **77,1** tỉ USD, xuất siêu. 2020: 785,4 − 786,2 = **−0,8**, nhập siêu. Tổng 2020 = **1 571,6**. Hai mốc không chứng minh biến động đều hàng năm hay lợi nhuận doanh nghiệp.
- B25: hồ sơ **giả định** khác năm, năm lịch/năm tài chính và loại đại lượng để chọn phép tính hợp lệ. Thương mại hàng hoá năm lịch 2024: 240 − 260 = **−20**, tổng 500; không cộng FDI 2023 hay ODA năm tài chính vào thương mại. Phiếu đúng **4 trường**: câu hỏi/thời gian; chứng cứ/nguồn; ba nhánh phân tích; kết luận/giới hạn. Học sinh tự viết, vẽ trong vở hoặc ghi nháp theo UI hiện có, không hứa engine biểu đồ mới.

Các phép tính bổ sung từ bảng SGK đã kiểm:

- FDI Nhật Bản/thế giới năm 2020: 146,1 / 836,6 × 100 ≈ **17,46%**.
- ODA Nhật Bản/thế giới năm 2020: 13,7 / 194,1 × 100 ≈ **7,06%**.
- Mười dòng bảng đối tác 2021 cộng **112,5 tỉ USD**; chỉ tổng danh sách, không toàn thế giới. Không lấy tử năm 2021 chia mẫu 2020.
- Bốn đảo có diện tích in trong bảng tổng 374,8 nghìn km²; không gọi là toàn bộ diện tích quốc gia vì còn các đảo khác. Bản thảo không dùng tổng này.
- Cơ cấu tuổi 1950, 2000, 2020 đều cộng 100%. Các tỉ trọng ngành năm 2020 khoảng 1 + 29 + 70 = 100%; là số làm tròn của SGK.

Giữ mọi MCQ stem/options/key, chỉ gửi 5 lời giải/nguồn theo đúng ID B23 q1/q2, B24 q1/q2, B25 q1. Case `geo11-case-final2-1` không cần sửa bảng hay key: tổng 100→200; dịch vụ 40%→50% (+10 điểm phần trăm); công nghiệp 50→90 dù tỉ trọng 50%→45%; không có dữ liệu chứng minh một nguyên nhân duy nhất. Root xử lí case dùng chung một lần với nhóm Trung Quốc, không ghi trùng.

## Giới hạn cần root giữ khi tích hợp

Bảng 25.1 và 25.2 không nói đủ FDI là flow hay stock, và thước đo ODA. Phải giữ các câu giới hạn trong cả body và summary, không thay bằng khẳng định vốn đăng kí/cam kết/giải ngân. Số dự án và vốn đăng kí Việt Nam đến 20/4/2021 là tích luỹ tại thời điểm đó, khác một dòng bảng 2021.

Ảnh bảng 24.1 in tốc độ tăng GDP năm 1970 là 2,5%, có vẻ cần đối chiếu bộ dữ liệu lịch sử nếu sau này tái bản toàn bảng. Bản thảo **không tự sửa sách** và không tái bản chuỗi có điểm này, chỉ nêu mốc 2020 được in. Không phát hiện lỗi số học đòi sửa dữ liệu/đáp án ngân hàng trong phạm vi U52.

Không đưa thứ hạng GDP, tuổi thọ, du lịch hay thị phần rô-bốt/ô tô/tàu trong SGK thành thứ hạng 2026. Không đưa tỉ lệ thương mại 55/45 hay 99% hàng chế tạo thiếu năm thành dữ kiện hiện tại. Không thêm ảnh sách vào web.

Kiểm tra bản thảo bằng Python đã đạt: JSON parse; 3 bài đúng ID, main order/count và nhãn không đổi; mọi node có body/summary/sourceIds hợp lệ; 3 hoạt động đúng sectionIds, grade 11, kind evidence; 4 lựa chọn phân biệt, key 0–3; đúng một phiếu 4 trường; 5 MCQ patch hợp lệ; số học nêu trên. Chưa chạy typecheck/test/build/browser vì không sửa checkout; các kiểm tra tích hợp do root thực hiện.
