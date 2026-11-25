# U109 — phục hồi khung 3D, tải mã và chuẩn bị đo thiết bị

26/11/2026, Asia/Bangkok. Người dùng yêu cầu tiếp tục tiến độ sau v72. Đã thực hiện phần kiểm kỹ thuật và sửa lỗi có bằng chứng của U109; **U109 còn đang thực hiện vì chưa có phép thử trình duyệt/thiết bị thật**. Lộ trình mở rộng giữ 22/24 = 91,7%, U110 chưa bắt đầu; không đổi mốc 03/12 hoặc nghiệm thu U69.

Phần sửa kỹ thuật đã phát hành **v73**, source `8b8edba0e921c162856aa8564667d60543aaed87`, cùng địa chỉ/quyền truy cập. 450 kiểm thử/typecheck/build đạt; 94 file archive khớp manifest/build, native xác nhận version/source/deployment/file count. U109 vẫn chờ kiểm thực tế.

## Lỗi và bản sửa

Lỗi import/render của scene trước đây thoát lên RouteErrorBoundary, thay cả trang bằng màn hình lỗi; dữ kiện/2D/ghi chép trong trang bị unmount. Kiểm trước sửa đã tái hiện trên trang Trái Đất–Mặt Trời: 0/1 đạt. Bốn trang có cùng cấu trúc Suspense nhưng chưa có ranh giới lỗi cục bộ.

Thêm ModelSceneBoundary chỉ quanh khung 3D của bốn mô hình ưu tiên. Khi scene import/render lỗi, trang dừng chuyển động và chuyển về bản 2D hiện có; bảng, thông số và phần trả lời vẫn mounted. Chọn thử lại sau lỗi tạo React.lazy mới, tránh tái dùng kết quả từ chối do React giữ. Browser vẫn có thể giữ lỗi vận chuyển/evaluation module; khi đó 2D tiếp tục dùng được, việc có cần reload được kiểm riêng trên thiết bị thật. Lỗi tải shell/trang chính không thuộc phạm vi phục hồi cục bộ này.

Hai kiểm thử mới: bốn trang giữ thông số/2D và phục hồi qua lỗi scene mà không rơi về lỗi cả trang; promise scene bị từ chối giữ bản nháp, lượt thử mới gọi loader lại, lỗi muộn sau unmount không cập nhật trang cũ. Renderer/transport bị thay bằng fixture; đây chưa là WebGL, mạng hoặc cảm ứng thật.

Rà soát mã production của v72 đã xác minh theo hash phát hiện danh sách lớp dùng 137.158 byte gzip9, vượt ngân sách cũ 135.000 byte. Tách dữ liệu tag/đường dẫn sang lessonThreeDLinks và Solar navigation nhẹ; dùng cùng registry liên hệ và giữ API re-export. Kiểm đối chiếu thư viện vẫn giữ đủ 33 bài/42 liên kết/9 mô hình, nhãn, thứ tự và ngữ cảnh. Bản candidate giảm còn 134.307 byte, không nâng ngân sách để làm kiểm đạt. Toán học Solar không đổi.

## Kiểm tự động và phương pháp đo

450/450 kiểm thử và typecheck đạt sau sửa/tách metadata; gồm kiểm cũ về clock ẩn/offscreen/giảm chuyển động, cleanup, texture, Storage và 3D tags. Rà AST production dùng parser Rolldown 1.2.16 sẵn có, lấy closure import tĩnh và cộng gzip9 từng file cho bốn mô hình và ba tuyến V1. Tách yêu cầu mã của trang/2D với phần renderer nạp sau; không cộng dồn mọi dynamic import không được dùng. Tất cả file/dependency được kiểm tồn tại, parser có self-check, hash v72 đối chiếu trước đo.

Rà tám trạng thái SSR (bốn trang × bật/tắt giảm chuyển động) kiểm tên của 184 lượt control và ID: không thiếu tên hoặc trùng ID. CSS bị bỏ trong phép kiểm; chưa xác nhận tương phản màu, Tab/focus, trình đọc màn hình hoặc thao tác thật.

Số byte mã là phép đo artifact, chưa là tải lạnh/mở lại, request, độ trễ decode/upload, FPS, LCP hay bộ nhớ GPU. Bốn đường 2D không cần file renderer WebGL; cảnh 3D mới nạp phần đó. Trang lớp không nạp bảy bank bài. Kết quả bản dựng cuối và native publication ở LATEST_RELEASE/evidence; không gán SHA candidate đang sửa thành source đã phát hành.

Giữ toàn bộ 196 bài/340 MCQ/56 cụm/21 guide/42 câu tự kiểm, nguồn, quan hệ mô hình và dữ liệu tiến độ; không thêm dependency. Renderer/GLB, geometry, toán học khí/nước/địa hình, baseline duyệt và các worksheet cũ giữ nguyên. 196 bài vẫn in_review, calibration địa cầu unverified.

## Thiết bị còn chờ

Đã đọc [Cloud desktop SKILL.md](skill://plugin_connector_1p_c5b7d5df5d7081918f2c4be5a633ed5d/cloud-desktop/SKILL.md) và kiểm trạng thái môi trường. Remote desktop được bật, state unknown, môi trường running/connected; file runtime/plugin có sẵn nhưng không có control/viewer tool được cung cấp. Không gọi đây là desktop disabled hoặc browser setup failed; không bật plugin, rebuild, chạy preview hoặc điều khiển browser theo đường thay thế.

[Sites SKILL.md](skill://plugin_connector_1p_689987207de08191979cf68eca2941c6/sites/SKILL.md) quy định: “If `cua_repl.js` is unavailable, skip browser QA”. Vì thế không có ca browser/GPU/thiết bị thật mới trong phiên này. Bằng chứng ở browser-capability.json; không dùng 450 kiểm thử CPU/React thay kết quả thiết bị.

Chuẩn bị `U109_DEVICE_CHECKS_2026-11-26.csv`: 48 dòng chưa chạy, bốn mô hình × hai loại thiết bị × sáu nhóm thử. `U109_MANUAL_GUIDE_2026-11-26.md` có URL, phương pháp, bảo vệ dữ liệu học và điều kiện chốt. Các cột quan sát/người thử/thời gian/bằng chứng đều trống. Sau khi nhận kết quả cụ thể hoặc có công cụ browser được hỗ trợ, tiếp kiểm từng ca và sửa lỗi quan sát được; chưa đánh dấu U109/U110 hay V1 hoàn tất.


## Ngân sách mã bản dựng đã phát hành

| Tuyến | Gzip9 byte | Ngân sách byte |
| --- | ---: | ---: |
| /lop/6 | 134,307 | 135,000 |
| /atlat/g01 | 181,422 | 200,000 |
| /trai-dat-3d | 307,353 | 325,000 |

Đây là tổng gzip9 của closure import, không phải số byte wire hoặc thời gian quan sát trên thiết bị. Bản 2D của bốn mô hình không có renderer WebGL trong closure tĩnh; không suy từ đó rằng đã đo mạng/GPU. Archive native chuẩn hoá chưa tải lại.
