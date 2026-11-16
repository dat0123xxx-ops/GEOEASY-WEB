# GEOEASY U35 + U36 — chủ đề cuối lớp 9 và thư viện 3D

Ngày 16/11/2026, Asia/Bangkok. Người dùng yêu cầu tiếp tục U35, U36. Hai đơn vị kế hoạch được thực hiện chung; số đợt U khác số phiên bản Sites. Nhánh `codex/u35-u36-common-topics-3d-library`, mốc hồ sơ `ef8b9a8`; ứng dụng trước đợt là Site v36, nguồn `8ceb39a244d8c02812ca103eb95e59fe3496e96a`. Không bắt đầu U37 trong đợt này.

## U35 — ba mục cuối lớp 9

Hoàn thiện `geo9-chude-do-thi`, `geo9-chude-87`, `geo9-chude-88` ở Học chi tiết và Ghi nhớ nhanh, cùng mục tiêu, ghi nhớ, vận dụng. Giữ ID/thứ tự/số mục chính 3/2/3 và số nhánh 2/5/0. Hoàn chỉnh tám nhãn theo ảnh SGK: ba ở chủ đề đô thị và năm ở châu thổ. Chủ đề 88 giữ `supplement` cùng nguồn đề cương hiện có, không chuyển thành Chủ đề chung 3 của SGK hoặc giáo viên đã duyệt.

Chủ đề đô thị có trung tâm quyền lực, kinh tế, đổi mới và liên kết; đủ lịch sử công nghiệp từ nửa cuối XVIII, điện khí hoá cuối XIX, hậu công nghiệp cuối XX theo cách phân kì SGK. Trình bày vùng đô thị/dải siêu đô thị, số dân và tỉ lệ, tác động Việt Nam cùng quy hoạch/dịch vụ và lợi ích các nhóm cư dân. Hậu công nghiệp không có nghĩa mọi nhà máy biến mất; tỉ lệ thành thị cao hơn chưa chắc số người lớn hơn.

Chủ đề châu thổ có lịch sử cư trú, giao lưu, chủ thể cộng đồng, di sản vật thể/phi vật thể và sinh kế. Không giải thích văn hoá chỉ bằng môi trường tự nhiên hoặc một bức ảnh. Khí hậu dùng đúng hai trung bình thập kỉ ở hai trạm, không đại diện mọi nơi/từng ngày hoặc dự báo. Tách biểu hiện, tác động, giảm nhẹ/thích ứng và các yếu tố thượng lưu, sụt lún, công trình. Đọc tiếp trang 229 để đủ thích ứng sông Cửu Long, du lịch, nước sạch và cộng đồng; không dừng ở đoạn sông Hồng cuối 228.

Học liệu bổ trợ 88 phân biệt đường cơ sở/đường bờ, các vùng biển và chế độ tương ứng, chủ quyền/quyền chủ quyền/quyền tài phán và hàng hải hợp pháp. Mặt cắt/vòng tròn không tự giải quyết phân định, không dùng sơ đồ giản lược làm hải đồ. Hướng dẫn kiểm nguồn, chú giải, thời điểm, chia sẻ có trách nhiệm và bảo vệ môi trường phù hợp học sinh.

Ba MCQ036–038 chỉ sửa giải thích/sourceIds; giữ mọi đề, phương án, đáp án, liên kết và phạm vi. Toàn bộ 56 case giữ nguyên, gồm hai case final2-1/final2-2 vừa được rà U34. Thêm ba hoạt động: số người/tỉ lệ thành thị giả định; hai trung bình nhiệt độ từ SGK; kiểm điểm bắt đầu mũi tên trên sơ đồ biển giả định. Một phiếu bốn trường ở chủ đề 87. Tổng 93 minh hoạ; 90 đặc tả cũ giống hệt, mặc định lớp 9 vẫn là density B2.

## U36 — bố cục thư viện 3D

Thư viện hiển thị năm mô hình hiện có trong ba nhóm: Cấu tạo & các quyển, Quá trình tự nhiên, Địa cầu & tọa độ; có lựa chọn Tất cả và số lượng theo nhóm. Bộ lọc dùng query `nhom`, đọc được khi mở lại URL; giá trị không hợp lệ về Tất cả, không sửa định dạng lưu. Có năm sơ đồ SVG tự vẽ, câu hỏi quan sát, mô tả và giới hạn; đây là hình trang trí xem trước, không phải ảnh chụp mô hình đã tải hoặc hình đo đạc.

Thẻ dùng article, liên kết mở mô hình riêng, details/summary cho bài liên quan; không lồng các liên kết vào một thẻ-link lớn. 23 bài duy nhất, 27 quan hệ bài–mô hình, giữ đủ các liên kết gốc. Với bốn mô-đun, đường vào bài dùng đúng `mo-hinh` và `#section-earth-model`; địa cầu gắn bài kinh/vĩ tuyến. Giữ các URL mở mô hình, đường quay lại và các preset. Thẻ địa cầu ghi vị trí đang chờ hiệu chuẩn, không tuyên bố hoàn tất hiệu chuẩn.

Có Suspense và error boundary riêng cho ba trang thư viện/mô hình/địa cầu: thông báo mở đúng không gian, nút trở lại chương trình/thư viện; khi lỗi có tải lại trang. Boundary đặt lại lỗi khi đường dẫn/query đổi. Không thay logic tải/lỗi WebGL trong renderer hiện có, không khởi tạo renderer trên thư viện. Các preview và dữ liệu catalog không nhập EarthScene/EarthViewer/Three.js. Nội dung lỗi không đưa stack/framework vào luồng học sinh.

CSS riêng dùng màu và cỡ chung, sáng/tối, hai cột desktop/một cột màn hình hẹp, bộ lọc hai cột ở mobile, nút tối thiểu 44 px, nội dung dài có thể xuống dòng. Giảm chuyển động theo hệ điều hành và `data-ge-motion` đã lưu. Không thêm hoạt ảnh lớn hoặc chuyển động trên hình preview. Đây là thay đổi bố cục thư viện; engine, camera, trục, zoom, GLB, cấu hình hiệu chuẩn và dữ liệu phiên 3D giữ nguyên. Camera/trục/zoom vẫn thuộc đợt cuối.

## Nguồn và xác minh

Đã xem chín ảnh SGK 221–229. Nghiên cứu chia phạm vi theo Sites; người tích hợp đọc bản thảo, xem thêm 221/223/227/229 và sửa câu phân biệt quy mô/tỉ lệ. Bảng khí hậu là trung bình năm theo thập kỉ: Thái Bình 23,2→24,0°C và Cần Thơ 26,5→27,6°C, so 1961–1970 với 2011–2020. Trạm không tự là toàn châu thổ; tên trạm giữ theo sách. Không suy phiên bản in từ ngày tải hoặc coi số SGK lịch sử là số cập nhật hiện tại.

Đọc lại Luật Biển trên Cổng Chính phủ, nhất là Điều 8–21 và đoạn thân văn bản 79–104; nguồn sea-law dùng cho lời văn và MCQ038. Nguồn đề cương bổ trợ 88 được giữ, không vì có URL UNCLOS trong metadata mà coi đã đọc lại. 30 bản ghi nguồn cũ giống hệt, không thêm nguồn. Không phân phối ảnh SGK; các sơ đồ thư viện là SVG tự viết trong mã, không lấy ảnh hoặc tài nguyên bên ngoài.

Typecheck, **247 kiểm thử** (0 lỗi/skip), build đạt. Bốn hồi quy mới kiểm tra tỉ lệ/quy mô thành thị, chênh trung bình nhiệt độ và giới hạn trạm, nhóm thư viện/fallback và bảo toàn các liên kết mô-đun trong bài. Global test vẫn yêu cầu verified_outline cho các minh hoạ SGK; chỉ đúng mã 88 được kiểm là supplement. Baseline không đổi; ba phiên bản sửa tự về in_review.

SSR với LessonEngine/InteractionFeedback thật: sáu trạng thái bài (3×2), ba MCQ thật khi hiện giải thích, đủ đoạn/nhánh, nguồn, câu hỏi/lựa chọn, giới hạn, bảng, nhãn phiếu, ID/mục lục. Chủ đề 88 được kiểm nguồn pháp lí thay cho yêu cầu nguồn SGK. Toàn bộ 56 case, 90 visual, 30 nguồn và các bài khác giữ nguyên.

U36 có 14 trạng thái HTML tĩnh: năm query catalog (Tất cả/ba nhóm/không hợp lệ), sáu view tải/lỗi với props rõ ràng, ba fixture child của boundary. Kiểm số thẻ, 23 bài/27 liên kết, href/query/hash, h3/ID, SVG trang trí, details/summary, thông báo/ARIA và đường về/tải lại; CSS mới có trong build. Các view được đưa trạng thái đầu vào, không giả là đã gây lỗi import/WebGL hoặc click thật. Mọi tham chiếu entry build có file.

Môi trường thiếu cua_repl.js và công cụ browser được hỗ trợ; theo Sites không mở preview hoặc cài browser thay thế. Chưa nghiệm thu 375 px/máy tính, CSS thực, click bộ lọc/details, focus, tải lại, lỗi import/khôi phục boundary, lưu/khôi phục thật, WebGL/tile/animation. SSR không chạy DOM/effect/sự kiện hoặc layout. Nội dung và hoạt động chờ giáo viên duyệt; đối chiếu đề mục không thay nghiệm thu. Tổng 196 mục/340 MCQ/56 case/93 minh hoạ, 106 provisional/90 in_review. U12/G01 U17/U20/U29, routes, storage, assets, phụ thuộc và engine 3D giữ nguyên; chỉ ba trang 3D thêm wrapper.

## Phát hành

Đã phát hành chung **U35 + U36 — Site v37**,source `5e2b4ae775fd32767038b540604aacbb52b935cb`. Sites trả `succeeded`;deployment `appgdep_6afb1ffc79c481919200bf1d34b077ac`,saved version `appgprj_6aeec6a1ed588191b4da481f7385b56e~appgver_d0e30d6d36808191b233c5a1d256b0fb`. Đọc lại saved version xác nhận số phiên bản,sourceSHA,deployment và archive 45file. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site) · [Thư viện3D](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/thu-vien-3d). Quyền riêng cho chủ sở hữu giữ nguyên.

Remote main trước push khớp sourcev36 và là tổ tiên bản mới;push xong xác nhận HEAD. Checkout sạch khi push/đóng gói. Archive chỉ manifest/dist từ cùng source,23822343byte,SHA-256 `7399e0974ae2b7534d20e9144c52de72ba4ad52ba9c778cf28d74a2611ee46dd`;hash nội dung Sites `sha256:d934514313c0afd03e6c14bc88b45a578c7843e0178bcfc5f14cab30efcda00c`. Credential qua stdin ẩn/bộ nhớ,không lưu token vào mã/hồ sơ/argv. Commit hồ sơ sau phát hành không thay ứng dụng đã triển khai.

## Tiến độ và bước tiếp

Đã phát hành U35/U36: 36/69 đợt = 52,2%; giai đoạn 5/10 hoàn tất 7/7, tiếp theo U37 ở giai đoạn 6. Tổng 90/196 mục = 45,9% qua chuỗi rà soát nội bộ; lớp 6:31/31, lớp 7:21/21, lớp 8:14/14, lớp 9:24/24. Lớp 9 có học liệu bổ trợ 88, không gọi 24 mục là 24 bài SGK đã được duyệt. Tỉ lệ đếm đợt/mã bài, không là phần trăm thời gian, khối lượng hoặc giáo viên/trình duyệt nghiệm thu. U37 ưu tiên ba bài thực hành lớp 10: Bài 8/13/27 đang partial_outline, cần đối chiếu trước biên soạn.
