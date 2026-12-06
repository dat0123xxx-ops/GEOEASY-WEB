# Rà 3D địa hình, nước và gió vượt núi — 06/12/2026

Phạm vi: tiếp tục các thay đổi đang có trên nhánh `improve/3d-model-review`; không khởi động lại hoặc hoàn nguyên phần việc trước khi môi trường khởi động lại. Chỉ sửa các mô-đun `terrainLearning`, `waterLearning`, `orographicLearning` và kiểm thử liên quan. Clock và thanh phát dùng chung do agent gốc phụ trách.

## Thay đổi và kết quả rà

- Ba trang chờ `onReady(true)` từ cảnh trước khi bật clock/thanh phát. Thời gian tải cảnh, chuyển 2D và retry không làm tiến mốc; thao tác seek vẫn giữ tạm dừng khi cảnh sẵn sàng. Các tham số khoa học và dữ liệu đang chọn được giữ khi fallback/retry.
- `TerrainScene` giữ hướng nhìn, tâm và mức zoom tương đối khi resize; bỏ quan sát kích thước trùng. Lệnh đổi camera dùng một lần render dù `OrbitControls.update()` phát sự kiện `change` đồng bộ. Effect cập nhật thuộc tính không vẽ lại khi giá trị không đổi.
- Cảnh chỉ vẽ và báo sẵn sàng khi host có width/height dương và lần render đầu thành công. Host 0×0 không phát frame; khi có kích thước trở lại cảnh giữ camera nếu độ phóng đại chiều cao giữ nguyên, hoặc fit lại theo độ cao mới nếu đã đổi khi ẩn. Lỗi khởi tạo object/renderer, resize, advance/render hoặc mất WebGL context hạ trạng thái sẵn sàng và yêu cầu fallback một lần. Callback texture cũ bỏ qua cảnh đã lỗi hoặc đã dọn.
- Cleanup vô hiệu hóa frame/các callback điều khiển, ngắt observer/listener, dọn controls, canvas, texture, geometry/material. Hồi quy kiểm callback observer/texture muộn sau thay cảnh và kiểm tài nguyên được dispose đúng một lần.
- Nước cache độ cao mưa và các điểm gãy phẳng chính xác dọc đường D8 khi tạo cảnh; frame sau nội suy cùng bề mặt tam giác, cập nhật buffer tại chỗ và bỏ upload ký hiệu ẩn. Không thay công thức cân bằng nước hoặc đường thoát nước.
- Ký hiệu mưa/dòng chảy động không dùng bounding sphere cũ để loại khỏi frustum; mưa gió vượt núi dùng `DynamicDrawUsage`, giữ buffer/geometry qua chuyển động.

Trong lượt tiếp tục sau khởi động môi trường, hai file được sửa thêm là `src/features/terrainLearning/TerrainScene.tsx` và `src/utils/terrainSceneControls.test.ts`. Các thay đổi đang có trước đó ở ba trang, WaterScene/OrographicScene và các test liên quan được giữ và kiểm lại.

## Kiểm tra

Lệnh cuối:

```text
node --import tsx --test src/utils/terrainGeometry.test.ts src/utils/terrainSceneControls.test.ts src/utils/terrainPageInteraction.test.ts src/utils/terrainLessonGuide.test.ts src/utils/waterModel.test.ts src/utils/waterPageInteraction.test.ts src/utils/waterLessonGuide.test.ts src/utils/orographicModel.test.ts src/utils/orographicSceneMotion.test.ts src/utils/landWaterAirReadiness.test.ts
```

Kết quả: **35/35 đạt**, exit 0; log `land-water-air-tests.log`. Kiểm focused 4 file trước đó đạt **14/14**; log `land-water-air-resumed-targeted.log`. `git diff --check` trong phạm vi đạt. Có cảnh báo deprecation sẵn có của `react-test-renderer`, không có lỗi kiểm thử.

Đây là kiểm tra CPU với Three.js thật và renderer/control/RAF fixture, cùng React/SSR. Không phải phép đo WebGL/GPU, browser, cảm ứng hoặc thiết bị thật. Không mở browser/CUA, cài phụ thuộc, chạy server, tạo asset, full suite/build, commit hay phát hành. Kiểm TypeScript tích hợp do agent gốc phối hợp.

Giữ dữ liệu nguồn, phương trình, giới hạn khoa học, ranh giới mây/mưa chưa tính ở nhánh hạ, routes, storage, baseline học thuật và trạng thái calibration. Không đổi mốc nghiệm thu học thuật/thiết bị/V1/22of24 hoặc trạng thái Cloudflare.

## Trạng thái bàn giao

Đã hoàn tất phần sửa và kiểm thử trong phạm vi. Dừng ghi file sau khi bàn giao báo cáo; phần rà cuối của agent phụ là chỉ đọc.
