# Cập nhật nội dung Địa lí 6 — 19/12/2026

Người dùng yêu cầu cập nhật kiến thức từ [danh mục VietJack](https://vietjack.com/dia-li-6-ket-noi/ly-thuyet-dia-li-lop-6.jsp), ưu tiên cấu trúc bài, giữ kiến thức trọng tâm và viết cho học sinh. Bản cập nhật tiếp nối nguồn riêng Sites ở commit `2f28c35b99bbb1957611c5c955fe19e3aeb91d29`.

## Nội dung

- Đã đọc Bài mở đầu và Bài 1–30, biên soạn lại phần giới thiệu và 128 nút kiến thức: 75 đề mục chính, 53 nhánh. Giữ nguyên tên, thứ tự, ID, số mục và liên kết dàn ý SGK đang được đối chiếu trong dự án.
- Phần thân bài giảm từ 11.011 xuống 9.899 từ tách theo khoảng trắng, khoảng 10,1%. Có 386 đoạn, mỗi đoạn tối đa 45 từ. Dùng câu hoàn chỉnh, định nghĩa, cách tính, nguyên nhân–kết quả và ví dụ có nhãn giả định; không chuyển thành kịch bản dành cho giáo viên.
- Thân bài, summary và các ý hiện sau mở khóa được đồng bộ. Những nhóm đọc cũ không còn khớp lời biên soạn được bỏ; không khôi phục công tắc chế độ đọc đã gỡ.
- Mỗi bài có đúng một nguồn VietJack tương ứng, tổng cộng 31 URL mới. Phân loại `learning_reference` để phân biệt nguồn tóm tắt học tập với SGK và nguồn chuyên môn. Các nguồn cũ được giữ nguyên.
- Giữ các kiến thức cần thiết cho luyện tập: đổi cm/km, góc nghiêng có mốc tham chiếu, ngày khi tính giờ, điều kiện ứng phó động đất trong lớp, độ ẩm, số liệu thiếu, mẫu số tỉ lệ nước ngọt, mùa lũ theo nguồn nước, giới hạn của số trung bình và tiết kiệm tài nguyên.

## Các điểm xử lí trong nguồn

Không sao chép mâu thuẫn: bình lưu giữ đỉnh khoảng 50 km theo NOAA; thành phần 78/21/1 chỉ không khí khô; không đưa giá trị trung bình năm Tích-xi 12,8°C mâu thuẫn với dãy nhiệt độ tháng. Không gán con số mất rừng thiếu thời kì thành số liệu hiện hành. Các số dân và thành phố trong SGK được ghi rõ năm 2018; rừng ôn hoà không bị giản lược thành chỉ rừng lá kim. Chi tiết và giới hạn đối chiếu nằm trong `evidence/grade6-reference-2026-12-19/source-audit.md`.

## Phạm vi giữ nguyên

Các câu dẫn dắt, đáp án, gợi ý, giải thích, ví dụ mở khóa, mục tiêu, ghi nhớ, vận dụng, studyGuide, câu tự luyện, trắc nghiệm và dữ kiện đúng–sai cùng phạm vi thi được giữ nguyên. Không đổi các khóa localStorage. Nội dung thay đổi được nhận phiên bản inquiry mới theo cơ chế hiện có; câu trả lời mở khóa của phiên bản cũ không tự áp dụng cho lời học đã sửa.

301 tệp ngoài phạm vi được đối chiếu SHA-256 và giữ nguyên, gồm khối 7–12, danh mục, dàn ý SGK, baseline phê duyệt, ảnh/video, các mô hình, Atlat, mèo, ôn tập, tiến độ, package và lockfile. Tính năng giọng nói tiếp tục được gỡ. Giữ `in_review`; đủ đề mục không đồng nghĩa đã được giáo viên nghiệm thu toàn bộ kiến thức hoặc mọi yêu cầu cần đạt GDPT 2018.

## Kiểm chứng

- TypeScript và 607 kiểm thử đạt, không bỏ qua. Bốn kiểm thử mới bảo vệ cấu trúc, câu hỏi/đáp án, nguồn từng bài, các điều kiện khoa học và lời học sau mở khóa.
- Dùng fixture mới lưu thay đổi chính xác, có thể đảo về nguồn cũ trước khi chạy các kiểm tra lịch sử; không sửa fixture gốc để che thay đổi. Ba điều kiện văn bản cũ chỉ được nới về viết hoa hoặc khoảng trắng, không bỏ điều kiện kiến thức.
- Render component thực của đủ 31 bài: 75 phần, 128 nút, 386 đoạn hiện đủ khi mở khóa; không lộ thân bài lúc khóa; đủ 31 liên kết nguồn mới; không có điều khiển giọng đọc.
- Chrome trên preview: Bài 15 thử sai rồi đúng, mở đủ 5 phần, đọc đúng tỉ lệ khí khô/50 km/1.013 mb, mở nguồn VietJack và làm đúng một câu tự kiểm tra với phản hồi “Chính xác”. Bài 18 mở đủ 2 phần, công thức với số âm và cách xử lí tháng thiếu hiện đúng. Bài 27 mở đủ 3 phần, số dân/thành phố giữ năm 2018. Danh mục lớp 6 hiện đủ 31 bài.
- Kiểm trình duyệt chỉ áp dụng phạm vi desktop nêu trên; không suy thành kiểm toàn bộ thiết bị hoặc nghiệm thu học thuật. Kết quả render và hash được lưu trong thư mục evidence.

## Xuất bản và nguồn

Cập nhật website Sites hiện có, giữ quyền riêng chỉ chủ sở hữu. Kết quả phiên bản, commit và triển khai được ghi vào biên nhận sau khi xuất bản thành công. Không tạo ZIP trong đợt này.

GitHub công khai `dat0123xxx-ops/GEOEASY-WEB` chưa được đồng bộ. Lần gửi nguồn ở đợt gỡ giọng nói đã bị automatic approval review từ chối vì thiếu xác nhận rõ gửi mã vào kho công khai. Không thử lại hoặc chuyển sang đường khác để vượt từ chối; tiếp tục dùng nguồn riêng Sites. Khi người dùng xác nhận đích công khai, đối chiếu main mới nhất trước khi đồng bộ.

## Biên nhận xuất bản

Đã phát hành Sites v102, source `9013692ce4e4c49fa899fc747e0b33f194fa9939`, deployment `appgdep_6b2675fc41b08191b8c69c8baa5e10f6`, trạng thái native `succeeded`. Build sạch và releasecheck 206 tệp đạt; 208 tệp trong gói được kiểm hash, bao gồm manifest tĩnh do helper thêm từ manifest gốc. Hash byte của gói local và hash lưu trữ native được ghi riêng. Giữ quyền riêng chỉ chủ sở hữu. Kết quả nằm trong `evidence/grade6-reference-2026-12-19/verification.json` và `deployment.json`.
