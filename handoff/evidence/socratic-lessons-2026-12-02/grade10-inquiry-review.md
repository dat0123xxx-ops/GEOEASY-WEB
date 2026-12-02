> Hồ sơ biên tập trước tích hợp. Nội dung hiện hành ở bank tương ứng; kết quả toàn bộ xem inquiry-audit.json và tests.txt.

# Rà soát đề xuất dẫn dắt lớp 10

Ngày rà: 02/12/2026. Đây là **đề xuất biên tập, chưa được giáo viên duyệt**; không sửa trạng thái học thuật, baseline hay website.

## Phạm vi và kết quả

- Đủ **40/40 bài, 102/102 đề mục chính**, giữ chính xác ID và thứ tự bank; không tạo gate riêng cho nhánh a/b/c.
- **238 câu**: 102 dẫn dắt có 102 hint và 136 câu ôn tập. Mỗi câu có 4 lựa chọn, 1 đáp án khai báo, giải thích và sourceIds thực trong bank.
- **343 ý trọng tâm**: 2–4 ý/đề mục; **40 ví dụ**, ít nhất 1/bài. Số tự đặt ghi giả định; dữ liệu SGK giữ mốc và phạm vi.
- Mỗi bài có đúng 3–5 câu ôn theo tổng số từ body của mọi topic/subtopic, không tính vận dụng. Hợp sectionIds của câu ôn phủ 102/102 đề mục; các câu liên hệ thực sự hỏi các mục được gắn.
- Chỉ xuất grade10-inquiry.json và báo cáo này trong thư mục work. Không sửa src, docs, test, Git, Sites hoặc tệp của agent khác.

## Tự rà nội dung

- Đã đọc và rà từng prompt, 4 phương án, đáp án, hint, lời giải và keyIdeas với body/nhánh/nguồn trong bank. Gate dùng so sánh, dự đoán, kiểm quan hệ, phép tính hoặc lựa chọn cách làm; dữ kiện để suy luận có ngay trong câu, không yêu cầu nhớ thống kê của phần còn khóa.
- Đã thay các nhiễu lạc chủ đề bằng nhầm lẫn về mẫu số, đơn vị, phạm vi, cơ chế hoặc điều kiện. Đã sửa những gate ban đầu thiên về gọi tên thuật ngữ; các công thức chưa thể suy trực tiếp được nêu trong tình huống khi cần. Hint thu hẹp hướng suy luận, không chép đáp án hay nêu chữ lựa chọn.
- Câu ôn dùng prompt và dữ kiện/tình huống khác gate; không tái sử dụng nguyên câu từ ngân hàng cũ. Đáp án không cố định một chữ: dẫn dắt {'A': 25, 'B': 28, 'C': 25, 'D': 24}; ôn tập {'A': 34, 'B': 35, 'C': 34, 'D': 33}; toàn bộ {'A': 59, 'B': 63, 'C': 59, 'D': 57}.

## Các điều kiện khoa học được giữ

- Bài 4–7: phân biệt giả thuyết lịch sử và ý bồi tụ; vỏ khác thạch quyển; quyển mềm chủ yếu vẫn rắn; biến chất không phải nóng chảy hoàn toàn; không đồng nhất mọi ranh mảng với động đất kèm núi lửa.
- Bài 5: 66°33′ với mặt phẳng quỹ đạo tương đương 23°27′ với phương vuông góc; trục nghiêng gần giữ hướng cùng chuyển động quanh Mặt Trời giải thích mùa. Giờ UTC có đổi ngày; không áp thêm quy tắc đường chuyển ngày vào phép cộng độ lệch.
- Bài 8: tách động đất và núi lửa, bản đồ/mô hình không dự báo. Hai trường hợp Việt Nam dùng nguồn VAST đúng thời điểm: Kon Plông 28/07/2024 M=5,0 là độ lớn, Hòn Tro 1923 là sự kiện lịch sử.
- Bài 9–16: mô hình giảm nhiệt 0,6°C/100 m có điều kiện; phân biệt khí khô và hơi nước, lưu lượng m³/s và thể tích m³, độ muối ‰ và %, triều theo mốc cao độ chung; nước ngầm thuộc vùng bão hoà. Bảng 13 không ghi kỳ thống kê; ngưỡng 3 263,6 m³/s là trung bình cộng thực hành, mùa cạn qua năm. Đai cao Cáp-ca không áp nguyên ranh cho mọi núi.
- Bài 19–22: giữ dấu sinh–tử–nhập–xuất, mẫu số, ‰/% và điểm phần trăm; cơ cấu tuổi không thay quy định pháp lí. GNI theo đơn vị thường trú và thu nhập sơ cấp ròng; so GDP/GNI phải giữ kỳ, đơn vị, cơ sở giá, không suy phân phối từ bình quân.
- Bài 24–40: sản lượng khác năng suất/diện tích; cơ cấu đủ 4 nhóm lương thực; bán kính tròn theo căn bậc hai, góc = tỉ trọng × 3,6°. Phân biệt MW/MWh, tấn/tấn.km, lượt/người, doanh thu/lợi nhuận, tổng/cường độ, tái tạo/vô hạn; giảm điện chưa tự đo được phát thải hoặc mọi mặt bền vững.

## Kiểm chứng đã chạy

- Python kiểm schema, lớp/bài/section và thứ tự ID; định dạng ID câu; 4 option phân biệt/1 answer; chuỗi bắt buộc; sourceIds hợp lệ và không lặp; 2–4 keyIdeas; hint; ví dụ tối thiểu; count ôn; coverage; trùng ID/prompt chuẩn hoá: **đạt, 0 lỗi**.
- **36 nhóm kiểm tính độc lập** về bản đồ, giờ, nhiệt, nước, dân cư, GDP/GNI, sản lượng, cơ cấu/bán kính, điện, vận tải, thương mại, kho tài nguyên và tổng/cường độ: **đạt**.
- Việc kiểm máy xác nhận tính cấu trúc và phép tính; kết luận mỗi câu có một lựa chọn đúng về nội dung còn dựa trên tự rà biên tập. Chưa có kết quả thử với học sinh hoặc xác nhận độ khó, hiệu quả học tập.
- Không chạy test/build ứng dụng vì không thay mã nguồn hoặc học liệu đang phát hành.

## Dung lượng và coverage từng bài

| Bài | Từ body | Đề mục | Câu ôn | Mục được phủ | Ví dụ |
|---|---:|---:|---:|---:|---:|
| geo10-b01 | 406 | 2 | 3 | 2/2 | 1 |
| geo10-b02 | 613 | 5 | 4 | 5/5 | 1 |
| geo10-b03 | 544 | 2 | 3 | 2/2 | 1 |
| geo10-b04 | 586 | 3 | 3 | 3/3 | 1 |
| geo10-b05 | 742 | 2 | 4 | 2/2 | 1 |
| geo10-b06 | 519 | 2 | 3 | 2/2 | 1 |
| geo10-b07 | 613 | 2 | 4 | 2/2 | 1 |
| geo10-b08 | 273 | 2 | 3 | 2/2 | 1 |
| geo10-b09 | 1644 | 4 | 5 | 4/4 | 1 |
| geo10-b10 | 449 | 2 | 3 | 2/2 | 1 |
| geo10-b11 | 948 | 2 | 4 | 2/2 | 1 |
| geo10-b12 | 962 | 3 | 4 | 3/3 | 1 |
| geo10-b13 | 322 | 2 | 3 | 2/2 | 1 |
| geo10-b14 | 432 | 2 | 3 | 2/2 | 1 |
| geo10-b15 | 505 | 3 | 3 | 3/3 | 1 |
| geo10-b16 | 582 | 3 | 3 | 3/3 | 1 |
| geo10-b17 | 506 | 2 | 3 | 2/2 | 1 |
| geo10-b18 | 661 | 2 | 4 | 2/2 | 1 |
| geo10-b19 | 1090 | 3 | 5 | 3/3 | 1 |
| geo10-b20 | 743 | 2 | 4 | 2/2 | 1 |
| geo10-b21 | 406 | 3 | 3 | 3/3 | 1 |
| geo10-b22 | 472 | 2 | 3 | 2/2 | 1 |
| geo10-b23 | 461 | 3 | 3 | 3/3 | 1 |
| geo10-b24 | 844 | 2 | 4 | 2/2 | 1 |
| geo10-b25 | 711 | 2 | 4 | 2/2 | 1 |
| geo10-b26 | 524 | 2 | 3 | 2/2 | 1 |
| geo10-b27 | 445 | 3 | 3 | 3/3 | 1 |
| geo10-b28 | 524 | 2 | 3 | 2/2 | 1 |
| geo10-b29 | 926 | 5 | 4 | 5/5 | 1 |
| geo10-b30 | 418 | 2 | 3 | 2/2 | 1 |
| geo10-b31 | 410 | 3 | 3 | 3/3 | 1 |
| geo10-b32 | 446 | 2 | 3 | 2/2 | 1 |
| geo10-b33 | 500 | 4 | 3 | 4/4 | 1 |
| geo10-b34 | 782 | 3 | 4 | 3/3 | 1 |
| geo10-b35 | 483 | 3 | 3 | 3/3 | 1 |
| geo10-b36 | 460 | 3 | 3 | 3/3 | 1 |
| geo10-b37 | 762 | 2 | 4 | 2/2 | 1 |
| geo10-b38 | 386 | 2 | 3 | 2/2 | 1 |
| geo10-b39 | 505 | 2 | 3 | 2/2 | 1 |
| geo10-b40 | 494 | 2 | 3 | 2/2 | 1 |

## Căn cứ và vấn đề còn lại

- Căn cứ đã đọc: EDITORIAL_BRIEF.md; AGENTS.md; handoff/CONTENT_RULES.md; START_HERE.md, CURRENT_STATE.md, ROADMAP.md; grade10.json; các guard grade10ReviewedLearning.test.ts, grade10PracticeLearning.test.ts, grade10AdvancedLearning.test.ts và học liệu liên quan.
- Nguồn câu hỏi chủ yếu là các nguồn SGK theo đợt U37–U46 và nguồn chuyên môn có sẵn trong bank, được gắn theo đề mục; riêng sự kiện Việt Nam gắn nguồn VAST tương ứng. Không bổ sung số liệu thời sự hoặc tự cập nhật địa giới.
- SHA-256 bank đối chiếu: `3fa49af20c92f9833a55cd218deeb92a8171158901e7e85474edc108ae31d096`.
- `issues` trong JSON để trống: chưa phát hiện lỗi cấu trúc, phép tính hoặc mâu thuẫn nội dung còn mở sau tự rà. Giới hạn thực tế: đây là đề xuất dựa trên bank và hồ sơ nguồn đã có, chưa đối chiếu mới toàn bộ SGK bên ngoài, chưa được giáo viên duyệt.
