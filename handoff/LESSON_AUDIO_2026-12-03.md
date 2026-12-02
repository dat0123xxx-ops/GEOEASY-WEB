# Đọc bài bằng giọng nói — 03/12/2026

## Phạm vi đã thực hiện

Tích hợp một bộ điều khiển đọc bài trong LessonEngine dùng chung cho 196 bài lớp 6–12. Icon loa có nhãn Nghe bài/Tắt giọng đọc, trạng thái bật/tắt truy cập được, nút Tạm dừng/Tiếp tục đọc và ba tốc độ 0,8×/1×/1,2×. Không tự phát hoặc tự bật lại; không lưu lựa chọn hay dùng microphone.

Đọc mục tiêu, đề mục/nhánh, kiến thức và ví dụ đúng chế độ Học chi tiết hoặc Ghi nhớ nhanh. Chỉ sau khi mọi đề mục chính được mở mới đọc vận dụng, trọng tâm và câu hỏi ôn tập. Đề mục đang khóa chỉ đọc thông tin nền, câu hỏi và các lựa chọn; không đọc kiến thức khóa, đáp án, gợi ý ẩn hoặc lời giải. Trình đọc không đánh dấu hoàn thành hoặc trả lời thay học sinh.

Tạm dừng lưu vị trí đoạn ngắn; đọc tiếp bắt đầu lại ý đang nghe để tương thích các engine di động không hỗ trợ pause/resume ổn định. Đổi chế độ, mở khóa đề mục, chuyển bài hoặc rời trang hủy chuỗi cũ; ẩn tab tạm dừng và cần bấm để tiếp tục. Có generation/utterance guard cho callback trễ, cleanup listener/timer, giữ reference utterance và timeout khởi động 10 giây.

## Công nghệ và giới hạn

Dùng Web Speech API của trình duyệt, ưu tiên giọng tiếng Việt cục bộ khi thiết bị liệt kê. Khi chưa có danh sách giọng vẫn thử ngôn ngữ vi-VN; không gán giọng tiếng Anh thay thế. Có hướng dẫn khi chưa có tiếng Việt, API không hỗ trợ, thiếu quyền phát, lỗi mạng hoặc engine không khởi động. Chất lượng giọng/khả năng dùng ngoại tuyến phụ thuộc thiết bị và nhà cung cấp giọng của trình duyệt; không tuyên bố đọc giống nhau trên mọi máy.

Không thêm dependency, backend, API trả phí hoặc khóa API. Kiến thức, cấu trúc, revision 196 bài, ngân hàng câu hỏi, dữ liệu tiến độ học/thi, mô hình 3D, mèo và quyền truy cập hiện hành giữ nguyên. Dùng Mono/token/layer CSS và Lucide có sẵn. Đối chiếu UI UX Pro Max về nhãn icon; Sites dùng cho bản web cùng project ID, không đổi audience. Nguồn GitHub duy nhất vẫn GEOEASY-WEB/main.

## Kiểm chứng trước phát hành

- **504/504 kiểm thử đạt**, gồm 12 kiểm thử mới: toàn bộ 196 bài ở hai chế độ, khóa/mở từng phần, không đọc lời giải, chuỗi utterance, giọng Việt, lỗi/timeout, callback trễ và các tương tác React/vòng đời.
- TypeScript, Vite build và git diff --check đạt. Không đổi dependency/lockfile/cấu hình Cloudflare.
- Ba ngân sách mã JS gzip9 gồm module mèo đều đạt: lớp6 133466/135000; Atlat 179651/200000; địa cầu 305651/325000 byte. Đây là tổng mã trong graph tĩnh, không phải đo tốc độ hoặc FPS trên trình duyệt.
- Môi trường không có công cụ trình duyệt/âm thanh phù hợp; chưa kiểm giọng thật, native speech gesture, VoiceOver/TalkBack, bố cục 375px hoặc thiết bị thật. Không tăng nghiệm thu U109/U110, V1, 22/24, 196 in_review hay calibration unverified.

## Kiểm tra thực tế cần tiếp nối

1. Trên Chrome máy tính và Android/Safari iPhone, mở bài bất kỳ rồi bấm Nghe bài; xác nhận tiếng Việt, tạm dừng/tiếp tục và ba tốc độ.
2. Kiểm bài đang khóa: chỉ nghe câu dẫn dắt, không nghe đáp án/kiến thức bị khóa. Mở đúng một đề mục, nghe lại và đối chiếu hai chế độ.
3. Đang đọc thì chuyển bài, chuyển chế độ, ẩn tab, quay lại hoặc rời website: không có âm thanh cũ tự phát lại.
4. Kiểm máy chưa cài giọng Việt hoặc không hỗ trợ API: thông báo dễ hiểu, vẫn học/ôn tập được.

## Phát hành

Đã phát hành **v86**, source `cd80cf9b367f1b2f926c1f683334a03606396461`, tại https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site với cùng quyền riêng cho chủ sở hữu. Biên nhận `pending` / `publishing`; không thăm dò trạng thái triển khai sau xuất bản. Source được xác nhận đồng nhất với GitHub main và nhánh nguồn Sites lúc lưu; archive103file đối chiếu đủ hash. Công cụ helper của Sites không có trên filesystem phiên này, nên đã push bằng credential tạm qua stdin/biến môi trường tiến trình và đóng gói dist + manifest, kiểm nguồn/hash thủ công; không lưu credential. Cloudflare Git connection còn chưa xác nhận, không suy việc đẩy GitHub hay bản Sites là Cloudflare đã live.
