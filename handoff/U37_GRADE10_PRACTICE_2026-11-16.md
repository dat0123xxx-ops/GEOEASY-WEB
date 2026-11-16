# GEOEASY U37 — ba bài thực hành lớp 10

Tiếp tục giai đoạn 6 theo lịch 69 đợt: `geo10-b08`, `geo10-b13`, `geo10-b27`. Mốc ứng dụng trước đợt là Site v38, source `3d8eed87a915df6c5b01e268e824b385f9aba722`, có bản sửa thứ tự CSS sau U36. Môi trường mới không còn checkout cũ; đã khôi phục đúng source từ repository của cùng Site và đối chiếu saved version 38. Hồ sơ v38 được cập nhật lại từ phản hồi native trước khi sửa U37. Nhánh `codex/u37-grade10-practice`; không bắt đầu U38.

## Nội dung và bằng chứng

Đã xem sáu ảnh SGK học sinh Kết nối tri thức: tr.3,22,27,44,78,116; đọc hai tư liệu VAST và trang USGS Streamflow. Bằng chứng/URL và giới hạn trong `evidence/u37/source-review.md`. Không đưa ảnh SGK vào source hoặc bản dựng. Giữ 37 nguồn cũ, thêm nguồn SGK đối chiếu U37 và hai tư liệu VAST; không tự gán FAO cho bảng 27. Các trang USGS kiến tạo trả 403 khi đọc lại; dùng kiến thức nền/nguồn đã có, không tính là đọc mới thành công.

Bài 8 có ba yêu cầu trong SGK. Giữ hai topic ổn định cho đọc hình 8 và so hình 6.2; phần vận dụng đáp ứng yêu cầu thứ ba, tìm cả động đất và núi lửa tại Việt Nam. Có ví dụ Kon Plông ngày 28/7/2024, M=5,0 (VAST 2/8/2024), và Hòn Tro năm 1923 ở vùng đảo Phú Quý (tư liệu VAST 25/3/2011). Giữ địa danh theo thời điểm nguồn, tách độ lớn/rung chấn, phân bố/cơ chế/dự báo và sự kiện lịch sử/hoạt động hiện tại. Liên kết mô-đun kiến tạo tại `geo10-b08-sgk-2` giữ nguyên; mô hình không phải bản đồ tâm chấn.

Bài 13 giữ trạm Hà Nội, sông Hồng, m³/s; bảng 13 không ghi năm/kỳ thống kê. Có đủ 12 giá trị, tổng các trị số 39 163, ngưỡng trung bình cộng khoảng 3 263,6 m³/s; mùa lũ 6–10, cạn 11–5 nối qua năm. Phân biệt tổng trị số lưu lượng/thể tích nước, trung bình cộng/ngưỡng cảnh báo và dữ liệu SGK/dự báo hiện tại. Web chọn biểu đồ đường, không gán đó là yêu cầu riêng của SGK.

Bài 27 giữ đủ bốn nhóm cây, năm 2000/2019, triệu tấn; tổng 2 058,7/3 075,9. Cột cơ cấu tính theo tổng từng năm, làm tròn một chữ số. Tổng tăng 1 017,2 triệu tấn (khoảng 49,4%); tỉ số bán kính 1,222333 để diện tích tỉ lệ tổng. Cả bốn nhóm tăng sản lượng; ngô tăng khoảng 8,6 điểm phần trăm, ba nhóm còn lại giảm tỉ trọng. Web chọn hai hình tròn theo diện tích, giữ giới hạn hai mốc và phân biệt tỉ trọng/sản lượng/tăng trưởng. Hai chế độ học có cùng kiến thức.

Giữ ID/tên/thứ tự/số topic 2/2/3; nhãn Bước được ghi rõ là cách biên soạn của web. Đã xác nhận đầy đủ yêu cầu thực hành nên ba bài chuyển `verified_outline`; trạng thái này chỉ xác nhận cấu trúc/yêu cầu nguồn. Baseline không đổi, cả ba phiên bản văn bản tự về `in_review`, chờ giáo viên duyệt. Chỉ mục lớp 10 cập nhật 40 verified/0 partial; giữ các phần khác của chỉ mục.

## Hoạt động và sửa câu hỏi

Thêm ba hoạt động bằng chứng và ba phiếu bốn trường bằng UI U12 hiện có. Bài 8 dùng bảng cơ chế giản lược, nhiệm vụ đối chiếu bản đồ và hai hiện tượng Việt Nam. Bài 13 dùng bảng SGK 12 tháng, yêu cầu tự vẽ vào vở và kiểm tra ngưỡng. Bài 27 có bảng bốn nhóm/tổng, cột cơ cấu do web tính, hướng dẫn bán kính và phiếu sản phẩm. Bảng cuộn ngang, caption/row headers và nhãn/hint/giới hạn textarea tái sử dụng; phiếu chỉ giữ nháp trong lần học. Không thêm thư viện hoặc engine vẽ mới. 93 đặc tả minh hoạ trước đợt giống hệt, tổng mới 96.

Ba MCQ chỉ sửa lời giải/nguồn. Ba case chung chỉ sửa lời giải/nguồn, **ngoại lệ số học có căn cứ**: case `geo10-final1-case1`, nhận định a sửa 86,7 thành 78,3 m³/s vì bảng sông A thực tế cộng được 940, chia 12 được 78,333…; lời giải cũ nhầm tổng 1 040. Giữ toàn bộ dữ kiện, ID, đáp án true, ý định kiểm tra và các nhận định khác; mùa nước cao VI–IX vẫn đúng. Đây là dữ liệu giả định khác sông Hồng. Các đề MCQ, phương án, đáp án, liên kết, phạm vi đề và toàn bộ bảng dữ liệu/đáp án case giữ nguyên. Có audit ngoại lệ riêng, không ghi tất cả nhận định không đổi.

## Kiểm tra và giới hạn

Typecheck, **252 kiểm thử**, build đạt; bốn kiểm thử mới kiểm yêu cầu Việt Nam/ID/trạng thái, lưu lượng thật/giả định và quy mô–cơ cấu/bán kính. Guard build production của v38 vẫn chạy và xác nhận thứ tự CSS. Sáu trạng thái bài (3×2 chế độ) và sáu thẻ câu hỏi thật (3 MCQ/3 case có lời giải) render tĩnh đạt, kiểm đoạn học, ID, nguồn, phiếu và liên kết mô-đun. So giá trị xuất thật: 93 đặc tả cũ không đổi. Tổng 196 mục/340 MCQ/56 case/96 minh hoạ; 103 provisional/93 in_review.

Môi trường thiếu `cua_repl.js` và công cụ browser hỗ trợ; theo Sites không khởi động preview hoặc cài browser thay thế. SSR bỏ CSS, không chạy DOM/effect/sự kiện; chưa nghiệm thu 375px/máy tính, computed layout, click/keyboard/focus, giữ phiếu, WebGL/tile hoặc animation. Đối chiếu SGK và kiểm tra tự động không thay giáo viên/trình duyệt nghiệm thu. Giữ CSS bootstrap v38, U12/U17/U20/U29/U36, routes/storage/baseline/assets/dependencies và engine/camera/trục/zoom; Earth Viewer vẫn ở đợt cuối.

## Phát hành và tiến độ

Đã phát hành **Site v39**, source `5688ad3fd6eee5d7302aa85fbd22e02334c34611`, deployment `appgdep_6afb284a452c8191b304b88a1dfc3e29`. Sites trả succeeded; đọc lại saved version xác nhận số39/source/deployment và archive45file. [Mở GEOEASY](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site). Quyền riêng cho chủ sở hữu giữ nguyên. Archive gzip 23830366 byte, SHA-256 `ef291edf230af95e35ecb6e4d81aeb2194909243a83ca679a23795e6a375ed95`; hash nội dung canonical Sites `sha256:2e5882cd5307d3ddff7918135281a5acdb42e9fbaa4e3ccc059ef5cde0f5afc4`. Source push fast-forward từ v38, checkout sạch khi đồng bộ/đóng gói; archive chỉ manifest/dist cùng nguồn. Credential qua stdin ẩn, không lưu vào mã/tài liệu. Commit sau phát hành chỉ cập nhật hồ sơ.

Đã phát hành U37: 37/69 đợt = 53,6%, giai đoạn 6/10 có 1/10 đợt; 93/196 mục = 47,4% qua chuỗi rà soát nội bộ, lớp 10 có 3/40 = 7,5%. Tỉ lệ đếm đợt/mã bài, không đo thời gian/khối lượng hoặc nghiệm thu. Tiếp theo U38: lớp 10 Bài 1–4; giữ lịch và tinh chỉnh Earth Viewer cuối lộ trình.
