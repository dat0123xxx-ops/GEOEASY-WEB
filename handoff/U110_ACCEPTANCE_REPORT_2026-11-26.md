# U110 — bộ duyệt pilot và điều kiện chốt mở rộng

26/11/2026, Asia/Saigon (UTC+7). Người dùng yêu cầu “Tiếp tục hoàn thành đến 100% tiếng độ mở rộng”. Đã làm hết phần kiểm/chuẩn bị U110 có thể thực hiện độc lập, song song với phần thiết bị còn thiếu của U109. **Chưa ghi U109 hoặc U110 hoàn tất**: hiện chưa có kết quả 48 dòng thử thiết bị, quyết định duyệt 21 bài hoặc bài làm trước–sau thực tế. Chỉ lệnh tiếp tục không phải là kết quả thử hoặc xác nhận duyệt các bản nội dung cụ thể.

## Phạm vi đã sẵn sàng

| Nội dung | Kết quả có bằng chứng |
| --- | --- |
| Bài pilot | 21/21, đủ các lớp 6–12 |
| Cấu trúc | 51 đề mục, 79 nhánh; ID, thứ tự và tên khớp đặc tả U87 |
| Tự kiểm | 42 câu có đáp án và source ID hợp lệ |
| Hai chế độ đọc | 42 trạng thái SSR; văn bản, đích mục lục và ID nhất quán |
| Mô hình ưu tiên | 4 mô hình, 12 ca khoa học biết trước đạt trên CPU |
| Lập luận | 4 mẫu, rubric bốn tiêu chí; 3 cặp chuyển giao/6 phiếu giả định |
| Hồi quy phần mềm | Bản v73 giữ kết quả 450 kiểm thử/typecheck/build; ba ngân sách mã đạt |
| Nguồn bản phát hành | 94 hash file bản dựng v73 khớp, app source tương đương commit đã phát hành |
| Thiết bị thật U109 | 0/48 dòng có kết quả, giữ Chưa chạy |
| Người duyệt nội dung | 0/21 bài có xác nhận, giữ Chờ duyệt |
| Bằng chứng trước–sau | Chưa có quan sát thực; biểu mẫu chỉ chứa header |

Script `evidence/u110-pilot-acceptance-2026-11-26/audit-pilot.mjs` dùng dữ liệu biên soạn, builder/component thật, công thức và Three object trên CPU. Nó kiểm tên/ID và nội dung cả hai chế độ, không thay CSS, DOM/effect, WebGL, mạng hoặc thao tác thiết bị. Các ca khoa học kiểm ngày đêm/độ nghiêng/bán cầu, lát cắt/lưới phẳng/phóng đại, không tự sinh nước/cân bằng/giữ biến và đổi gió/điều kiện tạo mây/tính lại mẫu. Một ca kế toán 100 = 60 + 10 + 30 được ghi rõ là fixture kế toán, không là hệ số khí hậu.

Không chạy lại toàn bộ 450 kiểm thử hoặc tạo bản Site mới khi app không đổi. Giữ **GEOEASY v73**, source `8b8edba0e921c162856aa8564667d60543aaed87`, và quyền truy cập hiện có. Native get_site/get_site_version vẫn xác nhận v73/source/archive 94 file. Toàn bộ 196 bài/bank, 21 guide/42 câu, renderer, GLB, Storage, baseline và worksheet cũ không đổi; 196 bài vẫn in_review, calibration unverified.

## Gói duyệt cụ thể

- [Bộ duyệt HTML tự chứa](U110_PILOT_REVIEW_2026-11-26.html): 21 bài đầy đủ tóm tắt/chi tiết, điều cần giữ, câu tự kiểm–đáp án, nguồn, giới hạn, liên kết bài/mô hình; thêm rubric và cả sáu phiếu chuyển giao. Có mục lục, bản in, không tải font/ảnh/script ngoài. Kiểm cấu trúc HTML đạt, chưa là quan sát hiển thị trong browser.
- [Phiếu duyệt 21 bài](U110_TEACHER_REVIEW_2026-11-26.csv): gắn mã bài, revision theo cơ chế approval của dự án và SHA-256 đúng snapshot; mọi ô người duyệt/role/ngày/bằng chứng/ghi chú còn trống. Cần phân biệt chấp nhận của chủ dự án với duyệt chuyên môn của giáo viên.
- [Mẫu bằng chứng trước–sau](U110_BEFORE_AFTER_TEMPLATE_2026-11-26.csv): chưa có dữ liệu học sinh. Ghi câu trả lời thật, hai bằng chứng, mức hỗ trợ và phản hồi/người quan sát riêng; không tự chấm câu mở hoặc suy năng lực dài hạn.
- [48 phép thử thiết bị](U109_DEVICE_CHECKS_2026-11-26.csv) và [cách thực hiện](U109_MANUAL_GUIDE_2026-11-26.md): giữ môi trường thực, cache/mạng, số đo, người thử và bằng chứng. Không xoá dữ liệu học để tạo tải lạnh.
- [Trạng thái các điều kiện](evidence/u110-pilot-acceptance-2026-11-26/acceptance-gates.json): phân biệt phần kiểm phần mềm đạt với phần quan sát/duyệt còn thiếu.

Đã đọc lại NASA về mùa, USGS về đồng mức/dòng chảy và WMO về nâng địa hình ngày 26/11; ghi phạm vi nguồn tại `sources.json`. Đây là đối chiếu nguyên lí và giới hạn, chưa là duyệt SGK mới từng trang hoặc giáo viên chấp nhận toàn bộ 21 bài. USGS Topographic Mapping mang nhãn tài liệu lịch sử; chỉ dùng nguyên lí bản đồ/đồng mức, không trích lịch sử công nghệ thành hiện trạng 2026.

## Cách ghi để chốt

1. Người thử điền các dòng U109 đã thực hiện, gắn máy/browser/viewport/mạng/cache/thời gian và bằng chứng. Kết quả một luồng hoặc một thiết bị không được gán sang các dòng khác. Câu hỏi thử Solar trên điện thoại v73 đã gửi trước, còn chờ trả lời; không hỏi lặp hoặc tự điền đạt.
2. Người duyệt đối chiếu bộ HTML với bài đang chạy, ghi mã bài/revision, vai trò, quyết định và điểm cần sửa trong phiếu 21 bài. Đã gửi câu hỏi mới để nhận kết quả duyệt cụ thể. Theo AGENTS, “Cập nhật mốc duyệt khi có căn cứ duyệt cụ thể”; chưa có căn cứ thì không sửa baseline.
3. Với hoạt động chuyển giao, lưu cặp bài trước/sau thực tế và phản hồi có ngữ cảnh. Không dùng lời giải người soạn làm bài làm của trẻ. Phiếu tương tự cấu trúc chưa là độ khó đã chuẩn hoá hoặc chứng minh tác động học tập; không đặt thêm cỡ mẫu nghiên cứu hoặc tự tuyên bố hiệu quả đại trà.
4. Sửa lỗi quan sát được, kiểm lại phần ảnh hưởng, rồi ghi quyết định nghiệm thu cuối cùng đúng bằng chứng và phạm vi được người dùng chấp nhận. Chưa mở thêm 175 bài ngoài pilot hoặc tự tăng số đợt.

Script tạo gói chỉ dùng để chuẩn bị biểu mẫu trống. Nó từ chối chạy đè khi phiếu có dữ liệu người duyệt hoặc quan sát học tập; cần tạo gói phiên bản riêng khi nội dung đổi. Các hồ sơ U87 cũ là snapshot chuẩn bị, không sửa thành kết quả mới.

## Ghi mẫu trước–sau

Mỗi lượt thực dùng cùng record_id cho hai dòng before/after, pair_id theo bảng dưới, site_version73 và snapshot tương ứng. Lưu bài làm thật, mức hỗ trợ quan sát được và nhận xét; chưa chấm thì để điểm trống. UI “Có xem ví dụ/lời giải” tương ứng worked_example; chưa quan sát thì unknown, không tự mặc định none. Không cần tên thật của trẻ; alias là tuỳ chọn.

| pair_id | Nội dung | dataset_snapshot_sha256 |
| --- | --- | --- |
| forest | Lớp 7 · Diện tích cây và rừng tự nhiên | `a623d56c1f0b702bafacab0546c72bb857912d1c7368a340ac04c3aa35c67d6e` |
| trade | Lớp 11 · Thị trường, doanh thu và lợi nhuận | `2755dfaffedaeb37a2f0c1cacd4fc9ec00b535aeb56bef7efb40a01f126a6664` |
| harvest | Lớp 12 · Năng suất, sản lượng và sinh kế | `6f1098f9a23e835c067333c288ac1ea74ef97c32ec65495a856a801097de96e0` |

## Giới hạn công cụ và tiến độ

Đã tìm lại cả tên và mô tả công cụ: chưa có desktop JavaScript/control/viewer. Cloud vẫn running, remote desktop enabled/unknown; đây không phải xác nhận browser bị tắt hoặc setup failed. Không đổi môi trường/bật plugin/chạy browser theo đường thay thế.

[Sites SKILL.md](skill://plugin_connector_1p_689987207de08191979cf68eca2941c6/sites/SKILL.md) quy định: “If `cua_repl.js` is unavailable, skip browser QA”. Vì vậy phần kiểm browser/thiết bị không thể được tự điền từ các kiểm CPU/SSR. [Cloud desktop SKILL.md](skill://plugin_connector_1p_c5b7d5df5d7081918f2c4be5a633ed5d/cloud-desktop/SKILL.md) cũng hướng dẫn tiếp kiểm dự án và báo đúng giới hạn khi công cụ điều khiển không được cung cấp.

Lộ trình vẫn **22/24 = 91,7% theo số bước đã chốt**. U110 đã có bộ duyệt/kiểm kỹ thuật; U109–U110 còn chờ bằng chứng thực tế và quyết định duyệt để ghi 24/24. U69 vẫn đã được chủ sở hữu nghiệm thu, V1/hiệu chuẩn/học thuật theo dõi riêng, mốc bàn giao 03/12/2026 giữ nguyên.
