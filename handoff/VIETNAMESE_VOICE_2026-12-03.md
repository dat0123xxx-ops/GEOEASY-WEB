# Sửa giọng tiếng Anh bằng bộ giọng tiếng Việt tích hợp — 03/12/2026

## Nguyên nhân và thay đổi

Người dùng nghe tiếng Anh ở bản v86. Khi getVoices() trống hoặc chỉ có tiếng Anh, code cũ vẫn speak utterance chỉ đặt lang=vi-VN mà không có giọng Việt cụ thể. Trình duyệt được quyền dùng giọng mặc định, nên lang không bảo đảm âm thanh tiếng Việt. Đây là lỗi dự phòng, không phải lỗi nội dung bài.

Đã thay đường phát mặc định bằng **sanoTTS Vietnamese / VAIS1000** tự lưu trên website. Khóa cả mô hình Vietnamese và bộ chuyển chữ thành âm tiếng Việt (`vi`, bảng âm slot3); tổng hợp PCM22.050Hz trong Worker riêng, phát bằng Web Audio. Không gọi speechSynthesis của hệ điều hành, không yêu cầu học sinh cài giọng Việt hoặc khóa API; văn bản bài không gửi tới dịch vụ đọc bên ngoài. Core speech player cũng chặn trường hợp không có giọng Việt, không còn cho rơi về giọng Anh mặc định.

Giữ icon bật/tắt, tạm dừng/đọc tiếp theo ý ngắn, ba tốc độ0,8/1/1,2, hai chế độ đọc và ranh giới khóa. Bộ giọng chỉ tải khi học sinh bấm nghe, không tự tải ở trang chủ/danh mục/Atlat/3D. Có trạng thái đang chuẩn bị, timeout khởi động90s, chặn callback trễ; pause/stop/chuyển bài/đổi chế độ/ẩn trang hủy audio và Worker, giải phóng mô hình/context. Không tự resume khi quay lại. Thay tốc độ thay thời lượng tổng hợp thay vì tăng cao độ audio.

## Nguồn, giấy phép và dung lượng

- Nguồn sanoTTS/Ampixa ở commit aa1deb1e3914cf53e64cd4958d7acc9a4b31ce5a. Giữ nguyên10file upstream, có SHA256 trong UPSTREAM.json; tổng thư mục giọng khoảng10MB chưa nén, chỉ tải khi cần. Bản model6,3MB cùng G2P/runtime. Không thêm dependency/lockfile hoặc backend.
- Ghi công/điều khoản GPL3-or-later, MIT theo phạm vi upstream và nguồn VAIS1000 CC BY4 trong NOTICE/LICENSE/LICENSE.MIT/VAIS1000_MODEL_CARD. UI có đường dẫn Thông tin nguồn. Đã cung cấp169file nguồn/build/data tương ứng của WASM trong third_party/sanotts/corresponding-source.tar.gz và manifest hash; nguồn đầy đủ/mô hình/training được dẫn về upstream. Source archive không nằm trong tài nguyên tải khi nghe.
- Bản đầu có thể chờ tải và xử lý, phụ thuộc mạng/CPU. Wasm hai module có heap cấu hình256MiB và32MiB; Worker chỉ tồn tại khi phát/chuẩn bị và bị terminate khi tạm dừng/tắt/rời bài. Chưa đo RAM/tốc độ trên điện thoại thật; không suy số đo CPU máy chủ thành trải nghiệm máy yếu.

## Kiểm chứng

- **508/508 tests, TypeScript, Vite build, git diff --check đạt**.12ca mục tiêu kiểm nguồn giọng không truy cập API giọng Anh, chuẩn bị/phát/dừng/tốc độ, lỗi, PCM sai ngôn ngữ/định dạng, Worker/AudioContext cleanup và callback trễ.
- Chạy WebAssembly thực với4mẫu tiếng Việt/chuỗi dài trên Node và chạy lại4mẫu qua nhánh Worker/browser của glue với fetch nội bộ có kiểm soát. Tất cả sinh PCM hữu hạn, không im lặng,22.050Hz; mô hình/phonemizer được khóa vi/slot3. Có WAV minh họa ngoài website. Script tái lập: node scripts/validate-vietnamese-voice.cjs /tmp/geoeasy-voice-check.
- Kiểm10hash artifact upstream và169hash nguồn tương ứng. Ba ngân sách JS gzip9 gồm mèo đạt: lớp6 133474/135000;Atlat179656/200000;địa cầu305659/325000byte. Đây là ngân sách mã, không tính tải model khi người dùng chủ động nghe và không phải Web Vitals/FPS.
- Các kiểm CPU/VM/port trên không phải trình duyệt thật hoặc nghe thẩm định độ tự nhiên. Chưa có công cụ browser/audio phù hợp trong phiên; cần thử lại chính Cốc Cốc/điện thoại người dùng, nhất là quyền phát và thời gian tải lần đầu.

Giữ196bài/revision/543câu dẫn dắt/757câu ôn, gate/tiến độ/nguồn/baseline,3D/mèo/Mono,22/24 và trạng thái nghiệmthu hiện hành. Nguồn GitHub duy nhất GEOEASY-WEB/main; không cập nhật geoeasy-v01. Cloudflare Git connection vẫn chưa xác nhận.

## Phát hành

Đã phát hành **v87**, source `4525c35f8020610e4fd9bcb3fa7c7c43ba3f6ac9`, cùng Site https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site và quyền riêng cho chủ sở hữu. Biên nhận `pending` / `publishing`; không thăm dò trạng thái triển khai. Archive117file/32.184.574byte đối chiếu đủ hash, source được push đồng nhất tới GitHub main và nhánh nguồn Sites lúc lưu. Giữ nguyên archive cho đến biên nhận lưu thành công; commit hồ sơ sau phát hành chỉ cập nhật GitHub chính thức.
