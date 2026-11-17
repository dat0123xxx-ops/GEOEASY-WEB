# GEOEASY — poster theo nội dung khối lớp, 17/11/2026

Thực hiện yêu cầu mới: sáng tạo thêm để từng thẻ thể hiện đúng nội dung khối lớp, giữ phong cách nghệ thuật Mono Portfolio. Đây là đợt giao diện bổ sung trước U56, không tăng số đợt kế hoạch.

## Kết quả

Thay cách lặp bốn hình theo chỉ số bằng tám bố cục SVG riêng. Trang chủ và thẻ ở trang cấp học dùng cùng một bảng gán theo lớp, gồm cả nhãn chủ đề bằng HTML.

| Thẻ | Chủ đề gợi hình |
| --- | --- |
| Lớp 6 | Địa cầu kinh–vĩ tuyến, Mặt Trời, hoa gió và nước: Trái Đất, bản đồ và thiên nhiên |
| Lớp 7 | Tờ bản đồ gấp, hình khối các châu lục và hoa gió: khám phá châu lục |
| Lớp 8 | Núi tròn, rừng, sông uốn khúc, mây và mưa: thiên nhiên nhiệt đới Việt Nam; bỏ hình núi tuyết |
| Lớp 9 | Ruộng, nhà máy, nhà ở, đô thị và giao thông: dân cư và các hoạt động kinh tế Việt Nam |
| Lớp 10 | Ba lớp bản đồ mở: tự nhiên, nước/sử dụng đất và đô thị; thể hiện cả tự nhiên và kinh tế–xã hội |
| Lớp 11 | Mạng kết nối quốc tế, cảng và tàu hàng: các nền kinh tế, khu vực và toàn cầu hoá |
| Lớp 12 | Núi, ruộng, đô thị, biển nối bằng tuyến liên kết: sự đa dạng và tổ chức không gian Việt Nam |
| Ôn tập | Sách mở, phiếu bài làm, dấu kiểm và bút: tự học và tự kiểm tra |

Đồ hoạ gợi chủ đề, không phải bản đồ học thuật, ranh giới chính trị hoặc biểu đồ số liệu. Hình lớp 12 là các cảnh quan nối nhau, không vẽ đường biên quốc gia hoặc chia vùng giả định. Đã đối chiếu 35 ví dụ bài học trong danh mục hiện có; xem `evidence/grade-posters/curriculum-artwork.json`. Không thay thế nghiệm thu học thuật.

Giữ tám màu pastel, mực đen/giấy kem, nền lưới, khung 2:3 và khoảng trống tiêu đề. CSS, phông chữ, bố cục bốn/hai cột, animation, logo và địa cầu hero giữ nguyên. Tranh Atlat ở phần khám phá giữ nguyên. SVG ẩn với trình đọc màn hình; tên lớp, chủ đề và liên kết vẫn là HTML đọc được.

## Mã nguồn và phạm vi

- `src/components/ui/GeographyArtwork.tsx`: tám cảnh riêng, dùng topic có kiểu thay phép chia dư; giữ hero và cảnh Atlat.
- `src/components/ui/gradePosterThemes.ts`: bảng chủ đề/nhãn dùng chung cho bảy lớp.
- `src/features/home/HomePage.tsx`, `src/components/ui/GradeCard.tsx`: cùng chủ đề theo lớp, ôn tập riêng và chú thích tranh gợi chủ đề.
- `src/utils/monoNavigation.test.ts`: thêm hai kiểm thử bắt lỗi lặp hình và gán khác nhau giữa trang chủ/cấp học.

Toàn bộ `src/content`, nguồn/baseline duyệt, 196 bài/340 MCQ/56 case/162 đặc tả minh hoạ học tập, 35 provisional/161 in_review không đổi. Giữ routes, dữ liệu tiến độ, logic ôn tập, 3D, GLB, Atlat, camera/trục/zoom và các phụ thuộc ứng dụng. Không thêm ảnh bên ngoài, phông hoặc gói runtime.

## Kiểm tra

TypeScript, **288 kiểm thử**, build và guard thứ tự CSS production đạt. Render 32 trạng thái trang chính tĩnh, xác minh đủ 196 liên kết bài. Tám cảnh có hình học riêng sau khi loại nhãn/màu, SVG ID không trùng và mọi tham chiếu nội bộ đều tồn tại. Hero SVG giống hệt bản trước.

Đã raster hoá và xem trực tiếp tám tranh vector trong [bản ghép minh hoạ](evidence/grade-posters/artwork-contact-sheet.png). Bản ghép dùng chữ SVG minh hoạ vị trí tiêu đề, không phải ảnh chụp trang web. CairoSVG chỉ cài trong `/tmp` để kiểm tranh, không thêm vào ứng dụng.

Chưa thử trình duyệt 375 px/máy tính, CSS thực, thao tác, focus, menu hoặc WebGL do thiếu công cụ trình duyệt được hỗ trợ. Kết quả SSR và bản ghép tranh không xác nhận các phạm vi đó.

## Phát hành và bước tiếp

Đã phát hành **Site v45**, trạng thái `succeeded`, cùng [đường dẫn web](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/#chon-lop) và quyền riêng cho chủ sở hữu. Source `c27bb68da94da518e4b18f8ab90afd09398c5f43`, deployment `appgdep_6afc39b189088191b4bcd13977ef2cfa`; phiên bản/source/deployment và archive 59 file đã đối chiếu qua Sites. Archive build SHA256 `01c66b60945aa9d6d5017eeddaa35080c0387309fe5c454bf5ae9e085222d6b4`; Sites canonical archive content hash `sha256:7eae336ee6b10121a8d5d4bfa4c383209b3c9e0eb21e06193dca86dbddb9db7a` (hai định dạng đóng gói khác nhau). Xem `evidence/grade-posters/publication.json`. Hồ sơ hậu phát hành được lưu bằng commit tài liệu riêng; nguồn đang chạy là SHA trên.

Tiến độ kế hoạch vẫn **55/69 = 79,7%**, giai đoạn 7 hoàn tất 9/9. **U56 chưa bắt đầu**; đợt kế hoạch tiếp theo là lớp 12 Bài 1–5 khi được giao.
