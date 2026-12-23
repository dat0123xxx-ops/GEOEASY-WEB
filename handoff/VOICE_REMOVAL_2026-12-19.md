# Gỡ tính năng giọng nói GEOEASY

Yêu cầu ngày 19/12/2026: “loại bỏ tính năng giọng nói”. Nguồn phát triển là `dat0123xxx-ops/GEOEASY-WEB/main`, commit nền `0affa5f6630e487ef9264d4320cdfbd9d206b0d8`. Commit này có phần tinh chỉnh kiến thức sau Site v100; bản gỡ giọng nói tiếp nối nguyên trạng phần đã có.

## Phạm vi

- Gỡ `LessonAudioReader` khỏi Lesson Engine dùng chung cho 196 bài, cùng bảng Nghe bài, bật/tắt, tạm dừng/tiếp tục, tốc độ và CSS dành riêng.
- Gỡ bộ dựng lời đọc, Web Speech/TTS tiếng Việt, Worker, WASM, model, fixture và kiểm thử riêng của tính năng. Gỡ 14 tài nguyên ở `public/assets/geoeasy/voice/vi-v1` và nguồn sanoTTS tương ứng trong `third_party`.
- Bỏ bước CI sinh thử giọng và yêu cầu sáu tài nguyên giọng trong kiểm tra triển khai. Giữ xác minh nguồn sạch, manifest, hash tài nguyên đầu trang và năm đường dẫn SPA.
- Các kiểm thử cấu trúc, fallback, hình/video sau mở khóa tiếp tục kiểm giao diện thật. Bỏ những khẳng định chỉ dành cho narration đã gỡ. Fixture media gốc được giữ; ngoại lệ xóa14file ghi hash cũ cụ thể trong `voiceRemoval20261219.json`.

Nội dung bảy bank, danh mục, ngân hàng ôn, đáp án, gate, tiến độ, học liệu hình/video, Atlat, mô hình 3D, mèo và dependency/lockfile nằm ngoài thay đổi này. Nhãn trợ năng và trình đọc màn hình vẫn theo các component hiện có.

## Kiểm tra

TypeScript đạt và 603 kiểm thử còn áp dụng đều đạt, không bỏ qua. Các kiểm thử riêng của tính năng đã gỡ cũng được gỡ. Đối chiếu 262 file thuộc nội dung, hình/video, mèo, 3D và ôn tập với commit nền cho kết quả giữ nguyên; package, lockfile và các hàm lưu tiến độ cũng giữ nguyên.

Trình duyệt Chrome Cloud đã mở Bài2 lớp6, xác nhận không có điều khiển giọng nói ở trạng thái khóa và sau khi mở cả3đề mục. Chọn đúng ba câu mở khóa, mở phần tự kiểm tra và chọn D ở câu1 cho kết quả Chính xác cùng lời giải. Trang `/on-tap` tải được đầy đủ thiết lập. Đây là kiểm tra phạm vi trên bản preview, chưa phải kiểm toàn bộ thiết bị hoặc mọi bài.

Đã gỡ 10.049.867 byte tài nguyên giọng khỏi thư mục public. Bản dựng sạch, commit phát hành và kết quả triển khai được ghi trong biên nhận phát hành sau bước build. Không suy từ kiểm phần mềm thành nghiệm thu học thuật hoặc thiết bị.

## Đồng bộ nguồn

GitHub `GEOEASY-WEB/main` vẫn ở commit nền. Bước tạo cây mã thay đổi trên GitHub bị bộ xét duyệt tự động chặn vì cần xác nhận rõ việc gửi nội dung mã nguồn tới kho công khai này. Chưa đưa thay đổi lên main. Nhánh `fix/remove-lesson-voice-20261219` mới tạo vẫn trỏ tới commit nền, chưa có mã thay đổi.

Bản web Sites riêng được cập nhật theo yêu cầu chỉnh sửa website, giữ quyền chỉ chủ sở hữu. Khi người dùng xác nhận đồng bộ GitHub, tiếp tục từ bản mã đã kiểm tra và đối chiếu main mới nhất trước khi tích hợp; chỉ dùng kho `GEOEASY-WEB` đã chốt.

## Bản phát hành

Đã phát hành Sites v101, source `39beea28adb8351fc301c2a7b7c1884d60e8ed1c`, trạng thái native `succeeded`. TypeScript,603kiểm thử, build sạch và releasecheck206file đạt. Bản dựng không có tài nguyên giọng hoặc mã Speech/TTS. Biên nhận đầy đủ ở `evidence/voice-removal-2026-12-19/verification.json`.

Website riêng vẫn yêu cầu đăng nhập ChatGPT; kiểm tương tác được thực hiện trên preview. GitHub main chưa được đồng bộ, cần xác nhận rõ của người dùng cho kho công khai.
