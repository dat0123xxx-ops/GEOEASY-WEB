> Hồ sơ biên tập trước tích hợp. Nội dung hiện hành ở bank tương ứng; kết quả toàn bộ xem inquiry-audit.json và tests.txt.

# Đề xuất dẫn dắt và ôn tập lớp 6 — 02/12/2026

Đã hoàn tất bản đề xuất `grade6-inquiry.json`: 31/31 bài theo bank, 75/75 đề mục chính đúng ID và thứ tự SGK. Mỗi đề mục có một câu dẫn dắt, gợi ý và giải thích; không tạo cổng riêng cho các nhánh a/b/c hoặc phần vận dụng. Câu phải trả lời đúng mới mở kiến thức là yêu cầu thiết kế trong brief; tệp này chỉ cung cấp nội dung, chưa triển khai hành vi giao diện.

## Số lượng

| Hạng mục | Kết quả |
| --- | ---: |
| Bài | 31 |
| Đề mục chính / câu dẫn dắt | 75 |
| Gợi ý | 75 |
| Giải thích sau câu dẫn dắt | 75 |
| Câu ôn tập cuối bài / lời giải | 98 / 98 |
| Tổng câu trắc nghiệm | 173 |
| Ý kiến thức trọng tâm | 198 |
| Ví dụ cụ thể | 31, phủ 31/31 bài |
| Nguồn có ID hợp lệ đã dùng | 48 |
| Đáp án A / B / C / D | 39 / 48 / 42 / 44 |
| Issue biên tập còn mở trong JSON | 0 |

## Đối chiếu và tự rà

Dựa trên body/summary, các nhánh và ghi chú nguồn trong `src/content/grades/grade6.json`, cùng các guard học thuật lớp 6 đã có. Nguồn SGK chính là `g6-reader-h26`; các nguồn hỗ trợ gồm NOAA/NASA/USGS/NPS/CDC/FAO/UN, với vai trò và giới hạn được giữ theo bank. Không tuyên bố đã tra cứu mới toàn bộ nguồn bên ngoài hoặc đối chiếu mới toàn bộ bản SGK in.

Đã rà toàn bộ prompt, bốn lựa chọn, đáp án, hint, explanation và keyIdeas. Các câu dẫn dắt dùng dữ kiện trong tình huống để so sánh, dự đoán, kiểm tra giả thuyết, nhận ra thiếu thông tin hoặc chọn cách làm. Đã thay các nhiễu thiếu liên quan, bổ sung điều kiện cho mô hình chiếu sáng và đọc độ dốc, sửa câu về lớp bên trong để không yêu cầu nhớ kiến thức đang khóa, và sửa cách diễn đạt lượng nước “mỗi sản phẩm” cho khớp phép tính. Không tái dùng nguyên prompt của câu dẫn dắt ở phần ôn.

Giữ rõ: bán kính khác đường kính/diện tích; trục nghiêng và mùa, đổi ngày khi tính giờ; Bắc từ khác Bắc địa lí; mảng gồm vỏ và phần man-ti trên cứng; man-ti chủ yếu rắn, nhân ngoài lỏng–trong rắn; phong hoá khác vận chuyển/bồi tụ; độ cao tuyệt đối khác tương đối; dốc cần khoảng ngang; không khí khô khác hơi nước; gió gọi theo nơi xuất phát; khí hậu khác một sự kiện thời tiết; mẫu số của tỉ lệ nước; 35‰ khác 35%; nguồn nước không mặc nhiên sạch; bảo vệ rừng không bảo đảm hết lũ; mật độ là số trung bình cùng phạm vi; số dân SGK giữ mốc 2018; hiệu quả mỗi sản phẩm khác tổng tài nguyên dùng. Các số tự đặt được ghi giả định; số liệu SGK giữ mốc và phạm vi tương ứng.

## Kiểm tra đã chạy

Script Python đọc trực tiếp bank và tệp đề xuất, kiểm schema và trường bắt buộc, thứ tự/ID bài và section, ID câu mới, bốn phương án A–D khác nhau, một đáp án hợp lệ, chuỗi không rỗng, nguồn tồn tại trong bank, đúng số câu ôn theo `len(body.split())`, hợp sectionIds ôn phủ đủ mọi đề mục, ví dụ mỗi bài, trùng ID/prompt và hint không chép phương án hoặc ghi chữ đáp án. Kết quả: **0 lỗi**. Kiểm riêng 26 phép tính/chuyển đổi liên quan đến đáp án và ví dụ: **đạt**. Rà độ tương đồng prompt dẫn dắt–ôn trong từng bài không có cặp vượt ngưỡng 0,73 ở lượt kiểm.

Bảng dưới ghi n theo tổng body của topic và subtopic, không tính vận dụng. Quy tắc: n < 600 → 3; 600 ≤ n < 1000 → 4; n ≥ 1000 → 5. Bài 4 có n = 600 nên dùng đúng 4 câu.

| Bài | n | Đề mục | Câu ôn | Đề mục được ôn phủ |
| --- | ---: | ---: | ---: | ---: |
| geo6-mo-dau | 390 | 3 | 3 | 3/3 |
| geo6-b01 | 366 | 2 | 3 | 2/2 |
| geo6-b02 | 424 | 3 | 3 | 3/3 |
| geo6-b03 | 409 | 2 | 3 | 2/2 |
| geo6-b04 | 600 | 3 | 4 | 3/3 |
| geo6-b05 | 326 | 2 | 3 | 2/2 |
| geo6-b06 | 357 | 2 | 3 | 2/2 |
| geo6-b07 | 437 | 2 | 3 | 2/2 |
| geo6-b08 | 365 | 2 | 3 | 2/2 |
| geo6-b09 | 326 | 2 | 3 | 2/2 |
| geo6-b10 | 323 | 2 | 3 | 2/2 |
| geo6-b11 | 375 | 2 | 3 | 2/2 |
| geo6-b12 | 267 | 2 | 3 | 2/2 |
| geo6-b13 | 540 | 2 | 3 | 2/2 |
| geo6-b14 | 375 | 2 | 3 | 2/2 |
| geo6-b15 | 821 | 5 | 4 | 5/5 |
| geo6-b16 | 492 | 2 | 3 | 2/2 |
| geo6-b17 | 503 | 3 | 3 | 3/3 |
| geo6-b18 | 391 | 2 | 3 | 2/2 |
| geo6-b19 | 456 | 2 | 3 | 2/2 |
| geo6-b20 | 549 | 3 | 3 | 3/3 |
| geo6-b21 | 623 | 3 | 4 | 3/3 |
| geo6-b22 | 470 | 4 | 3 | 4/4 |
| geo6-b23 | 377 | 2 | 3 | 2/2 |
| geo6-b24 | 330 | 2 | 3 | 2/2 |
| geo6-b25 | 283 | 3 | 3 | 3/3 |
| geo6-b26 | 679 | 2 | 4 | 2/2 |
| geo6-b27 | 384 | 3 | 3 | 3/3 |
| geo6-b28 | 457 | 2 | 3 | 2/2 |
| geo6-b29 | 263 | 2 | 3 | 2/2 |
| geo6-b30 | 675 | 2 | 4 | 2/2 |

## Giới hạn bàn giao

Đây là đề xuất biên tập, **chưa được giáo viên duyệt**, chưa nghiệm thu độ khó trên học sinh và chưa triển khai/thử hành vi khóa–mở trên trình duyệt. Không ghi nhận hiệu quả học tập hoặc mastery. `issues: []` chỉ có nghĩa không còn lỗi biên tập đã xác định trong lượt rà này; không thay cho phê duyệt học thuật. Các bộ câu này cần được đọc cùng các nhánh summary v74 hiện có.

Chỉ ghi tệp đề xuất và báo cáo trong thư mục work; không sửa body, summary, takeaways, headings/subtopics, mục tiêu, nguồn, studyGuide, MCQ/caseStudies/examScopes, trạng thái duyệt hoặc mã ứng dụng; không gọi Git hoặc Sites.

Dấu vết nội dung tại lượt kiểm:

- SHA-256 `grade6-inquiry.json`: `eca8411ec32b3f8b5fdff50af0f3c9d5e211e1f0a431a962e77354f1d64e843a`.
- SHA-256 bank lớp 6 đã đối chiếu: `477ff8456b3808ad5df7224d4e5b53dbf4c2c2db3153835a9d7031357d889122`.
