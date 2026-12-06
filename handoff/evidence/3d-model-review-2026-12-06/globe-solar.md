# Rà soát địa cầu và Trái Đất–Mặt Trời — 06/12/2026

## Phạm vi và nguồn

- Checkout `/workspace/sites/geoeasy`, nhánh `improve/3d-model-review`, HEAD `d74eba5` (mốc v92).
- Tiếp tục diff chưa commit còn lại từ phiên trước, không khởi tạo lại hoặc đảo các thay đổi đang có.
- Sở hữu phần `src/features/earth3d/*`, `src/features/solarLearning/*` và các kiểm thử Solar liên quan. Shared clock/bar và các mô hình khác do các agent khác phụ trách.
- Đã đọc AGENTS.md, SOURCE_OF_TRUTH.md, START_HERE.md, CURRENT_STATE/ROADMAP và TECHNICAL liên quan. Không dùng browser/CUA, không cài package, mở server, build, commit hoặc publish.

## Kết quả rà và sửa

1. **Nguồn sáng Solar:** `DirectionalLight` nay đặt tại tâm Mặt Trời thật trong cảnh, thay vị trí mặc định `(0, 1, 0)` của Three. Giữ nguyên vị trí quỹ đạo, hướng trục và hình học dạy học. Hồi quy dùng world transform thật của Three để đối chiếu hướng sáng và góc cao Mặt Trời số ở nhiều góc quỹ đạo/độ nghiêng/vĩ độ/giờ.
2. **Khung Solar có kích thước 0:** `fit()` và phần định vị camera của `whole()` bỏ kích thước chưa đo được. Không suy aspect cực nhỏ rồi đẩy camera ra xa lúc khung ẩn; lần ResizeObserver có kích thước thực mới render và báo ready. Ẩn rồi hiện với cùng kích thước giữ zoom của người dùng.
3. **Solar chỉ chạy khi có khung dùng được:** Scene báo `onReady` sau render đầu có kích thước hợp lệ. Page chặn clock và nút phát khi lazy scene chưa ready; giờ/quỹ đạo giữ nguyên trong lúc chờ. Scene/context thất bại chuyển sang sơ đồ và tạm dừng; nút phát tiếp bị chặn cho đến khi người dùng chọn thử 3D hoặc chọn rõ Sơ đồ 2D. Retry vẫn giữ trạng thái tạm dừng và số liệu hiện tại. Chế độ 2D được chọn chủ động vẫn có thể phát theo hợp đồng cũ.
4. **Địa cầu:** dùng chung `createSceneTapGesture` để loại kéo đi rồi quay về điểm đầu, đa chạm, cancel và mất pointer capture; tap sau đó vẫn chọn được. Navigation dùng thời gian frame đang hoạt động, không cộng thời gian tab ẩn hoặc khung ngoài màn hình. Callback hoạt động cập nhật thanh phát theo lifecycle thực và được dọn khi dispose/context loss.
5. **Hoàn thiện sau khi tiếp quản:** chỉnh fixture gesture phát `canvas.pointerup` trước listener `document.pointerup` theo thứ tự bubbling; thêm hồi quy nhấn giữ trên 500 ms và tap sau đó. Nối `performance.now()` của runtime harness vào cùng đồng hồ CPU với RAF để kiểm thời lượng nhấn giữ thật sự thay vì dựa vào thời gian chạy test.

Đã có một lượt kiểm đầu của hồi quy mới thất bại do fixture chỉ tăng thời gian RAF mà chưa mô phỏng `performance.now()`; đây là thiếu sót fixture, không phải phát hiện runtime bỏ guard. Đã sửa fixture và chạy lại đạt.

## Kiểm chứng

- `globe-solar-tests-initial.log`: 19/19 ca đích đạt trước bổ sung guard nhấn giữ.
- `globe-lifecycle-final.log`: 9/9 ca lifecycle địa cầu đạt với đồng hồ fixture đã sửa.
- `globe-solar-tests-final.log`: **55/55 ca liên quan đạt**, gồm lifecycle/maths/tọa độ/gesture/công cụ địa cầu, hình học/điều tra/scene controls/playback Solar và recovery của scene lazy.
- `git diff --check` giới hạn các file được giao: đạt.
- Không chạy full suite/build/typecheck ở agent này; root điều phối kiểm tích hợp. React fixture in cảnh báo deprecation sẵn có của `react-test-renderer`.

Lệnh nhóm cuối:

```sh
node --import tsx --test \
  src/features/earth3d/EarthRuntime.lifecycle.test.ts \
  src/features/earth3d/earthViewerMath.test.ts \
  src/features/earth3d/geoCoordinates.test.ts \
  src/utils/globeToolsInteraction.test.ts \
  src/utils/earthSceneInteractions.test.ts \
  src/utils/solarLearning.test.ts \
  src/utils/solarInvestigation.test.ts \
  src/utils/solarPageInteraction.test.ts \
  src/utils/solarSceneControls.test.ts \
  src/utils/solarLighting.test.ts \
  src/utils/modelSceneRecovery.test.ts
```

## Giới hạn và bàn giao

Không còn lỗi chặn trong phần Globe/Solar đã rà. Renderer/event/RAF và React ở đây là fixture CPU; Three math và OrbitControls được chạy theo cấu hình của từng fixture. Kết quả không chứng nhận native browser/WebGL, pointer capture trên thiết bị, hiển thị 375 px/dark, FPS hoặc GPU/memory. Giữ GLB, earthModelConfig, calibration `unverified`, công thức quỹ đạo/trục/độ nghiêng, lessonStorage, routes và trạng thái học thuật/thiết bị/V1 hiện có.
