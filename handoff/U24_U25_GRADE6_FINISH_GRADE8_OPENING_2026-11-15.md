# GEOEASY U24 + U25 — hoàn tất rà soát lớp 6, mở đầu lớp 8

Ngày 15/11/2026, Asia/Bangkok. Theo yêu cầu đã sửa của người dùng: thực hiện U24 và U25, giữ U23 đã phát hành ở Site v32. Nhánh `codex/u24-u25-grade6-finish-grade8-opening`; tiếp nối source `c154011e19424cbd6368599d59483e88c275a07c`, hồ sơ `2de08ae`.

## Phạm vi đã thực hiện

U24: Bài 22,25,27,29 lớp 6 ở Học chi tiết và Ghi nhớ nhanh, mục tiêu/ghi nhớ/vận dụng thống nhất. Giữ ID, tên, nhãn và thứ tự 4/3/3/2 mục chính, không tự thêm nhánh. Phân biệt tầng, thành phần, nhân tố đất; tỉ lệ 45/5/25/25% theo thể tích là minh hoạ, không cố định. Ba nhóm đới có ranh giới chuyển tiếp, không buộc trùng mọi chí tuyến/vòng cực; phân biệt lạnh do độ cao. Dân số/thành phố và bản đồ SGK mang năm 2018, khác hiện tại; mật độ trung bình, cùng năm/phạm vi/đơn vị, khác phân bố từng ô và quy mô. Phát triển bền vững xét kinh tế–xã hội–môi trường và thế hệ sau; tài nguyên tái tạo cần điều kiện, tiết kiệm mỗi luống chưa chắc giảm tổng nước khi mở rộng diện tích. Bốn minh hoạ cũ chỉ làm rõ ngày/nhãn giới hạn/lời giải; dữ kiện, đề, lựa chọn và đáp án giữ nguyên.

U25: Bài 1–4 lớp 8 ở hai chế độ. Giữ các ID/mục chính 3/3/3/2, tên/nhãn/thứ tự và sáu nhánh đã có. Bổ sung đúng SGK bốn nhánh đặc điểm chung và hai nhánh ảnh hưởng địa hình Bài 2; ba nhánh bắc–nam/đông–tây/độ cao Bài 4. Mỗi nhánh có chi tiết, ghi nhớ và nguồn. Vị trí–biển–gió mùa cùng giải thích thiên nhiên, không đồng nhất mọi nơi; bảng 34 tỉnh/thành ghi mốc SGK 2025. Nội thuỷ/lãnh hải có chủ quyền, đặc quyền kinh tế/thềm lục địa có quyền chủ quyền/tài phán theo quy định; địa hình đáy biển không tự xác lập thềm theo pháp lí hoặc đường phân định. Địa hình bậc/hướng/dạng khác nhau, độ cao chưa cho độ dốc hoặc trữ lượng mỏ. Khoáng sản đa dạng chưa có nghĩa vô hạn/nhiều trữ lượng; bản đồ phân bố chưa cho sản lượng, chiến lược 2023 là định hướng. Thu hồi kim loại thành phẩm khác khối lượng quặng; thiếu hàm lượng/hiệu suất chưa quy đổi. Khí hậu có ngoại lệ núi cao; mưa không đều; gió mùa Đông Bắc khác Tín phong cùng hướng; phơn cần hướng sườn, mùa; các mốc đai cao là khái quát, một năm chưa xác định xu thế.

Thêm bốn hoạt động đọc bằng chứng bằng giao diện U12 sẵn có: quan hệ vị trí–thiên nhiên, chênh cao, cân bằng kim loại mới/thu hồi, gió–mùa–hướng sườn. Có bảng, bốn lựa chọn, một đáp án, giải thích và giới hạn mô hình; không thêm loại UI, schema hoặc cơ chế lưu. Giữ Bài 5 làm minh hoạ mặc định lớp 8 như trước.

Rà soát 16 lời giải MCQ (8 mỗi lớp), hai case lớp 8 mid1-1/mid1-2: chỉ lời giải và nguồn, giữ đề/lựa chọn/bảng/nhận định/đáp án/liên kết/phạm vi thi. Case khí hậu vẫn 12 tháng, biên độ 10°C, tổng mưa 1 430 mm, tháng 7 cao nhất 250 mm. Case06/07 lớp 6 đã đọc lại và giữ nguyên, 54 case khác không đổi. Bài 5 lớp 8 dùng chung case nhưng chưa bắt đầu U26, văn bản Bài 5 giữ nguyên.

## Nguồn và kiểm tra

Đã xem 36 ảnh SGK học sinh: lớp 6 tr.168–170,175–176,180–183,187–188; lớp 8 tr.95–119. Bản lớp 6 giữ mã h26 từ hồ sơ trước, không đọc lại trang xuất bản; lớp 8 dùng đúng bản đọc g8-sgk-student, không suy mã xuất bản mới. Thêm hai nguồn FAO Soils Portal và UN 2030 Agenda; đọc phần vị trí/địa hình ổn định của Bộ Ngoại giao, khái niệm Luật Biển 2012, mục khoáng sản về Quyết định 334/2023 của Báo Chính phủ. Không dùng các số cực điểm/hành chính cũ của trang MFA; không dùng cách diễn đạt mưa đều từ bài phổ biến khí hậu đã mở. Nguồn climate-method tái sử dụng, không tuyên bố đọc lại. 76 bản ghi nguồn cũ trong hai bank không đổi, thêm hai thành 78; URL/phạm vi/hàm băm ảnh trong `evidence/u24-u25/source-review.json`. Không phân phối ảnh sách hoặc sao nguyên đoạn.

Typecheck, 220 kiểm thử (0 lỗi/skip), build đạt. Sáu hồi quy mới bắt lỗi nhánh/anchor, chênh cao khác độ dốc/trữ lượng, cân bằng kim loại thành phẩm khác quặng, phép tính đủ 12 tháng và giới hạn xu thế, ghi nhớ lớp 6, chế độ pháp lí/mốc hành chính. SSR 16 trạng thái LessonEngine thật (8 bài × 2 chế độ) có đoạn/nhánh/tóm tắt/nguồn/giới hạn/câu hỏi, hai mục lục hợp lệ, ID không trùng, nhãn chờ duyệt. 20 thẻ ôn tập thật khi hiện đáp án (16 MCQ + 4 case) có đủ đề/lựa chọn/bảng/lời giải/nguồn, kể cả định dạng số theo tiếng Việt. Bốn tham chiếu entry build có file. So 57 đặc tả xuất thật trước/sau: bốn lớp 6 chỉ ngày/giới hạn/lời giải, 53 khác giống hệt; thêm bốn lớp 8, tổng 61.

Môi trường thiếu công cụ trình duyệt được hỗ trợ; không mở preview/cài browser. SSR không chạy DOM/effect/sự kiện/CSS nên chưa nghiệm thu 375px/máy tính, click/chấm/reset, bàn phím/focus, lưu/khôi phục, tile/3D/animation thực. Cảnh báo chunk lớn/config loader có trong log, không nâng phụ thuộc.

Baseline không đổi: tám phiên bản sửa tự về in_review. Tổng 196 mục/340 MCQ/56 case/61 minh hoạ, 140 provisional/56 in_review. Lớp 6 có 31/31 và lớp 7 có 21/21 mục qua chuỗi rà soát nội bộ; lớp 8 là 4/14. Chưa là giáo viên phê duyệt. Các bài khác, đề/đáp án/dữ kiện/phạm vi, UI U12/G01 U17/U20 animation, routes/storage, assets/dependencies/Earth Viewer giữ nguyên; camera/trục/zoom vẫn cuối lộ trình.

## Phát hành

Đã phát hành chung U24 + U25 thành Site **v33**, nguồn `5212055bd9ce576b2cadde549b63b2d4a973bd85`. Sites trả `succeeded`; deployment `appgdep_6af9d9f830808191a7e3c67124e47b2c`, saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_dbf1bd195aa8819188b62ba47e876f3c`. Đọc lại saved version xác nhận số phiên bản, SHA nguồn, deployment và archive46file. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Quyền riêng cho chủ sở hữu giữ nguyên, đã xác nhận owner/custom trước đợt và dùng thao tác private.

Remote main trước push khớp U23 v32 và là tổ tiên bản mới; sau push xác nhận đúng HEAD. Checkout sạch trước push/đóng gói. Archive nén 23740531 byte,46file, chỉ manifest/dist từ cùng source; raw SHA-256 `0af89c3d53b4e6f41a1a7c447317ec2cf2aed8058ea31acaef709a08294e30b5`, hash nội dung Sites `sha256:5a7561bd6dc3373877273e7603d7c3e221af490efbf69f22600428564ca6f470`. Helper Sites không có; Git dùng credential mới qua stdin ẩn/bộ nhớ, không lưu token vào mã/hồ sơ/argv. Commit hồ sơ sau phát hành chỉ sửa tài liệu, SHA ứng dụng vẫn là bản đã kiểm tra.

## Tiến độ và bước tiếp

Đã phát hành U24 + U25: 25/69 đợt = 36,2%, giai đoạn 4/10 với 5/9 đợt. 56/196 mục = 28,6% qua chuỗi rà soát; lớp 6 là 31/31 = 100%, lớp 7 là 21/21 = 100%, lớp 8 là 4/14 = 28,6%. Đếm số đợt và mã bài duy nhất, không là tỉ lệ thời gian/khối lượng hoặc nghiệm thu giáo viên/trình duyệt. Tiếp theo U26 Bài 5–8 lớp 8; U27 Bài 9–12, U28 hai chủ đề chung, U29 bố cục ôn tập. Giữ lịch 69 đợt.
