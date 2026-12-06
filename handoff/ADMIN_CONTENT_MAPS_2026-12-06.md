# Rà học liệu, hành chính sau sắp xếp và bản đồ minh họa — 06/12/2026

Người dùng yêu cầu bổ sung bản đồ, lưu ý địa giới/địa danh sau sáp nhập, rồi rà toàn bộ bài để sửa kiến thức thiếu nghĩa hoặc thiếu liên kết. Đợt này biên tập trực tiếp phần học và câu hỏi; không thay các mốc nghiệm thu bằng kết quả kiểm tự động.

## Phạm vi và kết quả nội dung

Đã đọc/rà 196 bài ở bảy khối, 543 đề mục chính, 645 nhánh, 543 câu dẫn dắt, 757 câu ôn, 340 MCQ và 56 cụm đúng–sai/224 nhận định. 92 bài có thay đổi; 148 câu mở đầu được chỉnh để đúng chủ đề, đủ dữ kiện và không đòi nhớ thuật ngữ chưa học. Sửa 11 thân đề mục và 11 thân nhánh; đồng bộ body, summary, readingGroups và keyIdeas. Giữ thứ tự Chương/Phần → bài → đề mục → nhánh của SGK.

- Chuyển ba ví dụ về đúng đề mục ở 6B07, 6B08, 7B06. Các bài thực hành kinh tế không còn dùng tình huống con suối/cây sân trường lạc chủ đề.
- Sửa giải thích GDP để phân biệt giá trị hàng hóa/dịch vụ cuối cùng với tổng giá trị sản xuất; giữ công thức, đơn vị và điều kiện so sánh.
- Số 4,4 tỉ lượt hành khách hàng không năm 2019 ở 10B34 được ghi đúng phạm vi thế giới; không gọi là số liệu của một nước.
- Chỉnh sáu câu ôn, 26 phương án nhiễu trong 12 MCQ, và lời giải/khoảng trắng ở sáu cụm đúng–sai. Giữ mã câu hỏi, đáp án đúng, số câu, liên kết đề mục và dữ liệu lịch sử làm bài.
- Giữ các số liệu 2024, bảng/địa giới 2025 và thống kê quốc tế theo đúng năm nguồn; không gán lại số cũ cho địa bàn mới.

Các báo cáo theo khối nằm trong [hồ sơ kiểm tra](evidence/admin-content-maps-2026-12-06/content-audit.json). Chênh lệch chính xác trước/sau được lưu riêng trong `src/utils/fixtures/administrativeContentReview.json`; các kiểm thử lịch sử vẫn kiểm được bank cũ sau khi đảo đúng những thay đổi đã ghi nhận. Không ghi đè các fixture hoặc baseline duyệt cũ. 99 model bài có fingerprint mới, 97 model còn lại giữ dấu hiện hành trước đợt này.

## Địa giới và tên hành chính

Mốc đối chiếu là **06/12/2026**: 34 đơn vị cấp tỉnh, gồm 25 tỉnh và 9 thành phố trực thuộc trung ương. Danh sách 28 tỉnh/6 thành phố thuộc mốc 2025 được giữ khi giải thích lịch sử, phân biệt rõ với hiện hành.

| Thay đổi đã có hiệu lực | Văn bản | Mốc hiệu lực |
| --- | --- | --- |
| Đồng Nai chuyển thành thành phố trực thuộc trung ương | 30/2026/QH16 | 30/04/2026 |
| Quảng Ninh chuyển thành thành phố trực thuộc trung ương | 36/2026/QH16 | 01/09/2026 |
| Bắc Ninh chuyển thành thành phố trực thuộc trung ương | 39/2026/QH16 | 20/09/2026 |

Ba chuyển loại giữ toàn bộ diện tích trước đó. Đặc khu Hoàng Sa thuộc Đà Nẵng, đặc khu Trường Sa thuộc Khánh Hòa được đối chiếu NQ1659 và NQ1667 năm 2025. Không thay địa danh địa lí hoặc địa danh lịch sử chỉ vì trùng tên tỉnh cũ. Từ “thị trấn” trong định nghĩa vùng đô thị thế giới vẫn phù hợp ngữ cảnh, không phải danh sách đơn vị Việt Nam hiện hành.

NQ62/2026/QH16 điều chỉnh Hà Nội–Phú Thọ chỉ có hiệu lực **01/01/2027**, chưa áp dụng vào bản đồ ở mốc hiện tại. Cần rà lại geometry/phạm vi vùng khi đến mốc đó; không tự suy tọa độ từ diện tích chuyển giao.

Nguồn và ngày hiệu lực: [manifest đối chiếu](evidence/admin-content-maps-2026-12-06/admin-sources/manifest.json), cùng `src/content/vietnamAdministrativeUnits.json`. URL văn bản Chính phủ được gắn trong nguồn bài và chú thích bản đồ.

## Bản đồ trong bài học

Thêm 15 SVG tại 28 vị trí trong 25 bài: tám bản thế giới/châu lục, một bản hành chính Việt Nam và sáu bản vùng. Tổng registry hiện có 44 hình/113 vị trí. Chỉ nhập 28 vị trí cốt lõi; tám vị trí lớp 11 tùy chọn chưa nhập vì lược đồ châu lục chưa đủ nhãn chi tiết để phục vụ đúng yêu cầu.

Bản Việt Nam dùng hình học sau sắp xếp thực từ GSO/OCHA COD-AB v02, CC BY-IGO 3.0; giữ đủ 2.703 thành phần đa giác và ba lỗ. Chuyển phép chiếu, giản lược đồng bộ biên chung và thêm tên hiện hành. Các ô Hoàng Sa/Trường Sa giữ 18/310 mảnh địa giới của nguồn, không mô tả thành diện tích đất nổi hoặc đường phân định biển. Nguồn có weak-ring self-intersection tồn tại ở An Giang; không gọi sản phẩm này là bản đồ pháp lí.

Bản thế giới dùng đường bờ Natural Earth Public Domain, không có ranh giới hành chính. Châu Mỹ được ghi hai phần Bắc Mỹ/Nam Mỹ theo bài học; ghi đủ năm đại dương. Nam Cực có phép chiếu và hướng Bắc phù hợp với khung cực. Hình đều có hướng, lưới độ, chú giải, nguồn/giấy phép, mốc và giới hạn; không đặt thước khoảng cách cố định sai phép chiếu. PDF bản đồ chính thức cập nhật tháng 10/2026 chỉ được dùng đối chiếu, không đưa vào gói web.

Hình, chú thích và âm thanh chỉ xuất hiện sau khi trả lời đúng câu mở đề mục. Giữ alt, lazy loading, xem ảnh lớn và fallback khi lỗi. Bảng đối chiếu 34 tên hiện hành/địa bàn trước sắp xếp đặt trong phần mở rộng của bản toàn quốc; hỗ trợ bàn phím và cuộn bảng. Tiêu đề hình không tạo thêm đề mục SGK. Chú thích riêng của bài không ghi đè giới hạn khoa học của bản đồ.

## Kiểm tra và giới hạn

Kiểm JSON/nguồn, câu hỏi, cấu trúc, nhóm đọc, mở khóa, narration, SVG, hình học và bảng đối chiếu được thực hiện. Raster 15 SVG bằng librsvg/cairo và đã xem hình; đây không phải kiểm trình duyệt/điện thoại thật. 493 tệp nguồn/tài nguyên ngoài phạm vi giữ nguyên, gồm các mô hình, toán học, Storage, ảnh cũ, baseline và fixture lịch sử. Không thêm dependency.

581/581 kiểm thử và typecheck đạt sau chỉnh cuối; audit ngân hàng đề có 0 lỗi cấu trúc và 197 cảnh báo đã có từ trước về độ phủ. Các cảnh báo không được coi là đã nghiệm thu chuyên môn. Kết quả build/đóng gói và biên nhận xuất bản được bổ sung trong evidence sau khi chạy. Nghiệm thu giáo viên/học sinh, thiết bị thật, hiệu chuẩn địa cầu, U109/U110, V1, 22/24 và kết nối/live Cloudflare giữ trạng thái thực tế trước đợt này. GitHub chỉ cập nhật `dat0123xxx-ops/GEOEASY-WEB/main`; giữ Site/audience hiện có.

## Phát hành đã xác nhận

Sites **v94**, nguồn `fb763764a682d63d6e8260bd796a1a253c820e55`, deployment `appgdep_6b15713ddbd8819183af106417eb2f26`: **succeeded**. Giữ chủ sở hữu riêng và cùng URL. GitHub CI [47661007594](https://github.com/dat0123xxx-ops/GEOEASY-WEB/actions/runs/47661007594) thành công, gồm frozen install,581tests,typecheck,build,releasecheck và kiểm giọng Việt WASM.

Bản dựng sạch165file; gói167file/33.436.828byte; từng hash đã kiểm. Ba ngân sách JS gzip9 gồm thú cưng: lớp6 134.097/135.000; Atlat179.841/200.000; địa cầu304.601/325.000byte. Đây là kiểm artifact, không phải số đo trình duyệt/thiết bị. Biên nhận [publication.json](evidence/admin-content-maps-2026-12-06/publication.json) tách hashgzip cục bộ với hash/size tar do dịch vụ chuẩn hóa.
