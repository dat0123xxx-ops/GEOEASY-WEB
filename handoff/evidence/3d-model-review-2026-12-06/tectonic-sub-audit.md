# Rà cảnh kiến tạo và khí quyển — 06/12/2026

Phạm vi: đọc `tectonicScenes.ts`, `weatherScenes.ts`, các hàm toán và kiểm thử liên quan. Chỉ sửa `src/features/earthSystems3d/tectonicScenes.ts`; thêm `src/utils/tectonicGeometryReuse.test.ts`. Giữ bốn cơ chế, các ngưỡng giai đoạn, hình học khoa học, đặc tả/nguồn, trạng thái duyệt và camera. Không sửa nội dung.

## Lỗi đã sửa

`subduction.advance` từng tạo và hủy `ExtrudeGeometry` cho toàn bộ phần mảng hút chìm ở mỗi bước. Phép đo CPU 30 bước từ p=.6 tới .745: 31 đối tượng geometry, 30 sự kiện dispose; mỗi geometry WebGL có 588 đỉnh.

Cảnh hiện cấp phát một `BufferGeometry`, mảng vị trí và pháp tuyến cố định; cập nhật dữ liệu và giới hạn bao tại chỗ. Cùng 30 bước sau sửa: một geometry, không dispose trong playback và một dispose khi dọn cảnh. Đây là bằng chứng vòng đời CPU, không đo FPS hoặc bộ nhớ GPU thật.

Không nội suy cố định các tam giác nắp: Earcut đổi cách chia, thậm chí số tam giác khi mảng còn nông. Vì vậy vẫn chia lại đường bao nhỏ qua `THREE.ShapeUtils.triangulateShape`, giữ đúng tọa độ/pháp tuyến của extrusion cũ. `drawRange` giới hạn số đỉnh đang dùng; phần dung lượng dư là tam giác có diện tích bằng 0 cho SVGRenderer. Vật liệu mảng không dùng texture, nên không cần bộ đệm UV.

## Kiểm chứng

Lệnh: `node --import tsx --test src/utils/tectonicGeometryReuse.test.ts src/utils/tectonicProcesses.test.ts src/utils/animationGeometry.test.ts`.

Kết quả: 13/13 đạt. Log: `tectonic-targeted-tests.log` cùng thư mục.

Kiểm mới đối chiếu độc lập với `THREE.ExtrudeGeometry` theo công thức cũ ở 112 mẫu pha, chạy xuôi và ngược trong cả hai nhánh chi tiết. Có p=0/1 và mẫu dày gần 0 nơi Earcut đổi cách chia. Tọa độ và pháp tuyến của toàn bộ đỉnh đang dùng bằng chính xác mảng Float32 tham chiếu; geometry/attribute/mảng nền giữ cùng đối tượng; bounding sphere chứa toàn bộ đỉnh; cleanup hủy geometry đúng một lần.

Các kiểm cũ xác nhận bốn cơ chế dựng hữu hạn, giữ điểm chọn/nhãn, va chạm lục địa không có núi lửa, vùng nóng chảy nằm trên phần mảng hút chìm và hình học tăng dần khớp dựng mới trong từng giai đoạn.

## Giới hạn và nhận xét đọc mã

Chưa có trình duyệt/GPU, không thử hình ảnh WebGL/SVG thật; không build, không fullsuite, không commit/phát hành. Không có kết luận hiệu chuẩn, nghiệm thu học thuật hoặc thiết bị.

Không thấy lỗi hướng gió/mảng đủ căn cứ để đổi khoa học. Khóa tái dùng của `EarthScene` đã bao gồm các ngưỡng xuất hiện mũi tên/dòng cao/dòng mặt đất, bắt đầu phát triển áp suất, núi lửa và giải phóng năng lượng; các hàm advance không phải hợp đồng tự thêm đối tượng khi vượt các ngưỡng đó. Mọi rà chọn đối tượng/vòng đời renderer khác do agent cha xử lý.
