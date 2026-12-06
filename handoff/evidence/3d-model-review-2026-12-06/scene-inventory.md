# Kiểm kê tĩnh 9 mô hình — 06/12/2026

Thư viện giữ 9 mô hình, 33 bài liên kết và 42 quan hệ. Tất cả ID có mục kiểm kê: true. Chỉ chạy factory CPU và đọc GLB JSON; không tạo renderer, không suy draw call/FPS hoặc nghiệm thu vẻ đẹp.

| ID | Tam giác theo mesh instance | Geometry riêng / GLB primitive | Material riêng | Đoạn line | Point | Phương pháp |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| structure | 37888 | 12 | 8 | 0 | 0 | computed_cpu |
| spheres | 7016 | 31 | 31 | 12 | 0 | computed_cpu |
| plates | 9216 | 5 | 5 | 4548 | 0 | computed_cpu |
| atmosphere | 6744 | 5 | 6 | 24 | 0 | computed_cpu |
| sun-earth | 3224 | 16 | 16 | 1185 | 0 | computed_cpu |
| terrain | 408 | 7 | 7 | 68 | 0 | computed_cpu |
| watershed | 288 | 9 | 9 | 112 | 18 | computed_cpu |
| orographic | 1072 | 8 | 6 | 31 | 0 | computed_cpu |
| globe | 5888 | 1 | 1 | — | — | computed_glb_json |

Số tam giác tính toàn bộ mesh được cấp phát, kể cả thành phần mặc định đang ẩn; JSON có cột visible và unique riêng. Wide lines được tính thành đoạn line, không gộp billboard shader vào tam giác mesh. Geometry/material/texture và attribute array được khử trùng lặp theo identity trong mỗi scene. Attribute bytes là mảng CPU, không phải GPU memory. Địa cầu chỉ gồm GLB, chưa gồm grid/markers runtime.

Cảnh structure/plates dùng software=false nhưng canvas CPU không có context: đã đo đầy đủ geometry, chưa tạo/đo land texture 2048×1024. Các số texture=0 ở hai cảnh đó không có nghĩa runtime không dùng texture. Mỗi factory được dispose trong finally. Mẫu terrain dùng hill/contour100/A21/B27 theo trang; các config chi tiết nằm trong JSON. Không đại diện mọi preset hoặc geometry peak.

GLB: 22669004 byte; 5888 tam giác theo mesh node, 1 texture, 1 image. SHA-256 hiện tại: `d16a9e05c6d8b8d66cf66edc560bd8f012e6480b2873a30f06086d0e13b689fa`; đối chiếu git show d74eba5: **khớp**. Không thay code, asset, GLB, texture, cấu hình hoặc chất lượng hình học trong phép kiểm kê này.
