# U75 — chuyển động có mục đích, 24/11/2026

## Bản sửa V1

Rà Reveal, menu header, InteractionFeedback, LearningUpdate/learningMotion, motionPreference và CSS motion. Chọn sửa lỗi có thể tái hiện ở Reveal dùng cho trang chủ và thẻ lớp; giữ phong cách nghệ thuật Mono và các chuyển động đã có.

`Reveal.tsx` trước sửa chỉ disconnect IntersectionObserver. Callback đã xếp hàng vẫn có thể thêm lại class animation sau focus, sau bật giảm chuyển động hoặc sau unmount; callback lặp cũng khởi động lại thao tác thêm class. Khi constructor/observe bị chặn, hiệu ứng có thể ném lỗi trong effect và để nội dung ở trạng thái pending.

Sau sửa, callback kiểm trạng thái đã hiện và trạng thái cleanup trước mọi thao tác. Mỗi effect dọn đúng observer của nó; focus xóa animation đang chạy và bỏ tham chiếu observer. Lỗi constructor/observe chuyển sang hiện nội dung ngay và dọn observer. Không chờ animationend/transitionend để cho phép đọc hay thao tác.

Menu header đã cập nhật aria-expanded/inert theo state ngay; LearningUpdate đã hủy cue cũ, giữ control/input mounted và chỉ làm mờ viền trang trí200ms. Các kiểm learningMotion và motionPreference tiếp tục đạt; không thay chúng. CSS giảm chuyển động theo hệ thống/cá nhân, poster/hero/fonts/token, ID/hash và mọi dữ liệu học giữ nguyên. Không rút ngắn đồng loạt thời lượng hoặc thêm animation trang trí mới.

## Căn cứ và kiểm tra

UI UX Pro Max, domain ux:

- `reduced motion animation`: Reduced Motion / All phù hợp với hệ thống và lựa chọn cá nhân.
- `interrupted animation state`: Cancellable State Transitions / Web phù hợp; hủy/đổi motion cũ, đặt trạng thái ngữ nghĩa ngay, không phụ thuộc sự kiện kết thúc animation.

Ponytail Full giữ sửa tại component dùng chung và tái sử dụng FeedbackContext. Không thêm dependency. Sites dùng project và audience hiện có.

368kiểm thử toàn bộ đạt; bốn hồi quy Reveal chạy trên mã cũ đều lỗi, sau sửa đều đạt. Gồm focus + callback muộn, giảm chuyển động/khôi phục/unmount, thiếu/chặn constructor/observe và callback lặp khi hiển thị bình thường. Dùng React test renderer và fixture observer cố tình phát callback sau disconnect; không là browser. Kiểu TypeScript của children trong test đã chỉnh và kiểm lại typecheck/targeted tests; assertion callback lặp được tăng cường sau lượt full suite.

SSR kiểm tám thẻ trang chủ, bảy danh mục, hai cấp học; toàn bộ392trạng thái bài/196phạmvi ôn/4.774đích/12queryG01/532URL không lỗi. Source-integrity bảo vệ toàn bộ app/tài nguyên/phụ thuộc trừ Reveal; nội dung196/340/56/196, baseline0provisional/196in_review và calibrationunverified giữ nguyên.

Môi trường managed không có cua_repl được hỗ trợ. Chưa kiểm browser desktop/375px, dark, cảm nhận thời lượng, đổi preference trực tiếp hoặc phản hồi chạm. Không dùng test/ref fixture để xác nhận các phần này hoặc điền33case QA. U72 sáu phép đo thiết bị thật vẫn chờ28/11; U69 giữ69/69=100% đã được chủ sở hữu nghiệm thu.

## Bước tiếp theo

Tiếp U76 phần V1: Atlat trên màn hình hẹp, tìm/chọn/lớp/chú giải và đường về bài, theo lỗi có căn cứ. Giữ mốc đóng băng30/11, nghiệm thu01–02/12 và bàn giao03/12. Phần source/checks/receipt được lưu trong `evidence/u75-motion-2026-11-24` để tiếp nối nếu phiên kết thúc.

## Phát hành

Site v59 đã phát hành thành công: source `8495faa74d061df759a06b4ecc14191a44682b7d`, deployment `appgdep_6b050d1518288191bb813ed444744f71`. Giữ website và owner-private. Archive66file/65hash build khớp bản dựng từ commit sạch;6tham chiếu index tồn tại. API phiên bản xác nhận source/deployment/filecount. Chưa tải lại archive native và chưa có phép thử animation trong browser. Receipt và bằng chứng được lưu cùng báo cáo; GitHub main đồng bộ mã và hồ sơ sau khi ghi receipt.
