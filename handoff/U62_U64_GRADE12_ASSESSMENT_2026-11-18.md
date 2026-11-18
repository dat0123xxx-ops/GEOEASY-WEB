# U62–U64 — lớp 12 và kiểm toán ôn tập, 18/11/2026

Tiếp phần đã lưu từ ngày 17/11, trên nhánh `codex/u62-u64-final-content-review`, từ Site v47. Giữ giao diện Mono/tám poster, logo, route, định dạng dữ liệu lưu, Atlat và 3D. U65 chưa bắt đầu.

## U62–U63: bảy bài cuối lớp 12

| Đợt | Bài | Phạm vi |
| --- | --- | --- |
| U62 | 29–32 | Kinh tế–quốc phòng ở Nam Trung Bộ; Đông Nam Bộ; Đồng bằng sông Cửu Long; báo cáo biến đổi khí hậu |
| U63 | 33–35 | Kinh tế và quốc phòng biển đảo; báo cáo tuyên truyền; địa lí địa phương |

Hoàn thiện bảy bài ở hai chế độ, đủ mục tiêu, body/summary mọi cấp, ghi nhớ, vận dụng và nguồn. Giữ **25 topic ID/thứ tự**, khôi phục **30 nhánh** thực có trong ảnh: B30/B31 mỗi bài 6, B32 có 2, B33 có 12, B35 có 4. Tổng nhánh 6→36. B29/B34 giữ các gạch đầu dòng trong văn bản, không tạo đề mục giả.

Thêm **7 hoạt động evidence**, **4 phiếu bốn trường** ở B29/B32/B34/B35. Tổng đặc tả 189→196; toàn bộ 189 đặc tả cũ giống nguyên bản. B31 đổi đúng triệu tấn/nghìn ha khi tính năng suất; B33 giữ riêng dầu triệu tấn và khí tỉ m³; B34 phân biệt chủ quyền với quyền chủ quyền/quyền tài phán; B35 dùng dân số tổng/diện tích tổng thay trung bình cộng mật độ.

Rà **10 MCQ** liên quan, chỉ lời giải/nguồn. Hai case lớp 12 chỉ thêm nguồn và hợp nhất phần trùng. Giữ đề, phương án, đáp án, dữ kiện, lời giải case, liên kết bài và examScopes. Giữ **44 nguồn cũ**, thêm **4** nguồn. Hai ngoại lệ biên tập U64 được nêu riêng bên dưới.

Đã xem **37 ảnh SGK duy nhất**: tr.3 và 141–176. Phạm vi bài là 141–173; 174–176 dùng kiểm thuật ngữ/ranh giới/thông tin bản chỉnh sửa 2026. Nghiên cứu thực hiện ngày 17/11; tiếp nhận, đối chiếu bổ sung và hoàn thiện ngày 18/11. Không đưa ảnh sách, PDF nghiên cứu hoặc ảnh luật vào ứng dụng. URL/phạm vi đọc trong `evidence/u62-u64/U62-sources.json`, `U63-sources.json`.

Số liệu giữ năm/phạm vi SGK: Đông Nam Bộ 3 đơn vị, Đồng bằng sông Cửu Long 5; không ghép chuỗi tỉnh cũ–mới. Không nhận thông tin sân bay Long Thành hay hướng mở rộng trong sách là hiện trạng vận hành 2026 khi chưa kiểm chứng. Kịch bản khí hậu khác quan trắc; doanh thu lữ hành khác tổng thu/lợi nhuận. Giới hạn EEZ 200 hải lí tính từ đường cơ sở, không cộng 12; thềm lục địa là đáy/lòng đất dưới đáy biển. UNCLOS không tự quyết định mọi tranh chấp chủ quyền đảo.

## U64: kiểm toán ngân hàng và sửa lỗi

Thêm lệnh **`npm run audit:review`**; xuất JSON bằng `npm run audit:review -- --output report.json`. Không thêm phụ thuộc. Kiểm ID, liên kết nguồn/bài, bốn lựa chọn phân biệt, key hợp lệ, cấu trúc case/bảng, câu trùng, độ bao phủ từng bài và pool của 28 phạm vi. Pool yêu cầu **mọi** bài liên kết được chọn; số case liên kết không đồng nghĩa case có thể chọn khi chỉ ôn một bài.

Kết quả: **340 MCQ / 56 case / 224 nhận định**, không có lỗi cấu trúc hoặc câu trùng hệt theo phép chuẩn hoá đã công bố. Hai cặp gần giống là bài toán biên độ nhiệt khác dữ kiện và câu thích ứng khác nguy cơ; không kết luận là câu trùng. Mọi phạm vi gợi ý có cả MCQ và case.

Đã sửa ba vấn đề cụ thể:

1. V47 có **44 câu** mà nhãn lời giải không theo đáp án sau đảo phương án. Bộ định dạng nay nhận “Chọn X:” và “Đáp án X.” ở đầu/giữa/cuối, giữ tên tuyến/tình huống A/B. Chuẩn hoá riêng `g12-b12-q1` từ “ĐápánD là…” thành nhãn rõ, giữ kiến thức/key/nguồn. So sánh v47 với bản sửa trên toàn bộ MCQ, **64 seed mỗi lớp: 44→0 lỗi**. Không đổi thứ tự/ID phương án được lưu hoặc phiên bản dữ liệu lượt làm.
2. `geo10-mid2-case2`, nhận định b, đổi cách viết thành “A là 5… cao hơn mức 4… của B” để tránh hiểu thành chênh lệch 4. Giữ bảng, key `true`, lời giải và các nhận định khác.
3. Đồng bộ `contentIndex.json` với bank: trạng thái chủ đề lớp 8 số 65 đã xác nhận; ngày cập nhật 18/11/2026. Script cập nhật chỉ mục không còn cố định ngày 08/11. Thêm kiểm tra chỉ mục so toàn bộ bank. Baseline duyệt bất biến; dùng fixture lịch sử để thử cơ chế tạm duyệt khi mọi bài hiện tại đã được sửa.

Các giới hạn được ghi nhận, chưa phải lỗi cấu trúc: 52 mục có 1 MCQ, 144 mục có 2; 141 mục liên kết case. Cần thêm 640 câu liên kết nếu đặt mục tiêu tối thiểu 5/mục. Hai MCQ chủ đề đô thị lớp 7 cần chọn bài tùy chỉnh/toàn bộ, chưa nằm trọn một preset. Có dấu hiệu độ dài đáp án đúng và từ tuyệt đối trong phương án nhiễu; đây là tín hiệu biên tập, chưa là kết luận độ khó hay sai key. U64 kiểm toán và sửa lỗi xác định được; chưa mở rộng ngân hàng hàng loạt hoặc đổi phạm vi theo trường.

## Kiểm tra và phát hành

**Typecheck, 311 kiểm thử, guard CSS production và build đạt.** Thêm 11 hồi quy về đề mục/đơn vị/phép tính, nhãn shuffle, kiểm toán và chỉ mục. Render **392 trạng thái bài** cùng **396 thẻ câu hỏi** đạt. Kiểm toán riêng không có thay đổi tệp đầu vào trong khi chạy; chỉ mục không còn sai khác; xem `validation.json`, `source-integrity.json`, `visual-integrity.json`, `label-integrity.json` và hai báo cáo audit.

Tổng vẫn **196 mục / 340 MCQ / 56 case**, nay **196 minh hoạ**. Chuỗi rà soát nội bộ đã đi đủ danh mục; **0 provisional / 196 in_review**, không phải 196 bài đã được giáo viên duyệt. Baseline, giao diện/CSS/phông/poster, route/storage/logic chấm điểm và camera/trục/zoom/GLB/phụ thuộc giữ nguyên. Thay đổi ôn tập chỉ sửa cách hiện nhãn lời giải và câu chữ so sánh đã nêu.

Chưa nghiệm thu trực tiếp trình duyệt 375 px/máy tính, computed CSS, sự kiện/bàn phím/focus, giữ phiếu hoặc WebGL vì không có bộ điều khiển trình duyệt được hỗ trợ. SSR và kiểm thử không thay nghiệm thu học thuật. Phần làm đề có giờ/khôi phục/tự nộp theo kế hoạch thuộc U65, chưa tuyên bố đã nghiệm thu.

Đã phát hành **Site v48**, trạng thái `succeeded`, cùng [web thử](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/lop/12), giữ quyền riêng cho chủ sở hữu. Source `9cd7b3a4b2bb87b3d2611e83d9f8f92980bf2623`, deployment `appgdep_6afd0075a30c8191823b233f52737323`; saved version/source/deployment và archive59file đã xác minh. Build archive SHA256 `d69d763535617a0a599bf6803b91d0771f5b7db15c2fbbb7dda517b3ee1f2fc4`; Sites canonical archive content hash `sha256:3cd26809d86ba8632f6ea385fe27e7d07a3d232fc669a43a008fc64d6923db3b` (định dạng đóng gói khác nhau). Xem `evidence/u62-u64/publication.json`. Commit hậu phát hành chỉ ghi hồ sơ; nguồn đang chạy là SHA trên.

Đã phát hành đủ U62–U64: **64/69 đợt = 92,8%**; giai đoạn 8 hoàn tất **8/8**, giai đoạn 9 có **1/3**. Lớp 12 qua rà soát nội bộ **35/35**, toàn danh mục **196/196**; phần trăm này không đo thời gian hoặc chất lượng nghiệm thu. Tiếp **U65 — nghiệm thu làm đề có giờ, khôi phục, tự nộp, kết quả và lịch sử**.
