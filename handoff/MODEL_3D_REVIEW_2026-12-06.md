# Rà soát và cải thiện 9 mô hình 3D — 06/12/2026

Đợt này thực hiện yêu cầu rà và cải thiện các mô hình 3D hiện có: địa cầu; Trái Đất–Mặt Trời; cấu tạo Trái Đất; các quyển; kiến tạo mảng; khí áp/gió; địa hình; lưu vực; gió vượt núi. Giữ 9mô hình,33 bài liên kết và42 quan hệ. Không thêm mô hình hoặc thay kiến thức/câu hỏi để tăng số lượng.

## Các bản sửa

1. **Trái Đất–Mặt Trời:** đặt DirectionalLight tại đúng tâm Mặt Trời thay tọa độ mặc định của Three. Hướng chiếu sáng được kiểm bằng world-space với bảng tính vị trí Mặt Trời ở nhiều quỹ đạo/độ nghiêng/vĩ độ/giờ. Khung chưa có kích thước không làm camera bị đẩy ra quá xa. Clock 3D chờ cảnh tải và render thành công, giữ nguyên số liệu khi chờ/lỗi/retry; chế độ 2D chỉ tự phát khi người dùng đã chọn rõ.
2. **Địa cầu:** dùng gesture chung để không nhận kéo ra rồi quay về là tap; xử lí đa chạm/cancel/mất pointer capture và giữ guard nhấn giữ. Tween bay tới địa danh dùng thời gian frame đang hoạt động, nên không nhảy tới đích sau khi quay lại tab/viewport. Thanh phát nhận trạng thái hoạt động thật; không đổi GLB, grid/calibration hoặc công thức tọa độ.
3. **Cấu tạo/các quyển/kiến tạo/khí áp:** cảnh báo availability và running về panel; clock và nút phát chờ renderer cùng kích thước hợp lệ. Lỗi WebGL/build chặn phát lại phía sau thông báo lỗi cho tới khi retry thành công; sơ đồ/đọc dữ liệu và bước thủ công vẫn dùng được. Chọn đối tượng chỉ nhận thành phần cùng các ancestor đang visible, giữ quy tắc che khuất. Bỏ geometry/material khí quyển được tạo nhưng không gắn vào scene ở chế độ SVG.
4. **Kiến tạo hút chìm:** thay cấp phát/hủy ExtrudeGeometry mỗi bước bằng một BufferGeometry và buffer dùng lại. Với 30bước đã kiểm, từ31 geometry/30 dispose trong playback thành 1 geometry/0 dispose, hủy 1 lần khi cleanup. Vẫn triangulate đường bao nhỏ theo hình học cũ, giữ tọa độ/pháp tuyến Float32 đúng với ExtrudeGeometry tham chiếu ở 112 mẫu pha xuôi/ngược và cả hai mức chi tiết. Đây là giảm cấp phát CPU, không phải phép đo FPS/GPU.
5. **Địa hình/lưu vực/gió vượt núi:** resize giữ hướng nhìn, tâm và zoom tương đối; bỏ render trùng do OrbitControls.change và resize cùng kích thước. Host 0×0 chưa báo ready/vẽ, khi hiện lại giữ view; nếu đổi phóng đại chiều cao khi ẩn sẽ fit theo độ cao mới. Lỗi render/advance/resize/khởi tạo được xử lí một lần và hạ ready; texture/observer callback cũ không cập nhật cảnh đã lỗi hoặc dọn.
6. **Hạt mưa/dòng chảy:** cache độ cao và các điểm gãy chính xác trên bề mặt tam giác; frame sau cập nhật buffer, tránh lặp tính địa hình và tránh upload ký hiệu đang ẩn. Ký hiệu động không dùng bounding sphere lỗi thời để cull, nên không mất vì camera xoay/zoom. Mưa gió vượt núi dùng DynamicDrawUsage và buffer ổn định; không đổi cân bằng nước, hướng D8 hoặc mô hình mưa định tính.
7. **Điều khiển dùng chung:** thanh phát phân biệt chưa sẵn sàng, ngoài viewport/tab ẩn, đã dừng và giảm chuyển động; nút có status/hint qua aria-describedby, shortcut Space, ID riêng. Clock kiểm visibility ngay trước callback frame, kể cả khoảng trước React commit pause, để không tiến thêm một bước đã xếp hàng khi vừa ẩn/ra ngoài màn hình. Giữ giới hạn 30 Hz/clamp delta và chế độ tự phát mặc định khi thiết bị cho phép; không đưa lại công tắc tắt animation toàn web.

## Kiểm chứng và ngân sách

**574/574 kiểm thử toàn hệ thống, typecheck và diff-check đạt.** Các nhóm đích:55 Globe/Solar,53 Earth modules,35 địa hình/nước/gió,6 clock/bar dùng chung; các nhóm có thể trùng nhau, không cộng thành tổng độc lập. Hồi quy mới kiểm readiness/lỗi/retry/hidden/resize0/fit khi đổi độ cao, hướng sáng, gesture, resource cleanup, geometry/buffer identity và hình học khoa học tương đương.

Kiểm kê CPU/GLB đủ 9 ID: cấu tạo 37.888tam giác; các quyển 7.016; mảng 9.216; khí áp 6.744; Solar 3.224; địa hình 408; lưu vực 288; gió 1.072; GLB địa cầu 5.888. Số theo mẫu cảnh và mesh instance, gồm cả thành phần được cấp phát nhưng đang ẩn; line/point có cột riêng. Không phải GPU draw call/memory hoặc FPS. Texture đất liền của structure/plates không được tạo trong canvas CPU không có context; JSON ghi rõ giới hạn này. Tất cả factory được dispose sau kiểm.

GLB vẫn 22.669.004byte, SHA256 `d16a9e05c6d8b8d66cf66edc560bd8f012e6480b2873a30f06086d0e13b689fa` khớp baseline. Không xuất/decimate/bake asset mới; không đổi bề mặt hoặc tự xác nhận hiệu chuẩn. Giữ cap pixel ratio/buffer hiện có; kiểm ngân sách mã/bản dựng ở biên nhận phát hành.

298 tệp được bảo vệ khớp byte/hash với d74eba5: toàn bộ tài nguyên public (GLB/voice/ảnh/SVG), content/nguồn, bài/câu hỏi/baseline, theme/types/routes, mascot/review, toán học và helper lưu trữ không phải test, cấu hình phụ thuộc/hosting. Không đổi lịch sử học, phiên bài kiểm tra, key/schema session, phạm vi nguồn khoa học hoặc 29 hình minh họa đã phát hành.

## Áp dụng skill và giới hạn nghiệm thu

Dùng phần phù hợp của `animation`, `asset-optimization`, `qa-review` trong `.agents/reference-skills/blender-library/.claude/skills`: thời gian/vòng lặp, thống kê geometry/material và vòng đời tài nguyên, kiểm lại lỗi bằng bằng chứng. Đợt này sửa Three.js runtime, không xuất asset Blender hoặc tự chuyển khuyến nghị game AAA thành yêu cầu web. Hoàn tất bản sửa kỹ thuật để chủ sở hữu xem; **chưa kết luận đạt QA thị giác/GPU** khi không có screenshot/browser được hỗ trợ. QA Review yêu cầu “Attach or capture screenshots for visual claims” và “Rubber-stamp without screenshots on visual tasks” là điều không được làm; báo cáo này không dùng CPU/mock như ảnh WebGL thật và không xác nhận vẻ đẹp/chân thật theo quan sát thiết bị.

Không có browser/CUA tool trong phiên; không cài browser, dựng server hoặc mở đường điều khiển khác. Kết quả React/SSR/Three/math với renderer stub không thay đo FPS, GPU/memory, pointer capture hay dark/375px trên thiết bị thật. Giữ U69 đã nghiệm thu trước; U109/U110/V1/22of24,196in_review và calibration unverified không tự chốt. GLB gốc còn lớn; chưa có phép đo tải thiết bị hoặc thử LOD/texture mới trong đợt này.

Nguồn GitHub duy nhất vẫn GEOEASY-WEB/main; Site ID/quyền riêng chủ sở hữu giữ nguyên. Cloudflare live/kết nối chưa được xác nhận. Hồ sơ chi tiết ở `handoff/evidence/3d-model-review-2026-12-06/`; bản dựng và biên nhận native/CI được ghi khi triển khai hoàn tất.

## Biên nhận phát hành

Sites v93 đã succeeded tại https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site, giữ riêng cho chủ sở hữu. Source24b586edd72dfea01ca96b9b4e27eec2df76bd69 khớp bản build sạch và phiên bản đã lưu. GitHubCI47597976348 thành công toàn bộ, gồm kiểm giọng Việt WASM thật. Build149file, gói151file/33.123.404byte dưới32MiB, mọi hash và cả ba ngân sách mã đạt. Đây là phát hành bản sửa kỹ thuật để chủ sở hữu xem, không phải chứng nhận QA thị giác/GPU/thiết bị hoặc hiệu chuẩn địa cầu. Receipt ở evidence; commit sau chỉ ghi hồ sơ, không phát hành lại vì tài liệu.
