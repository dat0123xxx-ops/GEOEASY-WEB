# Ghi chú phiên bản và đồng bộ GitHub — 23/12/2026

## Phạm vi

- Thêm `/cap-nhat`, mở từ liên kết **Ghi chú cập nhật · v105** trong cột Khám phá & Ôn tập ở chân trang.
- Sáu bản ghi gần đây v100–v105 có số phiên bản, ngày và tóm tắt các thay đổi hữu ích cho học sinh/giáo viên. Nội dung được biên tập riêng, không nạp hồ sơ kỹ thuật vào ứng dụng.
- Trang dùng token Mono/sáng–tối hiện có; chuyển trang đưa tiêu điểm tới tiêu đề, trừ khi có đích neo. Không có popup tự mở hoặc dữ liệu lưu mới.
- Không đổi bố cục trang chủ/bài học/ôn tập; giữ nội dung, câu hỏi/phản hồi v104, gate, Storage, Atlat, 3D, mèo và việc gỡ giọng nói.

## Kiểm tra đã thực hiện

- TypeScript đạt; 621/621 kiểm thử hiện có đạt, không thất bại hoặc bỏ qua.
- `git diff --check` đạt.
- Chrome preview: mở liên kết ở chân trang, `/cap-nhat` hiển thị sáu phiên bản theo thứ tự mới trước; tiêu đề nhận tiêu điểm. Đã quan sát giao diện sáng và tối, nội dung/chân trang đọc được.
- Chưa chứng nhận màn hình hẹp, cảm ứng hoặc nghiệm thu giáo viên. Không thay trạng thái 196 bài `in_review`, calibration `unverified`, U109/U110 hoặc V1.
- Build, releasecheck và biên nhận xuất bản được ghi sau khi chạy thực tế trong `evidence/release-notes-2026-12-23/verification.json`.

## Đồng bộ được người dùng giao

Ngày 23/12/2026, người dùng yêu cầu: **“đồng bộ với bản website đã công khai trên github”**. Xác nhận này cho phép đồng bộ các cập nhật nguồn đang có lên kho công khai `dat0123xxx-ops/GEOEASY-WEB/main`; các ghi chú chờ xác nhận của v101–v104 là lịch sử.

Đầu nhánh GitHub được đọc trước khi tích hợp: `0affa5f6630e487ef9264d4320cdfbd9d206b0d8`. Commit này là tổ tiên của nguồn Sites hiện tại nên có thể cập nhật fast-forward, giữ lịch sử. Đồng bộ bao gồm gỡ giọng nói, lớp6, Edus6–12, câu hỏi/phản hồi và ghi chú phiên bản.

Giữ repository, quyền công khai GitHub, Worker `geoeasy-v01`, Site ID và quyền riêng của Sites. Phân biệt push GitHub/CI với triển khai Cloudflare: chỉ ghi website công khai đã cập nhật khi có bằng chứng bản dựng hoặc manifest trên website. Biên nhận thực tế được bổ sung sau thao tác.

## Biên nhận Sites v105 và chuẩn bị nguồn công khai

Sites v105 đã xuất bản thành công, source `974098a049e046a48d168b7d28bc1a53dc557581`. Build sạch 208 tệp; cả 210 tệp trong gói khớp byte/hash. Biên nhận native tại `evidence/release-notes-2026-12-23/deployment.json`.

Xét duyệt tự động chặn fixture mới có bản sao mã Library riêng tư. Hai fixture đợt 19/21 tháng12 được biểu diễn phần nguồn cũ bằng độ dài prefix từ dữ liệu đã xác thực; hash toàn bộ trước/sau và từng thay đổi vẫn kiểm nguyên vẹn, không bỏ guard hoặc sửa kiến thức/đáp án. Không sao chép các mã đó vào fixture mới, lược mã đối tượng lưu trữ riêng khỏi biên nhận công khai. Thay đổi này chỉ thuộc kiểm thử/hồ sơ; tài nguyên runtime v105 giữ nguyên.

## Kết quả đồng bộ GitHub

Đã cập nhật `GEOEASY-WEB/main` qua GitHub connector tới `ea89fc02adc51dcf9d718120c499f2b4cca647a8`, giữ lịch sử nhánh công khai. Cây tệp `72f2a02b885ec9bda6ddedccd12ac52f35c31742` khớp hoàn toàn nguồn đã kiểm `5c8374c8fdfc889d0cb39eeea9e9ba4c60ae8ee9`. SHA commit Sites và GitHub khác do lịch sử riêng; runtime v105 giống nhau.

GitHub Actions run51336738974/job158597455849 đạt: frozen install, TypeScript, 621 tests, build, releasecheck và upload artifact. Phần biên nhận theo sau chỉ cập nhật tài liệu, không đổi ứng dụng. Xem `evidence/release-notes-2026-12-23/github-sync.json`.

Website Cloudflare cũ trả404 ở cả `/` và `/cap-nhat` trên Chrome cloud, với thông báo “There is nothing here yet”. Không có bằng chứng deploy Cloudflare từ commit vừa đồng bộ; không ghi đã cập nhật website đó. Sites v105 riêng vẫn được native xác nhận thành công; trình duyệt cần đăng nhập chủ sở hữu. Không đổi cấu hình hosting/quyền truy cập.
