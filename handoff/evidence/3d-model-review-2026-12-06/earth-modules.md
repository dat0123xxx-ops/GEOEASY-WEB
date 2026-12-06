# Rà mô-đun Trái Đất — 06/12/2026

Phạm vi nhận bàn giao: tiếp tục diff đang có trên nhánh `improve/3d-model-review`, baseline `d74eba5`/web v92. Không khởi động lại thay đổi cũ. Chỉ sở hữu `src/features/earthSystems3d/*` và kiểm thử liên quan; không sửa shared `ModelPlaybackBar`/`useAnimationClock`, mô-đun khác, bank, học liệu hoặc các hàm vật lí/toán.

## Kết quả mã nguồn

- `EarthScene.tsx`: báo availability/running cho panel; hủy RAF và xóa mốc thời gian chuyển động khi unavailable/context loss; đánh dấu runtime lỗi để thay state, resize, visibility hoặc Play không thể hồi phục renderer hỏng trước khi người học bấm Thử mở lại. Retry tạo runtime mới và dọn runtime cũ. Chuyển động thực tế phản ánh tab/viewport/reduced motion.
- Hoàn thiện thêm gate kích thước: cảnh chỉ available khi viewport có chiều rộng và chiều cao dương. Kích thước về 0 dừng RAF và process clock; hiện lại giữ scene/camera/state và dùng mốc thời gian mới. Resize không mở lại runtime đã lỗi.
- `EarthSystemsPanel.tsx`, `TectonicSimulation.tsx`, `WeatherLearning.tsx`: truyền availability/running; chặn các nút/handler Play khi unavailable; finite process không tiến trong lúc renderer chưa sẵn sàng. Lỗi gọi Pause và retry vẫn dừng đến khi người học chủ động phát. Chọn/tua vẫn giữ cơ chế dừng.
- `sceneSelection.ts`: ray hit thuộc đối tượng hoặc ancestor ẩn bị bỏ qua; globe occluder ở trước vẫn chặn đối tượng phía sau. Dùng helper này trong cảnh thực.
- `sceneBuilders.ts`: geometry hộp khí quyển thuộc scene WebGL; geometry tạm ở SVG được dispose ngay sau khi tạo EdgesGeometry, không còn tạo material/mesh không thuộc scene ở nhánh này.
- `tectonicScenes.ts`: tiếp tục sửa trước bàn giao để phần mảng hút chìm tái dùng BufferGeometry/attribute/Float32Array. Chia tam giác đường bao nhỏ theo pha như extrusion cũ, cập nhật normals/bounds/drawRange; không tạo/hủy ExtrudeGeometry mỗi frame. Bằng chứng chi tiết ở `tectonic-sub-audit.md`.

Không sửa routes, khóa phiên, câu hỏi/đáp án, nguồn, quy tắc học, calibration hoặc trạng thái duyệt. Không sửa các hàm `tectonicFrame`, `thermalColumns`, toán các quyển hoặc dữ liệu khoa học. Không cài phụ thuộc, chạy server/browser, build, commit hoặc publish.

## Kiểm chứng

Lệnh kiểm đích cuối:

```sh
node --import tsx --test src/utils/earthSceneLifecycle.test.ts src/utils/earthSystemsPlayback.test.ts src/utils/earthSceneSelection.test.ts src/utils/tectonicGeometryReuse.test.ts src/utils/tectonicProcesses.test.ts src/utils/animationGeometry.test.ts src/utils/earthSceneInteractions.test.ts src/utils/earthSystems.test.ts src/utils/atmosphere.test.ts src/utils/modelMotion.test.ts
```

**53/53 đạt**, log `earth-targeted-tests.log`. `git diff --check` cho phạm vi sở hữu đạt. Kiểm TypeScript chung do agent gốc chạy sau khi các chủ sở hữu dừng ghi.

Các hồi quy mới trong phần này:

- `earthSceneLifecycle.test.ts` (4 ca): chạy EarthScene, scene builders và Three math thực; renderer/controls/DOM/RAF là fixture CPU. Kiểm hide/offscreen/fresh clock origin, context loss chặn state/resize/visibility/Play tới retry, cleanup tài nguyên scene cũ đúng một lần, zero-size gate/giữ camera, SVG fallback và thiếu cả hai renderer.
- `earthSystemsPlayback.test.ts` (6 ca): panel/process/bar/clock thực, stub riêng hợp đồng EarthScene. Kiểm cả subduction contact và formation: readiness/failure/retry/explicit Play, manual seek giữ dừng, giữ lựa chọn quan sát/câu trả lời/phản hồi, hidden/offscreen running và không cộng thời gian ẩn. Log riêng `earth-panel-tests.log`.
- `earthSceneSelection.test.ts` (4 ca): raycaster Three thực gồm cả trường hợp tất cả quyển ẩn trong scene thực; visible globe occlusion; instrumentation geometry/material chứng minh tài nguyên nhánh SVG được dispose.
- `tectonicGeometryReuse.test.ts` (1 ca): đối chiếu 112 mẫu pha tiến/lùi và hai mức chi tiết với extrusion gốc; Float32 position/normal bằng nhau, giữ identity bộ đệm, bounds hữu hạn/chứa đỉnh, dispose đúng một lần. Cùng kiểm khoa học cũ xác nhận bốn cơ chế và vị trí vùng nóng chảy.

Audit tài nguyên/selection độc lập cũng không phát hiện lỗi thêm; chạy riêng geometry reuse + selection đạt 5/5. Báo cáo không coi đây là đo FPS, GPU memory hoặc xác nhận hình ảnh WebGL/SVG thật.

## Giới hạn và bàn giao

Chưa browser/GPU/native gestures/thiết bị thật. Các hồi quy là CPU/React fixtures; không nâng V1, 22/24, U109/U110, duyệt giáo viên hoặc calibration `unverified`. Giữ trạng thái triển khai của root.

Đã dừng ghi mã nguồn theo yêu cầu root sau khi nhóm kiểm đích đạt. Bước tiếp theo của root: kiểm tích hợp/TypeScript chung, rà diff và tổng hợp kết quả; không cần sửa thêm trong mô-đun này từ bằng chứng hiện có.
