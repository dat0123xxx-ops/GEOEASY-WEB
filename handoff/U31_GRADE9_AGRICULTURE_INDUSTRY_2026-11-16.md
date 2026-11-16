# GEOEASY U31 — Nông nghiệp, lâm nghiệp, thuỷ sản và công nghiệp lớp 9

Ngày 16/11/2026, Asia/Bangkok. Yêu cầu tiếp tục được triển khai thành U31 theo lịch đã chốt, tiếp nối U26–U30 ở Site v34. Nhánh `codex/u31-grade9-agriculture-industry`, mốc hồ sơ `6b34d75`; source ứng dụng đang phát hành trước đợt là `3c992d16e9ec48667f6f304ad77dfcab60808a8f`. Không triển khai U32 trong đợt này.

## Nội dung đã thực hiện

| Bài | Nội dung và hoạt động |
| --- | --- |
| 5 — Nông nghiệp | Nhân tố, trồng trọt/chăn nuôi và phân bố theo SGK; phân biệt diện tích, năng suất, sản lượng, giá trị và hiệu quả. Bảng giả định 10 ha × 6 tấn/ha so với 15 ha × 5 tấn/ha. |
| 6 — Lâm nghiệp và thuỷ sản | Hai cách phân loại rừng; tổng/rừng tự nhiên/rừng trồng/trồng mới; khai thác và nuôi trồng, nguồn lợi và chuỗi bảo quản. Bảng giả định tổng rừng tăng nhưng rừng tự nhiên giảm. |
| 7 — Thực hành báo cáo mô hình nông nghiệp | Đủ bốn hướng: trồng trọt hữu cơ, chăn nuôi tuần hoàn, nông nghiệp thông minh, nuôi thuỷ sản công nghệ cao. Hướng dẫn nguồn, sản phẩm/công nghệ/ý nghĩa, báo cáo và điều kiện áp dụng; bảng thu–chi/nước và phiếu bốn trường. |
| 8 — Công nghiệp | Các nhân tố và đủ năm ngành theo thứ tự SGK; đọc đúng đơn vị sản phẩm, điện năng/công suất, bản đồ và năm. Công nghiệp xanh có phòng ngừa và tuần hoàn, bảng điện mỗi sản phẩm giảm nhưng tổng điện tăng. |

Cả bốn bài có Học chi tiết và Ghi nhớ nhanh, mục tiêu, ghi nhớ, vận dụng. Giữ mã bài, ID/thứ tự/số mục chính 2/2/3/3 và các nhánh cũ. Hoàn chỉnh tám nhãn: một mục chính B8, bốn nhánh lâm nghiệp/thuỷ sản B6, một tên ngành B8 và hai chỉnh khoảng cách chữ kinh tế – xã hội B5/B8. B7 khôi phục sáu nhánh dưới mục chính: bốn mô hình, mở đầu và nội dung chính. Năm ngành B8 là gạch đầu dòng trong sách, không tự thêm a–đ.

Bảy MCQ008–014 và case `g9-case-mid1-2` chỉ sửa giải thích, nguồn; giữ đề, lựa chọn, đáp án, liên kết bài, dữ kiện và phạm vi thi. Case A thu–chi 200, B 210 triệu đồng, nước B giảm 25% so với A; 75% là phần còn lại. 55 case khác giống hệt, gồm mid1-1 của U30. Không gắn chữ đáp án cố định vào lời giải mới; giữ sửa lỗi đảo lựa chọn của U29.

Thêm bốn hoạt động bằng chứng bằng UI U12 hiện có, tổng 77 minh hoạ. 73 đặc tả cũ giống hệt; mặc định lớp 9 vẫn mở density B2. Phiếu báo cáo là ghi nháp trong lần học, không tự lưu lâu dài; nút đặt lại vẫn giải thích phạm vi xoá. Giữ giao diện sáng/tối/kính mờ, U17 G01, U20 motion, U29 ôn tập, route/storage format, tài nguyên, phụ thuộc và Earth Viewer. Camera/trục/zoom vẫn ở cuối lộ trình.

## Nguồn và giới hạn

Đã xem đủ 22 ảnh SGK học sinh tr.129–150. Nghiên cứu chia phạm vi theo hướng dẫn Sites; người tích hợp đã rà bản thảo và đọc bổ sung 11 trang 129/131/136/137/139/140/141/142/146/149/150. Hồ sơ lưu URL/hash, đề mục, số liệu đã chọn và phạm vi đọc. Không suy phiên bản in từ đường dẫn tải; không phân phối ảnh hoặc chép nguyên đoạn sách.

Thêm một nguồn UNIDO “Cleaner production and circular economy”, đọc nội dung về hiệu quả tài nguyên, phòng ngừa chất thải, thiết kế, tái chế và thay chất gây hại; không nhập thống kê/kết quả dự án. 28 nguồn cũ lớp 9 giữ nguyên. Các trang chiến lược chỉ đọc metadata hoặc trang NSO chỉ hiện phần đầu không được coi đã đọc toàn văn, không gắn vào các đoạn mới để thay bằng chứng.

Các bảng SGK được ghi năm/phạm vi/đơn vị, chủ yếu 2010–2024 hoặc 2024; địa danh và phân bố theo sách không tự thành xếp hạng hay hiện trạng năm đang học. Ví dụ hoạt động là giả định, cùng phạm vi và có dữ kiện còn thiếu. Tổng rừng tăng chưa đo phục hồi chức năng; thu–chi theo khoản đã xét khác lợi nhuận sau mọi khoản; công nghệ hay nhãn mô hình chưa chứng minh hiệu quả; điện mỗi sản phẩm khác tổng điện và chưa suy phát thải khi thiếu cơ cấu nguồn, quy mô, ranh giới tính.

## Kiểm tra

Typecheck, **235 kiểm thử** (0 lỗi/skip) và build đạt. Bốn hồi quy mới kiểm tra quan hệ diện tích–năng suất–sản lượng, rừng tổng/từng nhóm, mẫu số nước và thu–chi khớp case, điện trên sản phẩm/tổng điện. Không đổi baseline; bốn bản sửa tự về in_review.

Kết xuất React/HTML tĩnh của LessonEngine với InteractionFeedback thật: 8 trạng thái bài (4 × 2), đủ đoạn/nhánh, câu hỏi, giới hạn, nguồn, mục lục/ID duy nhất, nút chế độ, nhãn/giới hạn phiếu. Kết xuất 8 thẻ ôn tập thật (7 MCQ + 1 case) khi hiện lời giải, kiểm tra nội dung/lựa chọn/bảng/giải thích/URL nguồn. Bốn tham chiếu entry build đều có file. So với mốc trước: chỉ bốn bài, bảy MCQ, một case, một nguồn thêm và bốn visual mới trong phạm vi; 73 visual cũ/28 nguồn cũ/55 case khác giống hệt. Tổng 196 mục/340 MCQ/56 case/77 minh hoạ, 122 provisional/74 in_review.

Môi trường thiếu cua_repl.js và công cụ browser được hỗ trợ; theo hướng dẫn Sites không mở preview hoặc cài browser thay thế. Chưa nghiệm thu 375 px/máy tính, CSS thực, click/chấm/reset, focus, lưu/khôi phục, timer, tile, 3D và animation. SSR không chạy DOM/effect/sự kiện/CSS. Nội dung và hoạt động chờ giáo viên duyệt; đối chiếu đề mục và kiểm tra máy không thay nghiệm thu học thuật/trình duyệt.

## Phát hành

Đã phát hành **U31 — Site v35**, nguồn `a1d7ce600b0c7596d87454918c2e67a0b1061dbc`. Sites trả `succeeded`; deployment `appgdep_6afac9b7c2cc8191bcd9fe88a3d26312`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_6984a357802c8191babe8e9eb3c05143`. Đọc lại saved version xác nhận phiên bản, sourceSHA, deployment và archive 46 file. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Giữ quyền riêng cho chủ sở hữu.

Remote main trước push khớp source v34 và là tổ tiên bản mới; sau push xác nhận đúng HEAD. Checkout sạch khi push/đóng gói. Archive chỉ manifest/dist từ cùng source, 23778451 byte, SHA-256 `3a17c3e4151d3324a917d63dfe081b30293fc0f2d217002606bbe41413231da0`; hash nội dung Sites `sha256:7a2d922058ab35e1e7b2d12375387dcfe43dcd94f632b426a1a02c575c6ee011`. Credential đi qua stdin ẩn và bộ nhớ, không ghi token vào mã nguồn/hồ sơ/argv. Commit hồ sơ sau phát hành không thay ứng dụng đã triển khai.

## Tiến độ và bước tiếp

Đã phát hành U31: 31/69 đợt = 44,9%, giai đoạn 5/10 có 2/7 đợt. Nội dung qua chuỗi rà soát nội bộ 74/196 mục = 37,8%; lớp 6: 31/31, lớp 7: 21/21, lớp 8: 14/14, lớp 9: 8/24 = 33,3%. Đây là số đợt/mã bài duy nhất, không là phần trăm thời gian, khối lượng hoặc nghiệm thu giáo viên/trình duyệt. Tiếp theo U32 Bài 9–12 lớp 9; giữ lịch 69 đợt và các đợt giao diện/animation xen kẽ.
