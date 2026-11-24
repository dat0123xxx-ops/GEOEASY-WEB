# U72 — nghiên cứu chỉ đọc tải/vòng đời địa cầu, 24/11/2026

Đã đọc AGENTS.md; tập trung EarthRuntime, EarthModel, sharedResource, EarthGrid, EarthMarkers và caller EarthViewer. Giả định một người học mở/đóng/mở lại địa cầu trong cùng trang SPA, có thể đổi calibration hoặc ẩn tab khi GLB còn tải. Không sửa app/Git/dependency, không dùng browser hoặc credential.

## Finding đã có proof

**P2 — mở lại giữa một lượt tải dùng chung hiển thị tiến độ0% thay vì tiến độ đã biết.**

- `src/utils/sharedResource.ts:5–9` phát progress cho các listener đang có, nhưng không lưu/replay giá trị gần nhất cho listener mới. `EarthViewer.tsx:32–45` mỗi init lại đặt `loadProgress=0`, rồi đăng ký callback qua `EarthRuntime.start → loadEarthModel → getSharedEarth`.
- Case CPU đã chạy với helper thật: lượt đầu đã report73%; viewer sau đăng ký khi promise chưa xong; listener mới nhận `[]` lúc đăng ký, đến hoàn tất chỉ nhận `[100]`. Nếu đang chờ decode hoặc chưa có progress event mới, UI viewer sau vẫn0%. Lượt tải thực tế vẫn được chia sẻ đúng (`loadCalls=1`), không phải tải lại GLB.
- Proof: `research-progress-proof.mts`; kết quả `research-progress-result.json`, exit0. Cùng fixture này không dùng DOM, mạng hoặc renderer.
- Vá nhỏ: giữ progress gần nhất trong resource; replay cho subscriber tham gia lượt đang chờ. Reset progress khi bắt đầu một retry mới sau failure để không replay73% của lượt lỗi. Giữ hành vi cached asset báo100%, dedupe và retry.
- Ảnh hưởng nếu bỏ qua: người học có thể thấy thanh tải quay về0% khi mở lại dù resource đang tiến gần hoàn tất. Không xác nhận mất dữ liệu, sai tọa độ hoặc chặn tải; đây là P2 về phản hồi trạng thái.

## Các phần đã đối chiếu

- `EarthRuntime.start()` bỏ kết quả đến muộn sau khi instance đã dispose. Caller EarthViewer có generation token, không nhận state của lượt cũ. Retry tạo instance mới sau dispose cũ.
- GLTF load/decode dùng một `createSharedResource`; scene instance được clone, còn geometry/material/texture gốc thuộc cache. Runtime dispose overlay riêng, renderer/context, observer/listener/frame; không dispose tài nguyên GLB dùng chung theo từng viewer.
- EarthGrid/EarthMarkers dùng geometry/material riêng, không có CanvasTexture cần xử lý bổ sung trong hai lớp này. Đã chạy **25 vòng tạo viewer, 75 cặp calibration rebuild** với lớp thật và Three.js thật trênCPU: **3.200/3.200 resource nhận đúng một dispose**, group và danh sách raycast rỗng sau cleanup; gọi dispose lần hai không phát thêm dispose.
- Proof cleanup: `research-dispose-proof.mts`, `research-dispose-result.json`, exit0. Phép kiểm theo dõi danh sách resource sở hữu và sự kiện Three.dispose; không chứng minh việc thu hồi bộ nhớGPU thật.
- Scheduler đang nhận active từ cả viewport và document.hidden; logic coalesce/idle/hidden/disposed đã có test. Cache lỗi cho phép lượt thử mới; không có finding mới về load-count hoặc dispose ownership trong phần đã đọc.
- `EarthGrid.updateCalibration` không tự đổi options.stepDeg theo calibration mới, nhưng UI hiện không cho đổi gridStepDeg và storage chỉ giữ offset/direction. Không báo đây là bug của luồng người dùng đang có.

## Kiểm thử đã chạy

```text
node --import tsx --test src/features/earth3d/*.test.ts src/utils/sharedResource.test.ts src/utils/earthLearningSession.test.ts src/utils/earthLearningFlow.test.ts src/utils/earthSystems.test.ts src/utils/tectonicProcesses.test.ts src/utils/atmosphere.test.ts src/utils/earthSceneInteractions.test.ts
```

Kết quả **54 đạt/0 lỗi** ở `research-tests.txt`. Bao gồm cache/retry, tọa độ/calibration, fit/zoom/frame scheduler, tương tác momentum/tap và mô hình/session CPU. Không chạy toàn bộ suite thay root.

## Giới hạn

Chưa chạy cold/warm network timing, tải/giải mã ảnh GLB thật trong browser, WebGL context/texture upload, GPU memory/FPS/LCP, fullscreen hoặc màn cảm ứng/thiết bị yếu. Không xác nhận hardware acceptance, không đổi GLB/calibration hoặc baseline học thuật. Không xác nhận P0/P1 mới trong phạm vi trace này; không suy ra toàn bộ hệ thống không còn lỗi. Root xử lý riêng finding progress và kiểm runtime có renderer fixture.
