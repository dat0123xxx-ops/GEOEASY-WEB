# Bản đồ hành chính minh họa GEOEASY — 06/12/2026

Đã sinh 7 SVG tự chứa: toàn quốc và 6 vùng theo phạm vi bài học SGK 2026. Không dùng đường ranh 63 tỉnh rồi đổi nhãn. Mã và danh mục khớp 34 đơn vị; 25 tỉnh và 9 thành phố theo các văn bản đã có hiệu lực đến 06/12/2026. Không áp dụng sớm Nghị quyết 62/2026/QH16 (hiệu lực 01/01/2027).

- Nguồn hình học: GSO / OCHA ROAP / OCHA FIS / HDX, COD-AB Vietnam v02, CC BY-IGO 3.0. Nguồn và giấy phép nằm trong `../admin-sources/manifest.json` và trong metadata từng hình. Không đưa bản PDF bản đồ chính thức vào web; giấy phép tái sử dụng PDF chưa được xác lập.
- Đối chiếu tên và loại hình theo văn bản chính thức và bản đồ quốc gia cập nhật tháng 10/2026. Nguồn hình học tháng 9/2025 được giữ; ba thay đổi tỉnh thành thành phố trong 2026 không đổi diện tích/địa giới.
- Dùng bản đã giản lược đồng bộ biên chung `vietnam-34-hdx-coverage-006.geojson` với ngưỡng 0,006 độ, giữ đủ 2.703 thành phần đa giác và 3 lỗ. Bản 0,003 độ làm vượt ngân sách bản phát hành; không dùng các bản Douglas–Peucker 750m có lỗi topology mới.
- Tọa độ chiếu trụ cách đều, vĩ tuyến chuẩn 16°B; Bắc ở trên. Không có thước khoảng cách cố định. Các nhãn số là mã đơn vị; bảng mã/tên đọc được ở cạnh. Khung nhỏ có màu/nền trung tính, không giả định mọi phần ngoài phạm vi là nước hoặc đất.
- Toàn quốc và vùng Duyên hải Nam Trung Bộ–Tây Nguyên có hai ô đảo. Hoàng Sa giữ 18 thành phần từ Đà Nẵng. Trường Sa giữ 310 thành phần từ Khánh Hòa: 304 nằm hoàn toàn phía đông 110°Đ và 6 thành phần thuộc dải phía nam (vĩ độ dưới 10°B) có phần phía tây kinh tuyến 110°Đ. Trong 6 thành phần này, 5 nằm hoàn toàn phía tây 110°Đ và 1 cắt kinh tuyến này (109,903861–110,071633°Đ, 7,808694–8,024789°B). Không bỏ sáu thành phần này khi chia khung. Báo cáo ban đầu đếm thiếu 5 thành phần ở phía tây 110°Đ; các SVG và manifest đã giữ đủ 310 từ đầu, phần kiểm QA đã được bổ sung đối chiếu trực tiếp số ô đảo với cả geometry nguồn và manifest. Các mảnh là hình học hành chính của nguồn; không được xem là hình dáng/diện tích đất nổi. Không vẽ đường phân định biển.
- Các vòng lớn làm tròn 0,1 pixel SVG; vòng dưới 1 pixel vuông giữ 0,001 pixel. QA kiểm mọi vòng còn diện tích khác 0; số thành phần/lỗ SVG khớp bản nguồn theo từng mã tỉnh.

## Kết quả

`manifest.json` dùng để nhập registry hình minh họa; `asset-report.json` có kích thước/SHA-256; `qa-report.json` có kiểm XML, an toàn, mã, vòng đa giác, số tỉnh/vùng và ngày hiệu lực. Tổng bảy tệp 621.712 byte thô, 226.919 byte gzip độc lập. Root cần đo lại gói phát hành thực tế.

Đã render cả bảy SVG ở kích thước gốc bằng librsvg/cairo; đã xem bản PNG và contact sheet, sửa nhãn Hà Nội/Phú Thọ sát nhau, tọa độ sát nhan đề ô đảo, ngắt dòng chú giải. Cảnh báo fontconfig không có thư mục cache ghi được không làm hỏng raster; dùng DejaVu Sans. Không có script, ảnh ngoài, href hay phụ thuộc trình duyệt trong SVG. Chưa có phép thử browser/mobile hoặc nghiệm thu của giáo viên/bản đồ chuyên môn. Hình học An Giang có weak-ring self-intersection tồn tại từ bộ nguồn; không gọi đây là bản đồ pháp lí.
