# Kiến thức theo từng ý ngắn — 02/12/2026

Theo yêu cầu người dùng, thay cách đọc các ý dài/đoạn văn bằng gạch đầu dòng ngắn cho học sinh. Đã phát hành **v78**, source `a47edf65ff65dd376e49bc9d9e8905d31e20a592`, cùng Site riêng tư hiện hành.

## Kết quả

- **196 bài / 543 đề mục / 645 nhánh nhỏ** trình bày theo ý ngắn ở cả Học chi tiết và Ghi nhớ nhanh. Áp dụng cả mục tiêu, kiến thức trọng tâm toàn bài, vận dụng và ví dụ minh họa. Giữ nguyên thứ tự, tiêu đề và đích mục lục.
- Mỗi ý tối đa **35 từ**, đếm theo khoảng trắng. SSR khi mở đủ các đề mục ghi nhận 5.488 lượt ý ở chế độ nhanh và 10.396 lượt ý ở chế độ chi tiết, gồm các danh sách kiến thức, ví dụ/vận dụng; trung bình khoảng 14,6 và 17,3 từ/ý. Đây là số lượt trình bày trong từng chế độ, không thay số 1.551 ý trọng tâm trong dữ liệu biên soạn.
- Ưu tiên ranh giới câu/vế tự nhiên; 152 câu dài có ranh giới chia ý được rà riêng. Giữ liền tên viết tắt, số thập phân, nhóm số liệu, phần trong ngoặc hoặc dấu trích dẫn. Không cắt ngang tên riêng, công thức hoặc số đo.
- Danh sách HTML ul/li, cách dòng rõ; nhấn mạnh nhãn ngắn trước dấu hai chấm. Giữ Mono/token sáng–tối, không thêm điều khiển hay animation. Dấu gạch đầu dòng vốn có chuyển sang marker của danh sách để không bị lặp.

## Nội dung và tiến độ được giữ

Không tóm bằng cách bỏ thông tin: phép đối chiếu toàn bộ văn bản chứng minh các ý ghép lại vẫn đúng thứ tự từ/chữ, số, đơn vị và điều kiện của nguồn (ngoài chuẩn hoá khoảng trắng/dấu marker trình bày). Giữ nguyên các chữ “giả định”, mốc năm, phạm vi số liệu, nguyên nhân và giới hạn khoa học. Bảy file bank giữ nguyên byte; cả 196 mô hình bài dựng bất đồng bộ và authored revision vẫn khớp fixture v77.

Vì chỉ đổi cách trình bày, **không đổi revision bài hoặc buộc học sinh mở khóa lại**. Giữ 543 câu mở đầu/gợi ý v77, quy tắc đúng mới mở từng đề mục, 757 câu ôn cuối bài, 340 MCQ/56 cụm, mọi key/schema Storage, hai đồng hồ, mô hình/animation, GLB/hiệu chuẩn và baseline. 386 file ứng dụng/tài nguyên cũ khác giữ nguyên.

## Kiểm chứng

**467 kiểm thử, typecheck và production build đạt**; ba test mới kiểm ranh giới khoa học/tên/số, bảo toàn toàn bộ văn bản và danh sách HTML/escaping/marker. Sau cập nhật bộ đọc văn bản SSR để nhận native bullet thay dấu gạch gốc, 14 kiểm thử đích đạt. **784 trạng thái SSR** (196 bài × hai chế độ × khóa/mở) giữ đủ kiến thức/nhánh, mục lục/ID duy nhất và đúng cơ chế khóa; mọi ý kiến thức đã render không quá35từ.

Archive **102 file** đã đối chiếu hash/manifest, SHA256 `a1a61ade4decc97cd6f6f924b3e45dfcf5c8119fb73a11a465b1e39d080e6f3f`. Ba ngân sách mã artifact đạt: lớp6 125.662/135.000 byte gzip9; Atlat171.701/200.000; địa cầu297.846/325.000. Đây không là số đo tải hoặc hiệu quả học tập trên thiết bị thật.

Chưa có thử browser375px/sáng–tối/reader, thiết bị hoặc học sinh thật mới. Tool điều khiển browser không được cung cấp nên không tạo preview hoặc cài browser thay thế. Nội dung mới là phân chia cách đọc từ văn bản hiện hành, không tuyên bố vừa đối chiếu lại toàn bộ bản SGK bên ngoài.

`SHORT_STUDY_POINTS_REVIEW_2026-12-02.html` là bộ đối chiếu trình bày 196 bài với câu hỏi, ý ngắn và nguồn; audit/biên nhận ở `evidence/short-study-points-2026-12-02/`. Giữ bộ duyệt nội dung và phiếu21bài v77 vì nguồn/revision/câu hỏi không đổi; không chuyển một quyết định chưa có thành đã duyệt.

Đợt tinh chỉnh riêng, không thêm số U: U69accepted, U109/U11022/24=91,7% và48ca thiết bị/bằng chứng giáo viên–học sinh còn chờ. Giữ196in_review/calibrationunverified/V1pending và mốc03/12.
