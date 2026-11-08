# GEOEASY · Học trực quan v1 · 08/11/2026

Phạm vi: 7 bài mẫu, mỗi khối 6–12 một bài. Nội dung hướng tới học sinh, gắn trực tiếp với các mục đã đối chiếu trong SGK Kết nối tri thức với cuộc sống. Toàn bộ minh họa ở trạng thái `in_review`, hiển thị chờ giáo viên duyệt.

## Hành vi mới

- Đường đi trong bài: đọc đề mục → thử minh họa → tự kiểm tra. Điều hướng đưa cả vị trí cuộn và tiêu điểm bàn phím đến đúng phần.
- Tọa độ: thanh trượt, chạm lưới, ví dụ bán cầu; xử lí kinh tuyến 0°/180°, Xích đạo và hai cực. Lưới phẳng không dùng so sánh độ dài trên mặt cầu.
- Châu Âu: bốn nhánh địa hình, khí hậu, sông ngòi, đới thiên nhiên; đọc lại chính nội dung mục con của bài.
- Khí hậu: hai bộ số liệu 12 tháng giả định; chọn tháng, đối chiếu hai trục °C/mm, cực trị đồng hạng, biên độ nhiệt và tổng mưa, bảng số liệu. Mẫu A có tổng mưa 1.350 mm, biên độ 13°C; mẫu B có biên độ 3°C.
- Mật độ: đổi số dân, diện tích của A/B; công thức hiện đơn vị và kết quả; chấp nhận dấu phẩy thập phân. Mật độ không tự quyết định loại hình quần cư.
- Bản đồ: đủ năm phương pháp. Diện tích hình tròn tỉ lệ quy mô; mũi tên chỉ hướng/khối lượng theo chú giải; hình tròn cơ cấu có cùng tổng quy ước; 24 chấm tương ứng 2.400 người; khoanh vùng biểu thị phạm vi có loài, có chồng lấn.
- Chuỗi sản xuất: bốn công đoạn giả định; chọn công đoạn, thử gián đoạn/khôi phục nguồn linh kiện; diễn đạt tác động có thể xảy ra, không khẳng định mọi chuỗi cùng tổ chức hoặc cùng giá trị.
- Cơ cấu: hai cơ cấu ba nhóm ngành giả định tổng 100%; các chênh lệch −15, +5, +10 điểm phần trăm. Phân biệt chênh lệch tỉ trọng với tăng trưởng và giá trị tuyệt đối. Không gắn nhãn số liệu GDP thực.
- Các ô tính có phản hồi đúng/sai, dữ liệu không hợp lệ, lời giải và làm lại. Đổi mẫu hoặc dữ kiện tính toán sẽ xóa đáp án trước; nút Làm lại khôi phục trạng thái và có thông báo.
- Mỗi minh họa có mục đọc lại kiến thức liên quan và nút đến ngân hàng câu hỏi hiện có của bài; nhãn nhận diện trong danh mục lớp.

## Phạm vi bảo toàn

Danh mục 196 mục, nội dung đề mục SGK, tiến độ hoàn thành, 340 câu MCQ và 56 cụm dữ kiện đúng–sai không thay đổi. Các ô tính minh họa không được cộng vào điểm thi hoặc tăng số câu trong ngân hàng. Camera/định vị Earth3D và dữ liệu G01 không được sửa trong giai đoạn này.

## Kiểm chứng

- Cổng kiểm tra trước xuất bản: 70 kiểm thử bằng `npm test`, `npm run typecheck`, build bằng trình đóng gói Sites.
- Kiểm thử mới kiểm tra công thức, đơn vị, dữ liệu không hợp lệ, các biên tọa độ, quy tắc diện tích kí hiệu, bảo toàn tổng cơ cấu và ánh xạ 7 bài vào đúng đề mục có nguồn.
- Kiểm tra trực tiếp cả 7 minh họa trên trình duyệt. Kiểm tra đúng/sai/nhập sai, đổi mẫu, số âm Unicode, dấu phẩy thập phân, phím Enter, thanh trượt bằng phím, làm lại và điều hướng sang câu hỏi.
- Kiểm tra giao diện sáng, tối, giảm chuyển động. Cả 7 bài ở iframe 390/768px (vùng nội dung thực 375/753px sau thanh cuộn) không làm tràn ngang trang; điều khiển và bảng giữ trong khung.
- Trang kiểm tra iframe tạm được loại khỏi bản xuất bản.
- Ảnh: [Máy tính](previews/geoeasy-visual-learning.jpg), [Điện thoại/máy tính bảng](previews/geoeasy-visual-mobile.jpg).

## Liên kết kiến thức và nguồn

### Lớp 6 · Hệ thống kinh, vĩ tuyến. Tọa độ địa lí

- Bài: `geo6-b01`; minh họa: Một điểm, hai thành phần tọa độ.
- Gắn với: 1. Hệ thống kinh, vĩ tuyến; 2. Kinh độ, vĩ độ và toạ độ địa lí.
- Đối chiếu kiến thức qua các nguồn của đúng mục học:
  - [What is latitude?](https://oceanservice.noaa.gov/facts/latitude.html)
  - [What is longitude?](https://oceanservice.noaa.gov/facts/longitude.html)
  - [What is the Prime Meridian, and why is it in Greenwich?](https://www.rmg.co.uk/stories/time/what-prime-meridian-why-it-greenwich)
  - [SGK Lịch sử và Địa lí 6, phần Địa lí — bản điện tử mã G1HH6U001h26](https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334)

### Lớp 7 · Vị trí địa lí, đặc điểm tự nhiên châu Âu

- Bài: `geo7-b01`; minh họa: Kết nối các đặc điểm tự nhiên châu Âu.
- Gắn với: 2. Đặc điểm tự nhiên.
- Đối chiếu kiến thức qua các nguồn của đúng mục học:
  - [Mission: Biomes](https://science.nasa.gov/kids/earth/mission-biomes/)
  - [What is a current?](https://oceanservice.noaa.gov/facts/current.html)
  - [SGK Lịch sử và Địa lí 7, phần Địa lí — bản điện tử mã G1HH7U001h26](https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-lich-su-va-dia-li-7.4496165284)

### Lớp 8 · Thực hành: Đọc biểu đồ khí hậu

- Bài: `geo8-b05`; minh họa: Đọc nhiệt độ và lượng mưa theo tháng.
- Gắn với: Đọc biểu đồ khí hậu.
- Đối chiếu kiến thức qua các nguồn của đúng mục học:
  - [Climate vs. Weather](https://www.noaa.gov/jetstream/global/climate-vs-weather)
  - [SGK Lịch sử và Địa lí 8 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật 2026](https://sgk.olm.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495351297)

### Lớp 9 · Phân bố dân cư và các loại hình quần cư

- Bài: `geo9-b02`; minh họa: Cùng số dân, mật độ có thể khác.
- Gắn với: 1. Phân bố dân cư.
- Đối chiếu kiến thức qua các nguồn của đúng mục học:
  - [SGK Lịch sử và Địa lí 9 – Kết nối tri thức với cuộc sống, bản điện tử cập nhật](https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589)
  - [Kết quả chủ yếu Điều tra dân số và nhà ở giữa kỳ thời điểm 01/4/2024](https://www.nso.gov.vn/default/2024/12/ket-qua-chu-yeu-dieu-tra-dan-so-va-nha-o-giua-ky-thoi-diem-0-gio-01-4-2024/)
  - [World Cities Report 2020](https://unhabitat.org/sites/default/files/2020/10/wcr_2020_report.pdf)
  - [Basic urban services](https://unitac.un.org/en/basic-urban-services-0)

### Lớp 10 · Phương pháp biểu hiện các đối tượng địa lí trên bản đồ

- Bài: `geo10-b02`; minh họa: Một lược đồ, năm cách biểu hiện.
- Gắn với: 1. Phương pháp kí hiệu; 2. Phương pháp kí hiệu đường chuyển động; 3. Phương pháp bản đồ – biểu đồ; 4. Phương pháp chấm điểm; 5. Phương pháp khoanh vùng.
- Đối chiếu kiến thức qua các nguồn của đúng mục học:
  - [Địa lí 10 – Kết nối tri thức với cuộc sống, sách học sinh điện tử](https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802)

### Lớp 11 · Toàn cầu hoá và khu vực hoá kinh tế

- Bài: `geo11-b02`; minh họa: Theo dấu một chuỗi sản xuất.
- Gắn với: I. Toàn cầu hoá kinh tế.
- Đối chiếu kiến thức qua các nguồn của đúng mục học:
  - [World Development Report 2020: Trading for Development in the Age of Global Value Chains](https://www.worldbank.org/en/publication/wdr2020)
  - [Global Value Chains](https://www.worldbank.org/ext/en/topic/trade/global-value-chains)
  - [Địa lí 11 – Kết nối tri thức với cuộc sống, bản đọc điện tử mã G1HHYD001h26](https://school.olm.vn/index.php/thu-vien-so/doc-sach/sach.4495883998.4495883998)

### Lớp 12 · Chuyển dịch cơ cấu kinh tế

- Bài: `geo12-b11`; minh họa: Tỉ trọng đổi bao nhiêu điểm phần trăm?.
- Gắn với: II. Chuyển dịch theo hướng công nghiệp hoá, hiện đại hoá.
- Đối chiếu kiến thức qua các nguồn của đúng mục học:
  - [Địa lí 12, bản đọc điện tử cập nhật 2026](https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859)
