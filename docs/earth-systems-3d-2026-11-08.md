# GEOEASY · Cấu tạo, các quyển và mảng kiến tạo 3D

Ngày cập nhật: 08/11/2026. Mục tiêu: để học sinh quan sát đúng mô hình cần cho bài đang học, có thể mở ngay trong bài hoặc đi vào không gian 3D riêng và quay lại bài.

Tiếp nối: [cải thiện luồng quay lại bài, nhớ lựa chọn và xem rộng](earth-learning-flow-2026-11-08.md). Chế độ xem rộng mới thay cho Fullscreen API được mô tả trong phần kiểm chứng lịch sử bên dưới.

Bổ sung tiếp theo: [tạo núi và hệ quả chuyển động mảng](mountain-building-2026-11-08.md), mở rộng phần thử tiếp xúc thành bốn cơ chế có thanh tua/phát và câu tự luyện riêng.

## Kết quả

- Thư viện: /thu-vien-3d. Phòng 3D: /mo-hinh-3d/trai-dat?modun=structure (hoặc spheres, plates).
- Ba mô-đun liên kết 19 bài qua 21 liên kết mô-đun–bài học. Mô hình chỉ được tải khi học sinh chủ động mở 3D trong bài; không đưa Three.js vào phần đọc trước đó.
- Cấu tạo: mặt cắt mở/đóng, bóc lần lượt vỏ, man-ti, nhân ngoài, quan sát nhân trong; chọn qua chú giải hoặc mô hình. Nhắc ba lớp chính theo SGK và hai phần của nhân.
- Các quyển: cảnh quan giả định gần bề mặt với đá, đất, nước, không khí, cây và sinh vật nước; ẩn/hiện, khôi phục toàn bộ, chọn quyển và bốn mối tương tác nước. Không mô tả năm quyển thành các vỏ kín lồng nhau.
- Mảng: địa cầu cùng hệ tọa độ cho đường bờ và ranh giới; lọc kiểu ranh giới, tìm 10 mảng nhận biết; ba mặt cắt cơ chế xô, tách, trượt có thanh tua.
- Xoay, thu phóng, đặt lại góc nhìn, tự xoay tự chọn, hỗ trợ bàn phím. Giảm chuyển động tắt tự xoay và quán tính. Dừng vẽ khi ra khỏi vùng nhìn hoặc tab bị ẩn; SVG giới hạn nhịp tự xoay.
- Một câu tự kiểm tra bốn đáp án/mô-đun, phản hồi và giải thích. Đây là tự luyện trong mô hình, không sửa ngân hàng 340 MCQ/56 cụm dữ kiện, không cộng vào điểm thi hay tự đánh dấu hoàn thành bài.
- Tất cả mô-đun và câu mới ở trạng thái in_review, ghi chờ giáo viên duyệt; các trạng thái đối chiếu SGK hiện có được giữ nguyên.

## Giới hạn mô hình và dữ liệu

- Màu sắc quy ước, lớp vỏ được phóng đại, kích thước/cảnh quan không dùng đo đạc. Man-ti chủ yếu là đá rắn; không minh họa toàn bộ man-ti thành biển magma. Thạch quyển gồm vỏ và phần trên cùng cứng của man-ti.
- Thủy quyển theo SGK gồm nước lỏng, rắn, hơi. Sinh quyển giao với đất, nước và không khí; lớp đất không phủ kín đại dương. Cảnh không thay thế sơ đồ các tầng khí quyển hoặc bản đồ phân bố đất/sinh vật của SGK.
- Truy vấn phân trang đủ lớp Plates (ID1) của USGS ngày 08/11/2026: 1.175 đoạn độc lập, gồm 63 hội tụ, 517 tách giãn, 544 trượt và 51 Other. Giữ nhãn LABEL và tên hai mảng theo dịch vụ; không tự phân loại Other, không gắn tốc độ tự tạo. Không gồm lớp Microplates ID0.
- Dịch vụ trích Bird (2003), DOI10.1029/2001GC000252 và DeMets và cộng sự (2010), DOI10.1111/j.1365-246X.2009.04491.x. Sơ đồ này chi tiết hơn cách gộp bảy mảng lớn ở lớp6; có tách Ấn Độ và Ô-xtrây-li-a. Đường trắng khi chọn mảng chỉ làm sáng các ranh giới liên quan.
- Đất liền: 127 vòng ngoài từ Natural Earth ne_110m_land, public domain. Chỉ dùng làm mốc tự nhiên, không có ranh giới hành chính. Tọa độ cầu và UV được tạo từ cùng kinh/vĩ độ; các cung qua180° đi theo đoạn ngắn trên mặt cầu.
- Thanh tua biểu diễn một cơ chế, không dự báo vị trí mảng, động đất, khoảng cách hay thời gian thực. Trường hợp hội tụ đang vẽ là ví dụ hút chìm; phần giải thích phân biệt với va chạm lục địa.
- Có hai bộ dựng: WebGL khi trình duyệt cấp context; SVGRenderer dự phòng vẫn dùng vật thể, camera và phép chiếu3D thật, với hình học rút gọn/đường bờ. Không dùng ảnh tĩnh thay cho thao tác3D.

## Kiểm chứng

- Cổng xuất bản: npm test (77 kiểm thử), npm run typecheck và build-site. Kiểm tra ánh xạ bài/mục, trạng thái in_review/partial_outline, phân trang dữ liệu, tọa độ/UV, cung qua180°, bán kính mặt cắt/normal, cơ chế tiếp xúc và dựng đủ các cảnh dự phòng trong Node.
- Trình duyệt kiểm tra không cấp WebGL. Đã quan sát và tương tác cả ba cảnh bằng SVG3D; nhánh WebGL được kiểm tra biên dịch và hình học, chưa kiểm chứng hình ảnh trên GPU trong môi trường này.
- Đã thử chọn/bóc/khôi phục lớp, ẩn/hiện tất cả quyển, mối liên hệ, chọn Thái Bình Dương, các kiểu tiếp xúc, tua bằng phím, câu đúng/sai, tự xoay/dừng, phím xoay trong SVG (hình học chiếu thay đổi), giảm chuyển động và sáng/tối.
- Cả ba mô-đun: iframe390/768px (nội dung thực375/753px) không tràn ngang. Kiểm tra tiếp xúc mảng trên điện thoại, tự luyện và khôi phục trạng thái rỗng.
- Trong bài geo6-b10: chưa mở thì không có scene; đã mở3D trong bài và đi sang trang mảng với from, quay lại bài đúng. Bài geo10-b14 mở sẵn thổ nhưỡng quyển.
- Fullscreen API bị trình duyệt kiểm tra từ chối; nhánh thông báo thất bại hoạt động, không xác nhận chuyển toàn màn hình thực tế. Các điều khiển còn lại tiếp tục dùng được.
- Trang iframe QA tạm được xóa trước đóng gói. Không sửa camera/hiệu chuẩn của EarthViewer GLB hay dữ liệu Atlat G01.

## Ánh xạ bài học

| Lớp | Bài | Mô-đun | Đề mục liên quan |
|---|---|---|---|
| 6 | Cấu tạo của Trái Đất. Các mảng kiến tạo (geo6-b10) | Cấu tạo Trái Đất | 1. Cấu tạo bên trong của Trái Đất |
| 6 | Cấu tạo của Trái Đất. Các mảng kiến tạo (geo6-b10) | Các mảng kiến tạo | 2. Các địa mảng (mảng kiến tạo) |
| 6 | Quá trình nội sinh và quá trình ngoại sinh. Hiện tượng tạo núi (geo6-b11) | Các mảng kiến tạo | 2. Hiện tượng tạo núi |
| 6 | Núi lửa và động đất (geo6-b12) | Các mảng kiến tạo | 1. Núi lửa; 2. Động đất |
| 6 | Lớp vỏ khí của Trái Đất. Khí áp và gió (geo6-b15) | Các quyển tự nhiên | 2. Các tầng khí quyển |
| 6 | Thủy quyển và vòng tuần hoàn lớn của nước (geo6-b19) | Các quyển tự nhiên | 1. Thuỷ quyển; 2. Vòng tuần hoàn lớn của nước |
| 6 | Sông và hồ. Nước ngầm và băng hà (geo6-b20) | Các quyển tự nhiên | 2. Nước ngầm (nước dưới đất); 3. Băng hà (sông băng) |
| 6 | Biển và đại dương (geo6-b21) | Các quyển tự nhiên | 1. Đại dương thế giới |
| 6 | Lớp đất trên Trái Đất (geo6-b22) | Các quyển tự nhiên | 1. Các tầng đất; 2. Thành phần của đất |
| 6 | Sự sống trên Trái Đất (geo6-b23) | Các quyển tự nhiên | 1. Sự đa dạng của sinh vật dưới đại dương; 2. Sự đa dạng của sinh vật trên lục địa |
| 10 | Sự hình thành Trái Đất, vỏ Trái Đất và vật liệu cấu tạo vỏ Trái đất (geo10-b04) | Cấu tạo Trái Đất | 2. Đặc điểm của vỏ Trái Đất |
| 10 | Thạch quyển, thuyết kiến tạo mảng (geo10-b06) | Cấu tạo Trái Đất | 1. Thạch quyển |
| 10 | Thạch quyển, thuyết kiến tạo mảng (geo10-b06) | Các mảng kiến tạo | 2. Thuyết kiến tạo mảng |
| 10 | Nội lực và ngoại lực (geo10-b07) | Các mảng kiến tạo | 1. Nội lực tác động đến địa hình |
| 10 | Thực hành: Sự phân bố các vành đai động đất, núi lửa (geo10-b08) | Các mảng kiến tạo | Bước 2. Liên hệ với sự chuyển dịch mảng |
| 10 | Khí quyển, các yếu tố khí hậu (geo10-b09) | Các quyển tự nhiên | 1. Khái niệm khí quyển |
| 10 | Thủy quyển, nước trên lục địa (geo10-b11) | Các quyển tự nhiên | 1. Khái niệm thuỷ quyển |
| 10 | Nước biển và đại dương (geo10-b12) | Các quyển tự nhiên | 1. Tính chất của nước biển và đại dương |
| 10 | Đất trên Trái Đất (geo10-b14) | Các quyển tự nhiên | 1. Khái niệm đất và vỏ phong hoá |
| 10 | Sinh quyển (geo10-b15) | Các quyển tự nhiên | 1. Khái niệm; 2. Đặc điểm của sinh quyển |
| 10 | Vỏ địa lí, quy luật thống nhất và hoàn chỉnh của vỏ địa lí (geo10-b17) | Các quyển tự nhiên | 1. Vỏ địa lí; 2. Quy luật thống nhất và hoàn chỉnh của vỏ địa lí |

## Nguồn

- [NASA Space Place · Các lớp bên trong Trái Đất](https://spaceplace.nasa.gov/earth-fan/en/)
- [USGS · Inside the Earth](https://pubs.usgs.gov/gip/dynamic/inside.html)
- [USGS · Các mảng có nổi trên magma không?](https://www.usgs.gov/faqs/are-tectonic-plates-floating-magma)
- [USGS · What is a tectonic plate?](https://pubs.usgs.gov/gip/dynamic/tectonic.html)
- [USGS · Ranh giới mảng (nguồn Bird 2003, DeMets 2010)](https://earthquake.usgs.gov/arcgis/rest/services/eq/map_plateboundaries/MapServer)
- [NASA · Tương tác giữa các quyển](https://mynasadata.larc.nasa.gov/basic-page/earth-system-interactions-background-information)
- [NASA · Sinh quyển](https://mynasadata.larc.nasa.gov/basic-page/about-biosphere)
- [Natural Earth · Dữ liệu đất liền 1:110 triệu, public domain](https://www.naturalearthdata.com/about/terms-of-use/)

Dữ liệu có nguồn và quy trình tái tạo trong scripts/prepare-earth-geodata.py và src/content/data/earth-geography.json. Các nguồn SGK cụ thể theo từng mục được lưu trong bản audit JSON cùng tên.

## Ảnh kiểm chứng

- [Cấu tạo](previews/geoeasy-earth-structure.jpg)
- [Các quyển](previews/geoeasy-earth-spheres.jpg)
- [Mảng kiến tạo](previews/geoeasy-earth-plates.jpg)
- [Điện thoại/máy tính bảng](previews/geoeasy-earth-mobile.jpg)
