# Tinh chỉnh kiến thức trọng tâm và ví dụ — 16/12/2026

Đã đọc phần trọng tâm và ví dụ cùng lý thuyết, nhánh của đủ **196 bài** lớp 6–12. Chỉnh **106 bài**, giữ 90 bài đã phù hợp. Đây là đợt biên tập tiếp theo trên nền v100, không phải nghiệm thu lại toàn bộ kiến thức khoa học hoặc thay đổi phạm vi V1.

## Kết quả

- Chỉnh 60 mảng kiến thức trọng tâm: tách các ý dài, bổ sung nhánh còn thiếu từ chính phần học, làm rõ khái niệm và quan hệ nguyên nhân–kết quả. Mỗi bài giữ 3–6 ý, tối đa 44 từ/ý; tổng 849 ý trọng tâm.
- Viết lại 66 ví dụ và thêm 12 ví dụ ở đề mục còn cần hỗ trợ, tối đa một ví dụ thêm cho mỗi bài. Tổng 208 ví dụ; ví dụ được sửa dài tối đa 60 từ, trình bày tình huống, cách giải thích và kết luận phù hợp dữ kiện.
- Giữ 543 đề mục chính, 645 nhánh, các nhánh SGK sâu và 4.465 ý lý thuyết. Chỉ một câu trong thân bài lớp 11 B29 được làm rõ, đồng bộ body, summary, nhóm đọc và keyIdeas; không đổi số điểm hay chỉ số phân cấp.
- Sáu trường hợp khác chuỗi token số đã được đọc riêng: nhắc lại phép đổi đơn vị/phép trừ hoặc dùng điều kiện đã có trong thân bài. Không thêm thống kê thực tế hay bộ số giả định mới. Giữ số liệu, đơn vị, mốc thời gian và phạm vi các bài tập.

## Những sửa có ý nghĩa học tập

Lớp 7 có thêm trọng tâm về tự nhiên các châu lục, EU, rừng A-ma-dôn và cách lập báo cáo, thay phần chỉ lặp lại lời dẫn. Ví dụ lớp 10 phân biệt dấu hiệu lớp đá cong còn liên tục của uốn nếp; khoảng cách gần giữa nhà máy chưa đủ bảo đảm các khâu phối hợp hiệu quả. Lớp 12 B27 không còn suy xu hướng tăng từ số liệu rừng của một năm; B19 giới hạn nhận xét giảm tỉ trọng vào riêng chế biến–chế tạo.

Hai nhóm lớp 6–8 và 9–10 đã được rà chéo; hai lỗi suy luận cụ thể ở lớp 10 được sửa và kiểm lại. Root đọc toàn bộ thay đổi lớp 11–12, kiểm điều kiện số ở lớp 12 B8, định nghĩa FDI và tách giới hạn so sánh FDI khỏi thước đo ODA. Xem nhật ký trước/sau, căn cứ và phạm vi trong `evidence/content-refinement-v101/`.

## Ba cờ nguồn lớp 11 vẫn mở

Đã lấy trực tiếp bản đọc SGK, năm ảnh trang liên quan và metadata OECD/WB; 12 URL có HTTP200, thời điểm thực tế 16/12/2026, SHA và trích đoạn giới hạn. Không suy metadata hiện hành thành xác nhận số SGK theo nguồn năm 2022.

- B20: tên và cột của Bảng20.3 mâu thuẫn nhãn năm đầu; giữ giới hạn nhận xét định tính, chưa tính tốc độ.
- B25: chưa xác định chính xác thước đo/vintage của bảng FDI/ODA; giữ dữ liệu, không tự gán flow/stock hoặc cam kết/giải ngân.
- B29: giữ tốc độ 0,0% được sách in riêng và chú thích bản đồ lịch sử. Bỏ khẳng định chưa có bằng chứng về cách tính/làm tròn; chưa đủ thuyết minh để đối chiếu với GDP hiện hành.

## Bảo vệ và kiểm tra

Giữ nguyên mọi câu hỏi mở khóa, 757 câu ôn sau bài, 340 MCQ, 56 case, đáp án, gợi ý, giải thích, nguồn trong bank, phạm vi thi và baseline duyệt. UI, giọng đọc, học liệu, địa giới, mô hình 3D, mèo và Storage không đổi. 594 tệp ngoài phạm vi khớp byte. Fixture mới đảo đúng từng thay đổi về v100 rồi chạy tiếp chuỗi kiểm tra lịch sử; không ghi đè các fixture cũ.

**622/622 kiểm thử**, typecheck, build và diff-check đạt; 32 kiểm thử mục tiêu nằm trong bộ 622. Ba ngân sách JS đạt ở bản kiểm cục bộ, tính cả mô-đun mèo tự gắn. Bản dựng sạch, gói phát hành, GitHub CI và trạng thái Sites được bổ sung vào biên nhận sau phát hành; xem `LATEST_RELEASE.json` và evidence.

Chưa thực hiện nghiệm thu giáo viên/học sinh hoặc thiết bị thật. Giữ 196 bài `in_review`, U109/U110, lộ trình 22/24, V1, hiệu chuẩn địa cầu `unverified` và trạng thái chưa xác nhận Cloudflare. Mọi cập nhật GitHub chỉ tới `GEOEASY-WEB/main`; giữ Site hiện có và quyền truy cập.
