# C3.1 — Mạch đọc và phân cấp lý thuyết, 05/12/2026

Đợt này thực hiện yêu cầu tinh chỉnh toàn bộ lý thuyết theo cách tổ chức bài giảng của một giáo viên Địa lí giàu kinh nghiệm: rõ cấp nội dung, có giải thích và lời văn phù hợp học sinh tự học. Đây là công việc biên tập dựa trên nguồn đã có; không phải xác nhận người biên tập có 25 năm kinh nghiệm hoặc nghiệm thu học thuật.

## Nội dung đã hoàn thành

Đã rà **196 bài, 543 đề mục và 645 nhánh**. Trong 1.188 phần, **903 phần được viết lại câu chữ**. Các câu vốn rõ được giữ. Chuỗi từ khóa, mũi tên và nhãn rời được chuyển thành câu có chủ thể; khái niệm được giải thích trước khi kết nối với đặc điểm, nguyên nhân, hệ quả và điều kiện áp dụng.

Thêm **995 nhóm ý tại 471 phần** đủ dày. Tên nhóm bám nội dung thực sự, chẳng hạn “Vị trí và tiếp giáp”, “Ý nghĩa của vị trí”, “Hệ thống định vị GPS”, “Cách hiểu chỉ số HDI”. Phần ngắn được trình bày trực tiếp. Các nhóm ý không phải đề mục SGK mới.

| Lớp | Bài đã rà | Phần chỉnh / tổng | Nhóm ý |
| --- | --- | --- | --- |
| 6 | 31 | 128/128 | 116 |
| 7 | 21 | 102/119 | 171 |
| 8 | 14 | 60/77 | 66 |
| 9 | 24 | 185/190 | 227 |
| 10 | 40 | 191/216 | 109 |
| 11 | 31 | 124/220 | 159 |
| 12 | 35 | 113/238 | 147 |

Có **4.273 ý lý thuyết**, dài nhất **40 từ** theo cách đếm khoảng trắng. Giới hạn kiểm tra là 45 từ để giữ trọn lập luận; không cắt câu ở mốc 35 từ. Thân bài tăng từ 80.747 lên 93.940 từ do bổ sung chủ thể, giải thích thuật ngữ và mối liên hệ giữa các ý.

Viết lại 196 lời dẫn, mỗi lời 1–2 câu, 30–43 từ. Chỉ 10 lời mở bằng câu hỏi cụ thể; phần lớn định hướng việc đọc bằng câu hoàn chỉnh. Đã chuyển một ý về tỉ lệ và số dân đô thị từ Bài 13 lớp 7 sang đúng nhánh đô thị hoá Bài 15, kèm kiểm thử chống tái xuất hiện lỗi vị trí.

Xem `content-audit.json`, `before-after.json` và các báo cáo trong thư mục evidence để kiểm tra số liệu, mẫu văn bản và phạm vi rà soát.

## Trình bày và giọng đọc

`readingGroups` ở topic hoặc subtopic chứa tên nhóm và các ý. Ghép các ý phải đúng nguyên văn, đúng thứ tự `body`; phần chính tiếp tục đồng nhất với `keyIdeas`. Builder đưa cùng dữ liệu sang giao diện và giọng đọc.

Đề mục SGK giữ h2, nhánh giữ h3. Nhóm trực tiếp trong đề mục dùng h3; nhóm trong nhánh dùng h4. Không đưa lại chế độ học nhanh. Từng ý do người biên soạn xác định được giữ nguyên, kể cả quan hệ nối bằng dấu chấm phẩy. Mục tiêu, trọng tâm, khái niệm và ví dụ cũng giữ ý trọn vẹn. Các bước vận dụng vẫn được chia để thuận tiện thao tác.

Giọng Việt đọc cùng thứ tự nhóm. Phần đang khóa không đọc nhãn nhóm, lý thuyết hoặc đáp án. Nếu nhóm cũ không khớp văn bản hiện tại, giao diện và âm thanh dùng văn bản hiện tại để tránh mất kiến thức; kiểm thử nguồn vẫn báo lỗi để người sửa đồng bộ lại dữ liệu.

## Những phần được bảo toàn

Giữ URL, ID, tên và thứ tự đề mục SGK, nguồn, 543 câu gợi mở, 757 câu ôn, các phương án/đáp án/lời giải ôn tập và ngân hàng thi. Bản đối chiếu được tạo từ snapshot trước biên tập v89/c740499, không tạo từ dữ liệu đã sửa. Chỉ nội dung được giao và ngày cập nhật được loại khỏi phép so sánh. Giữ fixture lịch sử, thêm fingerprint mới cho bản C3.1.

Giữ định dạng lưu và lịch sử hoàn thành/điểm; đáp án mở khóa gắn với revision nội dung mới. Atlat, 3D, mèo, logo, Mono, dependencies và baseline duyệt không thay đổi.

## Kiểm tra và giới hạn

**523/523 kiểm thử, TypeScript và build đạt.** Có SSR đủ 196 bài/543 mục/645 nhánh, kiểm tra h3/h4, ID, thứ tự nhóm, ý nguyên vẹn, mở khóa, Storage và giọng đọc. Các kiểm định khoa học được chuyển sang cách diễn đạt mới nhưng giữ điều kiện và số liệu; bộ QA lớp 10–12 thử 21 biến thể sai đều bị loại. Kiểm toán ngân hàng thi ghi 0 lỗi và 197 cảnh báo trong báo cáo riêng.

Bản build sạch xác minh 116 file; gói phát hành có 118 file, 31.974.089 byte, đã đối chiếu hash từng file. Ba ngân sách mã JavaScript đạt; đây là phép đo dung lượng tĩnh, không phải đo tốc độ trên thiết bị.

Chưa có nghiệm thu giáo viên, thử đọc hiểu với học sinh hoặc kiểm browser/thiết bị/âm thanh thật trong đợt này. Không suy kiểm CPU/SSR thành các bằng chứng đó, không tuyên bố vừa đối chiếu lại toàn bộ SGK. Giữ 196 bài `in_review`, calibration `unverified`, các mốc V1 và 22/24 trước đây. `teacher-review.csv` là phiếu mới có 196 dòng chờ duyệt; không ghi đè phiếu cũ.

## Phát hành đã xác minh

**Sites v90 đã xuất bản thành công** tại https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site, giữ định danh và quyền truy cập. Nguồn phát hành: `1c92d0c4f90615312b61e742a1fd52b2813ebd98`. Native Sites xác nhận đúng SHA và archive; biên nhận `succeeded`, không thăm dò lại trạng thái đã hoàn tất.

GitHub CI thật đạt [run 47495339644](https://github.com/dat0123xxx-ops/GEOEASY-WEB/actions/runs/47495339644), gồm frozen install, typecheck, test, build, release check và kiểm bộ giọng Việt/WASM. Mã được đồng bộ duy nhất vào `GEOEASY-WEB/main`. Bản Sites không tự là bằng chứng đã chuyển Git connection hoặc xác nhận live của Worker Cloudflare riêng.
