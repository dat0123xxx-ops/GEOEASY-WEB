# Kiểm toán phân cấp SGK lớp 10–12 — 05/12/2026

Mốc đầu vào: checkout `/workspace/sites/geoeasy`, main `5ec505f`, web v90. Đọc quy tắc ở `AGENTS.md`, `SOURCE_OF_TRUTH.md`, `handoff/CONTENT_RULES.md` và đầu hồ sơ hiện hành. Ban đầu chỉ đọc; sau đó root giao sửa có giới hạn các thân subtopic lớp 11/12 và lập metadata phân cấp. Không commit hoặc phát hành trong tác vụ con.

## Kiểm kê ở mốc đầu vào

| Lớp | Bài | Topic | Topic có headingLabel | Subtopic | readingGroups / node có nhóm |
| --- | ---: | ---: | ---: | ---: | ---: |
| 10 | 40 | 102 | 102 | 114 | 109 / 54 |
| 11 | 31 | 93 | 93 | 127 | 159 / 75 |
| 12 | 35 | 102 | 102 | 136 | 147 / 71 |

Tổng 106 bài, 297 topic, 377 subtopic. Không thiếu `headingLabel` ở cấp topic. Không subtopic nào có trường `headingLabel`; nhãn thật đang nằm trong `title`: lớp 10 có 102 a–e, 6 số, 6 nhãn không số; lớp 11 có 127 nhãn số; lớp 12 có 132 nhãn số và bốn “Chủ đề”. Đây là cấu trúc dữ liệu hiện có, không phải bằng chứng rằng mọi nhánh là đề mục SGK. `readingGroups` là nhóm đọc do biên tập, có thể ghép hai ngành hoặc cắt một ngành theo dữ kiện; không dùng làm cây đề mục chính thức.

## Phần/chương/bài: phát hiện từ ảnh mục lục

Ảnh đã xem trực tiếp trong phiên: `/workspace/work/u37-research/page-3.png` (SGK10), `/workspace/work/u51-u53/U52-pages/page-3.png` (SGK11), `/workspace/work/u56-u58/U56-pages/page-3.png` (SGK12).

- Lớp 10 hiện có 14 group phẳng: nhóm mở đầu và 13 chương. SGK còn cấp **Phần một. Một số vấn đề chung** (B1–3), **Phần hai. Địa lí tự nhiên** (B4–18), **Phần ba. Địa lí kinh tế – xã hội** (B19–40). Nhóm mở đầu B1 cùng Chương 1 thuộc Phần một. Cấp Phần này chưa được biểu diễn riêng.
- Lớp 11 có **hai Phần**; Phần hai có mười khu vực/quốc gia. 11 group hiện tại dùng chuỗi “Phần 2… / Nhật Bản…” để ghép hai cấp. SGK không gọi các group này là Chương. Mục lục dùng tên đầy đủ như “Hợp chúng quốc Hoa Kỳ (Hoa Kỳ)” và “Cộng hoà nhân dân Trung Hoa (Trung Quốc)”; các tên group hiện tại được rút ngắn.
- Lớp 12 có **năm Phần**, không có Chương trong mục lục này. Tên Phần 4 theo ảnh là **Địa lí các vùng kinh tế – xã hội**; `curriculumData.ts` hiện ghi “Địa lí các vùng kinh tế”, thiếu “– xã hội”. Phạm vi bài của năm group đúng: 1–6, 7–10, 11–23, 24–34, 35.

## Lớp 10: phân biệt nhánh thật với nhánh biên tập

1. **B37 có bốn đề mục a/b thật chưa biểu diễn thành cấp riêng:** I.1 và II.1 “Vai trò, đặc điểm” đều có **a) Vai trò**, **b) Đặc điểm**. Đã xem `/workspace/work/u45-u46-research/page-103.png`, `page-105.png`, `page-106.png`; source `g10-sgk-u46`, hồ sơ `handoff/evidence/u43-u50/U46-evidence.json` và `U46-source-review.md`. Body hiện tại I.1 p0 gộp vai trò với cung–cầu; II.1 có thể gắn a=[0], b=[1,2]. Đã chuyển phát hiện cho root, không sửa grade10.json.
2. **B6 không có a/b/c cho ba kiểu ranh giới.** Đã xem đủ ảnh `/workspace/work/u39-research/page-21.png`–`page-23.png`: chỉ có 1. Thạch quyển, 2. Thuyết kiến tạo mảng. Các nhánh web “Các mảng tách xa nhau / xô vào nhau / trượt ngang” là biên tập; trượt ngang là mở rộng. Giữ phần học hữu ích nhưng không gắn nhãn SGK giả. Nguồn `g10-sgk-u39`; test `grade10ReviewedLearning.test.ts` đã chủ động kiểm ghi chú “không in ba nhánh”.
3. **B8/B13/B27 đang dùng Bước do web đặt:** alignment và `handoff/evidence/u37/source-review.md` ghi B8 tr.27 có ba yêu cầu số, B13 tr.44 có hai gạch đầu dòng, B27 tr.78 có ba gạch đầu dòng. Không thay “Bước” bằng số SGK hàng loạt; cần phân biệt yêu cầu in sách và hướng dẫn làm bài.
4. B10 có hai title rút gọn, trong khi `headingLabel` đã đủ tên SGK. Khi hiển thị cây mục lục phải dùng nhãn đã đối chiếu. Không cần tự thêm số vào title.

Văn bản cache `/workspace/work/u37-research/reader.html` có lỗi thiếu/ghép dòng (ví dụ tiêu đề bài, nhãn hình minh hoạ). Dùng để tìm ứng viên, không dùng đếm tự động thành số đề mục chính thức. B37 là trường hợp sâu được xác nhận trực tiếp bằng ảnh trong lần rà này; không tuyên bố đã xem lại mọi trang SGK10.

## Lớp 11: 42 đề mục kiến thức sâu đã lập inventory

File bàn giao: `grade11-hierarchy-inventory.json`, 12 nhánh mẹ / 42 nhãn con, chỉ số 0-based theo body sau sửa. 46/58 ý gắn dưới nhãn con; 12 ý chung giữ ở nhánh mẹ, không lặp ý. Mọi nhãn dưới đây đã đọc từ cache toàn sách `/workspace/work/u43-u50/U47-pages/reader.html` và xem ảnh trang tương ứng.

| Bài / nhánh mẹ | Nhãn đúng | Trang / ảnh / source |
| --- | --- | --- |
| B4 II.1 | a) An ninh lương thực; b) An ninh năng lượng; c) An ninh nguồn nước; d) An ninh mạng | 16–18, `u43-u50/U47-pages/page-16.png`–`18.png`, g11-sgk-u47 |
| B12 II.1 | a) Nông nghiệp; b) Lâm nghiệp; c) Thuỷ sản | 54–56, `u43-u50/U49-pages/page-54.png`, `56.png`, g11-sgk-u49 |
| B12 II.3 | a) Thương mại; b) Giao thông vận tải; c) Tài chính ngân hàng; d) Du lịch | 58–60 cùng thư mục, g11-sgk-u49 |
| B19 II.1 | a) Nông nghiệp; b) Lâm nghiệp; c) Thuỷ sản | 90–91, `u43-u50/U50-pages/page-90.png`–`91.png`, g11-sgk-u50 |
| B19 II.3 | a) Thương mại; b) Giao thông vận tải; c) Tài chính ngân hàng; d) Du lịch | 93–94 cùng thư mục, g11-sgk-u50 |
| B21 I.1 | a) Nông nghiệp; b) Lâm nghiệp; c) Thuỷ sản | 105–106, `u51-u53/U51-pages/page-105.png`–`106.png`, g11-sgk-u51 |
| B21 I.3 | a) Thương mại; b) Giao thông vận tải; c) Du lịch; d) Tài chính ngân hàng | 109–110 cùng thư mục, g11-sgk-u51 |
| B24 II.1 | a) Nông nghiệp; b) Lâm nghiệp; c) Thuỷ sản | 123–124, `u51-u53/U52-pages/page-123.png`–`124.png`, g11-sgk-u52 |
| B24 II.3 | a) Thương mại; b) Giao thông vận tải; c) Tài chính ngân hàng; d) Du lịch | 126–127 cùng thư mục, g11-sgk-u52 |
| B27 II.1 | a) Nông nghiệp; b) Lâm nghiệp; c) Thuỷ sản | 141–142, `u51-u53/U53-pages/page-141.png`–`142.png`, g11-sgk-u53 |
| B27 II.3 | a) Thương mại; b) Giao thông vận tải; c) Du lịch; d) Tài chính ngân hàng | 145–147, `u51-u53/U53-pages/page-145.png`–`147.png`, g11-sgk-u53 |
| B31 II.1 | a) Nông nghiệp; b) Lâm nghiệp; c) Thuỷ sản | 159–161, `u54-u55/U54-pages/page-159.png`–`161.png`, g11-sgk-u54 |

Các đường dẫn ảnh trong bảng tính từ `/workspace/work/`. Nguồn URL ảnh và biên bản đối chiếu cũ còn trong `handoff/evidence/u43-u50`, `u51-u53`, `u54-u55`; reader gốc là `https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998` (G1HHYD001h26).

**B25 là trường hợp báo cáo riêng:** ảnh `u51-u53/U52-pages/page-129.png`, source g11-sgk-u52, có khung dàn ý bên trong mục 3: 1. Khái quát về hoạt động kinh tế đối ngoại; 2. Một số hoạt động kinh tế đối ngoại của Nhật Bản → a) Xuất, nhập khẩu; b) Đầu tư trực tiếp nước ngoài (FDI) và Hỗ trợ phát triển chính thức (ODA); c) Chuyển giao công nghệ. Root quyết định trình bày khung báo cáo riêng, giữ bốn topic hiện có, không thêm gate/subtopic kiến thức. Ba nhãn này cộng với 42 nhãn trên là 45 ứng viên chữ cái trong toàn cache SGK11. B31 II.3 chỉ có gạch đầu dòng ngành dịch vụ, không thêm a–d.

### Chỉnh prose lớp 11 có giới hạn

Chỉ sửa tám `subtopic.body`, bỏ năm cặp nhóm đọc biên tập đã lệch sau khi tách câu; không sửa summary, câu hỏi, ID, tên/thứ tự, nguồn, mainbody/inquiry, MCQ/case/examScopes. `grade11-prose-changes.json` ghi đầy đủ trước/sau:

- B4 II.1: tách năng lượng và nước thành hai ý.
- B12 II.3: bổ sung ý tài chính ngân hàng từ tr.59 để nhánh c) có nội dung.
- B19 II.1: tách lâm nghiệp và thuỷ sản; II.3 tách Niu Oóc vào tài chính, bổ sung ý vận tải theo tr.93–94.
- B21 I.1: tách lâm nghiệp/thuỷ sản, giữ năm 2020 và Viễn Đông; I.3 bổ sung ngắn ý vận tải, du lịch, tài chính từ tr.110.
- B24 II.3: tách vận tải và tài chính thành hai ý.
- B27 II.3: tách thương mại, vận tải và tài chính; giữ nguyên số liệu và các giới hạn so sánh.

Guard so sánh với HEAD sau khi che đúng tám trường body/readingGroups chứng minh mọi phần khác giống hệt; số từ tối đa mỗi ý sửa là 28. Ba tệp test lớp 11 chạy trực tiếp: **14/14 đạt**. `grade11-validation.json` chứa coverage và phép kiểm không lặp chỉ số/không nhánh rỗng/readingGroups còn lại flatten đúng body.

## Lớp 12: 43 đề mục sâu, không áp chữ cái cho B1

Tác vụ con hoàn thành `grade12-inventory.json`: **20 nhánh mẹ / 43 nhãn con / chín bài**, 63/68 ý gắn nhánh con, năm ý chung giữ nhánh mẹ. `grade12-evidence-report.md` ghi ảnh gốc, nguồn và đúng phạm vi đã xem; mọi nhãn trong inventory đã được tác vụ con xem trực tiếp bằng ảnh. Văn bản toàn sách tìm ứng viên ở `/workspace/work/u56-u58/reader-text.txt`.

| Bài / nhánh mẹ | Số nhãn | Cấu trúc đúng / nguồn |
| --- | ---: | --- |
| B12 I.1–2 | 4 | Mỗi nhánh a) Thế mạnh / b) Hạn chế; g12-sgk-u58, tr.51–52 |
| B13 I.1, II.1 | 4 | Mỗi nhánh a) Thế mạnh / b) Hạn chế; g12-sgk-u58, tr.59–60,63 |
| B22 II.2 | 2 | a) Khu du lịch / b) Điểm du lịch; g12-sgk-u60, tr.99 |
| B24 II.1–4 | 8 | Mỗi ngành a) Thế mạnh / b) Khai thác thế mạnh; g12-sgk-u61a, tr.104–108 |
| B25 II.1–2, III.2 | 8 | II mỗi nhánh a) Thế mạnh / b) Hạn chế; III.2 a) Giao thông vận tải / b) Thương mại / c) Du lịch / d) Các ngành dịch vụ khác; g12-sgk-u61a, tr.111–117 |
| B27 II.1–2 | 5 | II.1 a) Thế mạnh / b) Hạn chế; II.2 a) Nông nghiệp / b) Lâm nghiệp / c) Thuỷ sản; g12-sgk-u61b, tr.120,122,124,126 |
| B28 II.1 | 2 | a) Điều kiện tự nhiên và tài nguyên thiên nhiên / b) Điều kiện kinh tế – xã hội; g12-sgk-u61b, tr.130,132 |
| B30 II.1–2 | 4 | Mỗi nhánh a) Thế mạnh / b) Hạn chế; g12-sgk-u62, tr.143–145 |
| B31 II.1–2, III.2 | 6 | II.1 a) Thế mạnh / b) Hạn chế; II.2 a) Lí do phải sử dụng hợp lí tự nhiên / b) Hướng sử dụng hợp lí tự nhiên; III.2 a) Sản xuất lương thực / b) Sản xuất thực phẩm; g12-sgk-u62, tr.154,156–157,159 |

Chỉ ba subtopic được tác vụ con sửa: B24 II.2 tách tiềm năng thuỷ năng/khai thác; B25 III.2 tách bốn ngành; B31 II.2 bổ sung lí do sử dụng hợp lí. Mọi trường ngoài prose/group của ba nhánh được giữ. **17/17 test lớp 12 đạt** theo `grade12-validation.json`; before/after ở `grade12-prose-changes.json`.

B1 có I→1. Vị trí địa lí / 2. Phạm vi lãnh thổ, II→1. Ảnh hưởng đến tự nhiên / 2. Ảnh hưởng đến kinh tế – xã hội và quốc phòng, an ninh. Ở I.2, ảnh `/workspace/work/u56-u58/U56-pages/page-7.png` cho thấy “Vùng đất / Vùng biển” là gạch đầu dòng, không a/b. Không thay bằng chữ cái. B4/B6/B10/B26/B29/B34 có khung gợi ý hoặc gạch đầu dòng; không biến mọi gạch thành đề mục số/chữ. B9 I không có subtopic hiện tại; nguồn U57 nói đó là ba gạch đầu dòng, không được tự đánh số.

## Giới hạn bàn giao

Inventory là dữ liệu để root tích hợp và kiểm tra hiển thị/audio/mục lục. Kiểm toán không đồng nghĩa giáo viên đã nghiệm thu toàn bài. Chưa chạy full suite, typecheck/build, kiểm trình duyệt hoặc phát hành trong tác vụ con. Không thay baseline học thuật, calibration hoặc trạng thái nghiệm thu.
