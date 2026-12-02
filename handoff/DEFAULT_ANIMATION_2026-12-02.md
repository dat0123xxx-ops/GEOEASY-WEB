# Animation mặc định, bỏ công tắc trên web — 02/12/2026

Theo yêu cầu mới “điều chỉnh animation trở thành mặc định, không thể tắt”, đã phát hành **v80**, source `c58c4e7095e6d3af78eb70eb7a628b2245450267`. Animation giao diện bật mặc định và không có công tắc tắt trong website. Đây là tinh chỉnh riêng, không phải đợt U80 trong backlog.

- Xoá nút sóng Giảm chuyển động ở header cho cả desktop/mobile. Giữ nút sáng/tối, chọn lớp, menu và điều hướng.
- Bỏ state/toggleMotion API của lựa chọn thủ công; provider chỉ cung cấp notify/reducedMotion theo thiết bị. Không còn listener storage hoặc ghi lựa chọn giảm chuyển động trên web. Cập nhật12fixture/test cũ theo API đã bỏ; thêm kiểm real provider/header.
- `geoeasy_reduce_motion` từ bản cũ được bỏ qua ngay ở bootstrap trước React và khi provider khởi tạo, không thể tắt hiệu ứng bản mới. Không đọc/ghi/xoá giá trị cũ và không đụng dữ liệu học/thi/đồng hồ. Không xoá hàng loạt Storage.
- **Ngoại lệ được thông báo trong phiên: vẫn tôn trọng cài đặt giảm chuyển động của hệ điều hành**. Media change listener và đồng bộ root dataset còn giữ để hỗ trợ accessibility; đây không là tùy chọn trong web. Giữ các nút phát/tạm dừng3D để quan sát bài học, cùng logic dừng khi ẩn/ngoài khung.

Chỉ ba file runtime thay đổi: Header, InteractionFeedback, motionPreference. CSS/animation Mono v79 giữ nguyên; **383file ứng dụng/tài nguyên cũ khác giữ nguyên**, ngoài15file cũ được sửa (3runtime/12test). Bảybank,196lesson/model/revision/ýngắn/câu hỏi/gate/baseline, nguồn/GLB/hiệu chuẩn và mọi Storage học/thi/timer giữ. Không buộc học sinh mở khóa lại.

**468kiểm thử/typecheck/productionbuild đạt**, thêm1test và15targetchecks. Test bootstrap xác nhận các giá trị cũ true/false/null/invalid không tắt animation và không đọc/ghi/xoá Storage; chỉ devicepref ảnh hưởng trạng thái đầu. Real provider/header SSR qua4tổ hợp thiết bị/sáng–tối không còn nút hoặc API toggle, giữ theme/menu/chọn lớp. Kiểm model/reveal/cue/timer cũ trong fullsuite vẫn đạt.

Đối chiếu **70file JavaScript production** theo hash: không còn literal legacy key hay ge-motion-toggle, vẫn có device query. Archive **102file**, tất cả hash khớp, SHA256 `982d10afc35f5ccbb0cd70d7a9c3a950fe700aec40564b5c53370fafb6ab4be4`. Ba ngân sách mã đạt; xem checks/production-graph. Đây là kiểm SSR/CPU/artifact, chưa thử browser/thiết bị thật; không đo FPS hoặc tuyên bố nghiệm thu học sinh. Không chạy lại ma trận784SSR nội dung khi không đổi kiến thức.

Giữ bộ/phiếu nội dung v77/v78, U69accepted, U109/U11022/24=91,7% cùng48ca thiết bị/bằng chứng giáo viên–học sinh còn chờ;196in_review/calibrationunverified/V1pending/mốc03Dec không đổi. Biên nhận ở `evidence/default-animation-2026-12-02/`.
