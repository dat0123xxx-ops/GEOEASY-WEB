# Rà vị trí bản đồ theo học liệu GEOEASY — 06/12/2026

Đã đọc bảy bank lớp 6–12, bao phủ 196 bài, cấu trúc đề mục và các ghi chú đối chiếu SGK cập nhật 2026. Chỉ ghi hồ sơ tại thư mục công việc; không sửa ứng dụng, câu hỏi, lý thuyết, G01 hoặc tải tài nguyên. Các nguồn bản đồ và pháp lí hiện hành vẫn do agent nguồn/root kiểm riêng.

Phương án cuối theo root gồm 15 SVG: tám bản đồ thế giới/châu lục riêng để giữ chữ dễ đọc, một bản đồ đơn vị cấp tỉnh Việt Nam và sáu sơ đồ định vị vùng học tập. Có 28 vị trí cốt lõi trong 25 bài, cùng tám vị trí tái dùng chọn lọc lớp 11; tổng cộng 36 vị trí trong 33 bài, tối đa hai bản đồ mỗi bài.

## Tệp dùng để tích hợp

- `map-placements-core.json`: 28 vị trí cốt lõi.
- `map-placements-optional-grade11.json`: tám vị trí lớp 11, chỉ dùng khi hình có đúng các nhãn mà câu quan sát yêu cầu.
- `map-placements.json`: toàn bộ 36 vị trí với `{lessonId, sectionId, subtopicIndex?, mapId, sourceIds, caption?, observation, scientificNote?}`.
- `map-audit.json`: asset, phạm vi sáu vùng theo SGK, yêu cầu nguồn/nhãn, SHA256 bảy bank và kết quả kiểm mã.
- `build-map-audit.py`: dựng lại các JSON từ bank và kiểm mã bài/đề mục/nguồn; không ghi vào repository ứng dụng.

Khi tích hợp, đổi `mapId` thành `figureId` của registry hiện có. `sourceIds` trong vị trí là các nguồn hỗ trợ kiến thức SGK đang có trong bank, không thay nguồn dữ liệu bản đồ, giấy phép hoặc chứng cứ kiểm địa giới của asset. Giữ `kind: diagram` cho SVG gốc và `reviewStatus: in_review`.

## Vị trí cốt lõi

| Lớp | Bài/đề mục | Bản đồ | Mục đích |
| --- | --- | --- | --- |
| 6 | B02 mục 1 | Thế giới | Đọc hình thể hiện phẳng, chú giải và kinh/vĩ tuyến nếu có trên hình |
| 6 | B04 mục 2, nhánh b | Việt Nam cấp tỉnh | Phân biệt bản đồ hành chính với bản đồ tự nhiên; đọc mốc địa giới |
| 6 | B21 mục 1 | Thế giới | Định vị và nhận ra sự liên thông của các đại dương |
| 7 | B01/B05/B09 mục 1 | Âu/Á/Phi | Vị trí, bán cầu, vĩ tuyến và đại dương tiếp giáp |
| 7 | B13 mục 1 | Bắc Mỹ + Nam Mỹ | Hai phần châu Mỹ; đọc hai khung có tỉ lệ riêng |
| 7 | B16 mục 1 | Nam Mỹ | Độ trải bắc–nam; không giả bản đồ vị trí là bản đồ khí hậu |
| 7 | B18 mục 1 | Đại Dương | Phân biệt lục địa Ô-xtrây-li-a với phạm vi toàn châu |
| 7 | B19 mục 2 | Nam Cực | Vị trí cực, vòng cực và cách đọc khung nhìn từ cực |
| 8 | B01 mục 1 + mục 2 | Châu Á + Việt Nam cấp tỉnh | Định vị trong khu vực và đọc hình dạng, đơn vị lãnh thổ |
| 9 | B12/B13/B14/B16/B17/B19 mục 1 | Sáu vùng | Định vị đúng sáu vùng theo phạm vi bài học SGK 2026 |
| 10 | B03 mục 1 | Thế giới | Ví dụ đọc tên, chú giải, phạm vi và quan hệ vị trí |
| 12 | B01 mục I, nhánh 1 + nhánh 2 | Châu Á + Việt Nam cấp tỉnh | Vị trí tương đối và đọc riêng thời điểm địa giới |
| 12 | B24/B25/B27/B28/B30/B31 mục I, nhánh 1 | Sáu vùng | Vị trí và phạm vi từng vùng |

## Sáu vùng: phạm vi được đọc từ bank và ghi chú SGK 2026

Tên dưới đây là tên đơn vị trong phạm vi SGK 2026, chưa được agent này xác nhận là danh mục/phân loại pháp lí hiện hành ngày 06/12/2026. Tổng là 9 + 6 + 5 + 6 + 3 + 5 = 34 đơn vị. Các sơ đồ vùng cần ghi rõ phạm vi bài học và mốc nền hình học.

| Vùng | Lớp 9 / lớp 12 | Các đơn vị trong phạm vi SGK |
| --- | --- | --- |
| Trung du và miền núi phía Bắc | B12 / B24 | Cao Bằng, Tuyên Quang, Lào Cai, Thái Nguyên, Lạng Sơn, Phú Thọ, Điện Biên, Lai Châu, Sơn La |
| Đồng bằng sông Hồng | B13 / B25 | Hà Nội, Hải Phòng, Hưng Yên, Ninh Bình, Bắc Ninh, Quảng Ninh |
| Bắc Trung Bộ | B14 / B27 | Huế, Thanh Hoá, Nghệ An, Hà Tĩnh, Quảng Trị |
| Duyên hải Nam Trung Bộ và Tây Nguyên | B16 / B28 | Đà Nẵng, Quảng Ngãi, Gia Lai, Đắk Lắk, Khánh Hoà, Lâm Đồng |
| Đông Nam Bộ | B17 / B30 | Thành phố Hồ Chí Minh, Đồng Nai, Tây Ninh |
| Đồng bằng sông Cửu Long | B19 / B31 | Cần Thơ, Vĩnh Long, Đồng Tháp, An Giang, Cà Mau |

Không đưa Tây Nguyên thành vùng thứ bảy. Phú Thọ thuộc vùng Trung du và miền núi phía Bắc; Bắc Ninh thuộc Đồng bằng sông Hồng; Tây Ninh thuộc Đông Nam Bộ; Lâm Đồng thuộc vùng Duyên hải Nam Trung Bộ và Tây Nguyên theo phạm vi bài học. Phạm vi các đơn vị sau nhập khác phần tỉnh cũ cùng tên, nên không lựa polygon bằng tên cũ đơn thuần.

## Thời điểm địa giới và số liệu

Lớp 6 B04, lớp 8 B01 và lớp 12 B01 có dữ kiện hành chính năm 2025 được ghi rõ trong lý thuyết. Chú thích mới không được biến mốc ấy thành danh mục hiện hành năm 2026. Tên hình hiện hành nên dùng “34 đơn vị hành chính cấp tỉnh” và ghi mốc kiểm nguồn trên chính hình; chưa dùng lại “28 tỉnh + 6 thành phố” như số hiện tại.

Root thông báo agent nguồn đang kiểm NQ36/2026/QH16 về Quảng Ninh từ 01/09/2026 và NQ62/2026/QH16 ngày 21/11/2026 về điều chỉnh Hà Nội–Phú Thọ. Đây là đầu mối do root chuyển, agent curriculum chưa tự đọc/kiểm. Phải xử lí xong trước khi ghi bản đồ “hiện hành”. Điều chỉnh Hà Nội–Phú Thọ còn có thể làm lệch nền giữa hai vùng Trung du và miền núi phía Bắc/Đồng bằng sông Hồng so với bản SGK đã đối chiếu tháng 11. Không ghép polygon mới rồi gọi là ranh SGK chính xác; ghi riêng mốc nghiên cứu và mốc nền hình học.

Số liệu 2024 trong các bài vùng phải giữ năm, đơn vị và phạm vi thống kê của SGK. Màu vùng trong sơ đồ định vị không biểu thị dữ liệu kinh tế 2024. Không ghi địa giới sau nhập thành địa giới lịch sử năm 2024 và không tự quy đổi thống kê giữa các bộ địa giới.

Bản đồ cấp tỉnh không tự xác lập phạm vi nội thuỷ, lãnh hải, EEZ hoặc thềm lục địa. Các đảo, quần đảo và ô phụ cần quy ước cùng nguồn có thẩm quyền; không vẽ đường biển suy từ polygon đất liền.

## Tái dùng lớp 11

Tám vị trí tùy chọn có mã chính xác ở B06, B11, B15, B18, B20, B23, B26, B30. Đọc câu quan sát trước khi dùng: hình phải có các nhãn phù hợp như Đông Nam Á, Nhật Bản, Trung Quốc, Nam Phi, Hoa Kỳ và A-la-xca. Với Hoa Kỳ, phải chứa hoặc giải thích vị trí ngoài khung của Ha-oai, tránh hiểu phần liền kề là toàn lãnh thổ. Nếu hình không có đủ nhãn, bỏ vị trí hoặc sửa câu quan sát đúng phần nhìn thấy.

Không thêm hình châu lục chung vào EU/ASEAN để thay bản đồ thành viên có mốc năm, hoặc bài thực hành Ô-xtrây-li-a đòi bản đồ kinh tế năm 2020. Ở lớp 10, bản định vị cũng không cung cấp các lớp kiến tạo, khí hậu, phân bố dân cư hoặc kinh tế mà các bài thực hành yêu cầu.

## Kiểm tra thực tế đã chạy

`python /workspace/work/maps-20261206/build-map-audit.py`: đạt kiểm 196 mã bài, mọi sectionId tồn tại trong inquiryPath, mọi subtopicIndex nằm đúng nhánh, mọi sourceId có trong bank lớp, không trùng vị trí và không bài nào quá hai bản đồ. Kiểm học liệu theo cấu trúc nguồn không thay kiểm nguồn bản đồ, kiểm thị giác, nghiệm thu giáo viên hoặc nghiệm thu trên thiết bị.
