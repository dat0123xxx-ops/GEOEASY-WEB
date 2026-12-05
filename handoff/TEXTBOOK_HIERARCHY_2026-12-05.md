# Phân cấp học liệu theo sách giáo khoa — 05/12/2026

Theo yêu cầu của người dùng, rà cấu trúc toàn bộ 196 bài/mục theo SGK Kết nối tri thức: Phần/Chương → Bài → đề mục → nhánh. Không áp một kiểu đánh số cho mọi lớp: giữ 1,2 → a,b ở những bài dùng kiểu này; giữ I,II → 1,2 → a,b ở THPT; giữ hoạt động không số, gạch đầu dòng và khung thực hành đúng vai trò.

## Kết quả

- Giữ nguyên 543 mục chính, 645 nhánh hiện có, toàn bộ tên/nhãn/ID/thứ tự trong bank. Phục hồi **89 nhánh sâu tại 34 nhánh cha của 17 bài lớp 10–12**, đã đọc tên nhánh ở ảnh SGK gốc lưu trong workspace. Mục lục mới hiển thị cây lồng nhau; liên kết đến đúng nhánh khi đã mở khóa, chuyển về câu hỏi mục chính khi còn khóa. Khi đọc/cuộn, nhánh đang đọc được nhận diện riêng.
- Bài 25 lớp 11 giữ bốn mục thực hành. Thêm khung báo cáo của trang129 với hai phần, phần2 có a/b/c; đây là mẫu báo cáo trong sách, không phải ba mục kiến thức hay ba câu mở khóa mới.
- Lớp10 phục hồi ba Phần đứng trên13Chương (Bài1 nằm trực tiếp dưới Phần một). Lớp11 tách hai Phần với các khu vực/quốc gia bên trong Phần2. Trang danh mục và đầu bài cùng dùng đường phân cấp. Lớp12 giữ năm Phần; sửa đầy đủ tên Phần4 thành **Địa lí các vùng kinh tế – xã hội** theo mục lục SGK.
- Biên tập12thân nhánh ở10bài để tách câu đang gộp các nội dung khác cấp, bổ sung ngắn gọn các ý có nguồn còn thiếu. Không mất dữ kiện, điều kiện hoặc đơn vị. Câu mở đầu/ôn tập, đáp án, nguồn, mã bài và ngân hàng thi không đổi; projection bảo vệ từng bank khớp mốc5ec505f.
- 981nhóm ý biên tập còn lại được trình bày bằng nhãn in đậm trong thân bài, không đóng giả h3/h4 SGK và không xuất hiện như nhánh sách ở mục lục. Ba nhánh kiến tạo lớp10B6 ghi rõ “So sánh mở rộng”; không tự gán a/b/c. Các hàng bảng/gạch đầu dòng có nguồn giữ nhãn nguyên văn.
- Giọng đọc phát cùng thứ tự đề mục/nhánh với phần học chính; đoạn dẫn nằm trước, đoạn kết nằm sau các nhánh. Nội dung và khung báo cáo còn khóa không được đọc.

## Cách duy trì

`src/content/textbookHierarchy.json` lưu lessonId/topicIndex/subtopicIndex, nhãn nguồn, trang, sourceIds, chữ ký thân bài và các chỉ số ý. `resolveTextbookParts` kiểm chữ ký/biên/không trùng/không rỗng và bảo toàn mỗi ý đúng một lần. Ý không gán ở đầu/cuối giữ vai trò dẫn/kết; từ chối một ý không gán nằm giữa các nhánh vì chưa rõ vị trí. Metadata cũ hoặc lỗi trả về phần đọc gốc, không đưa câu cũ vào bài mới. Test phải bắt metadata lỗi trước phát hành.

Sửa prose của một nhánh đã có metadata cần đồng bộ chữ ký/chỉ số sau khi đối chiếu nguồn. Không dùng readingGroups để sinh nhãn SGK. Không đánh lại số/chữ dựa trên index; giữ cả các ngoại lệ e/g, đ, hoạt động không số và học liệu bổ trợ.

Model fingerprint mới ở `textbookHierarchyLessonFingerprints.json`; fixture các mốc trước vẫn giữ lịch sử. Baseline nghiệm thu không đổi; chỉnh nội dung chỉ đưa revision tương ứng về chờ duyệt, không xóa lịch sử trình duyệt. Không thay 3D/mèo/animation/voice asset/dependencies.

## Kiểm tra và giới hạn

537/537 kiểm thử toàn hệ thống và typecheck đạt. Có kiểm trên toàn196bài cho tên/cấp/đường dẫn, phần khóa/mở, IDs sâu, nhiều tầng mục lục, đúng một aria-current, giữ modifier-click, toàn bộ ý và thứ tự giọng đọc; có guard cho đoạn kết không bị đưa lên đầu. Kiểm tra sau rà mã, build sạch, ngân sách mã và biên nhận phát hành được lưu cùng thư mục evidence khi hoàn tất.

Lớp6–9 dùng hồ sơ ảnh SGK đã đối chiếu từ các đợt trước, kiểm so sánh exactOutline10bài cuối lớp8 và đủ24mục lớp9 không sai khác; không tuyên bố đã mở lại toàn bộ trang SGK6–9 trong phiên này. Tên89nhánh sâu và các cấp lớn THPT được đối chiếu trực tiếp với ảnh nguồn lưu cục bộ; ảnh SGK không đưa vào ứng dụng hoặc gói phát hành.

Chưa có nghiệm thu chuyên môn của giáo viên với bản in đang dùng, kiểm thử trình duyệt/thiết bị thật hoặc xác nhận kết nối Cloudflare. Không tự chốt U109/U110/V1/22of24/hiệu chuẩn. Nguồn GitHub duy nhất vẫn GEOEASY-WEB/main; giữ Site ID và quyền riêng cho chủ sở hữu.

Chi tiết: `handoff/evidence/textbook-hierarchy-2026-12-05/content-audit.json`, hai audit theo lớp, bảng thay đổi prose và QA độc lập trong cùng thư mục.

## Biên nhận phát hành

Sites v91 đã succeeded tại https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site, giữ quyền riêng cho chủ sở hữu. Source c2c56770dc440a5d33371e04877cbe9f4b62e700 khớp phiên bản đã lưu và bản build sạch. GitHub CI47519952100 thành công đầy đủ, kể cả kiểm giọng Việt WASM thật. Build117file, gói119file/31.978.882byte được kiểm hash; cả ba ngân sách mã đạt. Biên nhận và artifact ở thư mục evidence. Sau phát hành chỉ ghi thêm hồ sơ, không phát hành lại vì commit tài liệu.
