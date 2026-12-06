# Bản đồ định vị thế giới và các châu lục

Tám SVG gốc 1000×800; chỉ dùng `land` từ dữ liệu Natural Earth 1:110m hiện có. Không đọc/vẽ lớp `boundaries` (kiến tạo) hoặc bất kì ranh giới quốc gia, tỉnh hay yêu sách lãnh thổ nào. Không có địa giới Việt Nam cũ/mới; Việt Nam chỉ là điểm 108°Đ, 14°B trên hình thế giới/châu Á.

- `build_global_maps.py`: nguồn sinh vector SVG, dùng dữ liệu kho hiện có, không tải dữ liệu mới.
- `manifest.json`: 8 mục học liệu kind=map để root tích hợp; trường file dùng phục vụ bàn giao, src là URL ứng dụng. Mọi mục in_review.
- `asset-report.json`: byte/gzip/SHA-256 từng SVG.
- `qa-report.json`: kiểm XML, chữ tối thiểu 18px, nguồn/projection và giới hạn.
- `render_global_maps.py`, `global-*.png`: bằng chứng raster librsvg/cairo, đã xem qua view_image. Không phải QA trình duyệt hoặc thiết bị.

Bảy hình chiếu trụ cách đều có cùng số pixel mỗi độ theo hai trục (vĩ tuyến chuẩn 0°); khung dọc Phi/Nam Mỹ giữ đúng tỉ lệ trục thay vì kéo ngang. Chỉ có điểm đặt tên châu lục, tránh tô lẫn khối đất liền Á–Âu–Phi hoặc Bắc–Nam Mỹ. Nam Cực dùng phương vị cách đều tâm cực Nam, vòng ngoài 50°N, không có một mũi tên Bắc cố định. Ký hiệu B/N/Đ/T là Bắc/Nam/Đông/Tây.

Nguồn: [Natural Earth land 1:110m](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/), [Public Domain](https://www.naturalearthdata.com/about/terms-of-use/). Dữ liệu lấy 08/11/2026 theo metadata kho, chỉ giữ vòng ngoài phần đất liền. Đường bờ giản lược 0,45 pixel rồi làm tròn 0,1 pixel ở kích thước gốc. Không dùng để suy diện tích/khoảng cách từ một tỉ lệ cố định hoặc thay bản đồ địa hình/hành chính.

Đã sửa sau xem PNG: nhãn vĩ tuyến bên trái bị chạm mép ở khung rộng; điểm/tên Nam Cực trên hình thế giới; nhãn cực Nam chạm 80°N; thêm giới hạn khung châu Đại Dương ngay trên SVG.
