# Kiểm chéo độc lập lớp 7 — 02/12/2026

Phạm vi: đọc toàn bộ 58 câu dẫn dắt, 83 câu ôn, 58 hint, lời giải, 192 keyIdeas và 21 ví dụ của 21 bài; đối chiếu brief, body/summary, ghi chú nguồn và các guard học thuật liên quan trong bank lớp 7. Kiểm cấu trúc tự động không phát hiện lỗi ID/thứ tự, bốn phương án/một đáp án, nguồn hợp lệ, số câu theo độ dài, coverage 58/58 đề mục, ví dụ mỗi bài hoặc trùng prompt/ID. Đối chiếu riêng 14 phép tính: đạt. Không phát hiện sai đáp án toán hoặc mâu thuẫn dữ kiện học thuật chắc chắn trong phạm vi đã rà.

## Issue cần sửa

1. **P2 — Một số nhiễu không đáp ứng yêu cầu “bốn phương án hợp lí” của brief.** Các trường hợp cụ thể:

   - `geo7-b14-sgk-2-entry-v1`, dòng 2825: B “Vĩ độ của dãy núi tự đảo dấu”, C “Độ cao của mọi đỉnh núi trở về bằng không”. Tình huống chỉ đổi hướng gió nên hai phương án này không phải giả thuyết khí hậu có thể cạnh tranh; học sinh loại được mà không cần xét đón/khuất gió. Giữ A, thay B/C bằng ngộ nhận cùng quá trình, chẳng hạn “Sườn đón gió giữ nguyên vì trục núi không đổi” và “Chỉ nhiệt độ đổi, điều kiện gây mưa không đổi”. Tránh lặp nghĩa với D hiện tại.
   - `geo7-b12-review-v1-02`, dòng 2513: C “Vì năm 1961 và 1994 chỉ là hai tên của cùng một năm” vô lí về thời gian. Nên thay bằng nhầm lẫn cụ thể giữa mốc thành lập cộng hoà và mốc bầu cử dân chủ, vẫn giữ đáp án B.
   - `geo7-b15-review-v1-02`, dòng 3216: B “Thêm diện tích rừng ở năm bất kì” không liên quan dữ kiện để tính tốc độ đô thị hoá. Nên thay bằng lựa chọn thống kê còn thiếu mốc so sánh, chẳng hạn “Chỉ thêm tổng dân số Bắc Mỹ của chính năm 2020”, vẫn giữ D.

2. **P3 — Đại từ thiếu đối tượng trong hai nhiễu của `geo7-b10-review-v1-04`, dòng 2050.** Prompt hỏi cách giới thiệu chung nhưng B viết “Gọi nó là toàn bộ di sản châu Phi”, D viết “Đồng nhất nó với kim tự tháp Gi-da của Ai Cập”; chưa nêu “nó” là di sản nào. Vì đáp án A nhắc cả Gi-da và Mê-rô-ê, người đọc không có một đối tượng duy nhất để gán đại từ. Nên gọi rõ tên: B “Chỉ giới thiệu Gi-da và coi đó là toàn bộ di sản châu Phi”; D “Đồng nhất Mê-rô-ê của Kush với kim tự tháp Gi-da”. Giữ đáp án A.

Hai nhóm issue trên là vấn đề biên tập câu hỏi, không phải phát hiện đáp án học thuật sai. Chưa sửa JSON hoặc nguồn.

## Giới hạn và dấu vết

Đây là kiểm chéo nghiên cứu, **chưa phải giáo viên duyệt**; không xác nhận độ khó qua học sinh hoặc hiệu quả học tập. Đã dùng nội dung và nguồn được ghi trong bank, không tra cứu mới toàn bộ SGK in hay tất cả trang ngoài. Không chạy browser, không sửa trạng thái học thuật. Chỉ ghi báo cáo này trong work; không sửa JSON, source/docs, Git hoặc Sites.

- SHA-256 `grade7-inquiry.json` được rà: `4c6e16b9c01184c06640f817b3b1d9745943ed70534b69a4bf8e848b87c8b165`.
- SHA-256 bank lớp 7: `4b0912016484eb087ad6375db9ec8c7f69c285d239ac1466f5853a09f7a40b8f`.
