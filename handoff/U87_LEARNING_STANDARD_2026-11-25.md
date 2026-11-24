# U87 — chuẩn học liệu ngắn và ma trận mô hình

Ngày 25/11/2026, Asia/Bangkok. Người dùng đồng ý bắt đầu: “v thì tiến hành thôi”. Đã hoàn thành **U87 ở phạm vi chuẩn bị**: mẫu biên soạn, ma trận bài học, đặc tả mô hình và tiêu chí đánh giá bài làm. U87 dùng kết quả tự động/hồ sơ đã hoàn thành của U86 và triển khai song song với phần nghiệm thu V1 còn chờ. Tính năng U88 trở đi giữ mốc sau nghiệm thu V1 theo kế hoạch hiện tại; không tự xác nhận U86 hoặc V1 hoàn tất.

Web vẫn v62, source `eff7049da4a3154916ea15275b4aebd1ab2f1813`. Nguồn dùng chuẩn bị ở repository commit `bf8ca7876c09bf6719125a188b2d3cb6ff067f59`. Không sửa ứng dụng, bank, schema Storage, baseline duyệt, GLB hoặc calibration. 381 kiểm thử ứng dụng vẫn là kết quả đã chạy của bản v62, không chạy lại khi đầu vào ứng dụng không đổi.

## Đầu ra đã có thể dùng

| Đầu ra | Số lượng và nội dung |
| --- | --- |
| Brief bài học | **21 bài**, đủ lớp 6–12; từng bài có mục tiêu, điều kiện cần giữ, nguồn hiện có, mô hình liên quan và câu tự kiểm |
| Ánh xạ đề mục | **51 đề mục + 79 nhánh**, giữ ID/anchor và tên theo mã hiện tại |
| Câu tự kiểm | **42 câu**, mỗi bài một câu nhớ lại và một câu vận dụng, kèm kỳ vọng đáp án cho người soạn |
| Đặc tả mô hình | **4 bản**, có đầu vào, đầu ra, biến giữ nguyên, giả định, nguồn độc lập, bản 2D và **12 ca đối chiếu khoa học được định nghĩa** |
| Mẫu hoạt động suy luận | **4 mẫu**, có dữ kiện, câu hỏi, bằng chứng mới, trường trả lời và hướng dẫn đánh giá |
| Rubric bài làm | **4 tiêu chí**, mỗi tiêu chí 0–2; mức hỗ trợ được ghi riêng |
| Nguồn trong bank | **49 bản ghi nguồn** liên quan được ánh xạ theo khối và source ID hiện có |

Tệp chính: [đặc tả có cấu trúc](learning/U87_LEARNING_CONTRACT_2026-11-25.json), [ma trận CSV](U87_PILOT_MATRIX_2026-11-25.csv). Ma trận CSV có BOM UTF-8 để dễ mở bằng Excel. Các bản ghi nguồn và hash phiên bản bài giúp đợt sau phát hiện thay đổi; đây là đối chiếu với nguồn dự án hiện có, không phải phê duyệt học thuật mới.

## Chuẩn biên soạn được chốt cho U88+

1. Phần tổng quan có 3–5 ý cốt lõi từ kiến thức và takeaways hiện có. Từng đề mục và nhánh vẫn có tóm tắt tương ứng; trọng tâm mô hình không thay nội dung toàn bài.
2. Mỗi tóm tắt giữ điều kiện, phạm vi, quan hệ nhân quả, đơn vị và năm cần thiết. Mục tiêu 1–2 câu được nới khi cần giữ ý chính; không cắt chữ theo hạn mức khiến kiến thức sai.
3. Thêm một điểm hay nhầm và hai câu tự kiểm đã soạn trong brief. Kỳ vọng đáp án dành cho biên soạn/giáo viên, không tự hiện trước khi học sinh thử giải thích trong tính năng tương lai.
4. Bài thực hành giữ nhiệm vụ, dữ kiện, bước thực hiện và tiêu chí kiểm báo cáo; không ép thành học thuộc hoặc câu bốn lựa chọn.
5. Khi mở mô hình, phải có câu hỏi cần trả lời, dữ kiện đọc được và đường về đúng bài/đề mục. Trạng thái mô hình và bảng số phải đồng bộ.
6. Gợi ý theo nhu cầu trong luyện tập; đề thi giữ quy tắc hiện có. Câu trả lời mở dùng rubric tự kiểm hoặc giáo viên; U87 chưa thêm dịch vụ AI chấm tự động, backend hoặc lưu câu trả lời mở.

## Bốn đặc tả mô hình

| Mô hình | Kịch bản chuẩn bị | Điều kiện quan trọng | Phương án 2D |
| --- | --- | --- | --- |
| Trái Đất–Mặt Trời | Tự quay, vùng sáng/tối; đổi mốc quỹ đạo và so hai bán cầu | Giữ hướng trục; phân biệt góc 23,5° và 66,5° theo mốc đo, giờ mô hình và giờ khu vực; ghi giả định quỹ đạo tròn của phép thử | Mốc, trục, bảng và bước đơn đọc được |
| Địa hình–đồng mức | Cùng dữ liệu cao độ cho bề mặt, đồng mức, lát cắt A–B | Cùng đơn vị/thang đo; phóng đại cao không đổi dữ liệu; có ca lưới phẳng và ca biết trước | Lược đồ, mốc chọn bằng nút, bảng và lát cắt |
| Lưu vực sông | So cặp mặt phủ/độ ẩm với cùng đầu vào mưa | Nêu ranh giới tính toán; không trừ nước thấm hai lần; giữ cân bằng lượng nước và ghi rõ dữ kiện giả định | Sơ đồ dòng chảy và bảng A/B có nhãn |
| Gió vượt núi | Đổi hướng gió, nguồn ẩm và quan sát từng bước | Sườn đón/khuất đổi theo gió; khí đi lên chưa tự bảo đảm có mưa; chưa áp dụng một suất giảm nhiệt cố định cho mọi trạng thái | Mặt cắt, mũi tên có nhãn và bảng trạng thái |

Mười hai ca khoa học là **đặc tả cần chạy khi làm mô hình**, chưa phải 12 phép thử renderer đã đạt. Các nguồn NASA, USGS và WMO hỗ trợ cơ chế; thông số định lượng và mô hình cụ thể còn cần đối chiếu khi hiện thực. Bảng do chính mô hình sinh chỉ kiểm sự nhất quán trong giả định của mô hình; khái quát ra thực tế cần bằng chứng độc lập.

## Bốn mẫu hoạt động đã soạn

| Mẫu | Dữ kiện và nhiệm vụ cụ thể | Điểm cần thấy trong lời giải |
| --- | --- | --- |
| Dự đoán–thử–giải thích | Hai mốc khoảng tháng 6/tháng 12, giữ độ nghiêng và hai vĩ độ ôn hòa đối xứng | Nêu biến giữ nguyên, đọc bằng chứng, giải thích đổi vai của hai bán cầu và giới hạn của mô hình |
| Thám tử dữ liệu | Tổng giả định 100→200, tỉ trọng ngành 30%→20% | Giá trị 30→40; giảm 10 điểm phần trăm không chứng minh giá trị giảm; chưa có hệ giá để kết luận tăng trưởng thực |
| Hội đồng phương án | Ngân sách 10; A giá 8 giữ 30 m³, B giá 5 giữ 20 m³, đều là giả định | Mục tiêu giữ nhiều nước chọn A; yêu cầu giữ ít nhất 20 và còn ít nhất 4 đơn vị chọn B; viện dẫn tiêu chí và đánh đổi |
| Bàn kiểm nguồn | A năm 2020 có 100.000 người/100 km²; B năm 2024 có 200.000 người/400 km², đều là thẻ giả định | Tính đúng từng thẻ, kiểm mẫu số, chưa xếp hạng hiện trạng cùng năm; cần cùng kỳ và địa giới tương thích |

Mỗi mẫu có lời nhắc đưa thêm bằng chứng để học sinh giữ, giới hạn hoặc sửa kết luận. Các thẻ giả định không gán cho cơ quan có thật. Câu hỏi tự kiểm của 21 bài chỉ nằm trong tài liệu chuẩn bị, chưa thêm vào ngân hàng 340 MCQ/56 cụm.

## Rubric và mức hỗ trợ

| Tiêu chí | Nội dung đánh giá |
| --- | --- |
| Kết luận và phạm vi | Kết luận phù hợp với điều kiện và dữ kiện được cho |
| Bằng chứng | Dẫn đúng dữ kiện; đọc đơn vị, năm và nguồn khi có |
| Giải thích và giới hạn | Nối bằng chứng với kết luận; nêu giả định hoặc dữ kiện thiếu |
| Thông tin trái chiều | Giải thích vì sao giữ, giới hạn hoặc sửa kết luận sau dữ kiện mới |

Mỗi tiêu chí: **0** chưa thể hiện hoặc sai; **1** đã thể hiện một phần; **2** đầy đủ, phù hợp tình huống. Tổng tối đa 8 điểm cho một bài làm được quan sát. Mức hỗ trợ ghi riêng là tự làm, gợi ý, lời giải mẫu hoặc chưa biết; không suy tự làm từ câu trả lời đúng. Đây là chuẩn đánh giá bài làm, chưa có kết quả thực nghiệm về hiệu quả học tập trên GEOEASY.

## Tương tác và phong cách

Đã đọc UI UX Pro Max và tra đúng hai vấn đề: `Dragging Movements` và `Reduced Motion`. Các quyết định áp dụng vào đặc tả: có cách dùng nút/chạm chọn và bàn phím thay kéo, dừng/phát và bước đơn, dữ liệu vẫn đọc được khi giảm chuyển động. Giữ token tại `src/styles/theme.css`, Mono, phông/logo và vùng chạm chuẩn 44 px. Bản 2D/văn bản dùng cùng trạng thái, không chỉ là ảnh minh họa thiếu thông tin.

## Kiểm tra U87 và công việc tiếp

Đối chiếu ID bài, đề mục và nhánh bằng chính `getLessonDetailContent` và `getLessonSubsections` của dự án. Kiểm nguồn trong bank, hash phiên bản 21 bài, số câu tự kiểm, tham chiếu mô hình/hoạt động, dữ kiện và phép tính ví dụ. Kết quả có trong `evidence/u87-learning-standard-2026-11-25/validation.json`. Không chạy lại 381 kiểm thử hoặc dựng web vì chỉ thay tài liệu/đặc tả ngoài runtime.

**U87 hoàn thành phần chuẩn bị: 1/24 đợt của lộ trình mới = 4,2% theo số đợt; 0 tính năng mở rộng đã phát hành.** Đây không phải phần trăm khối lượng hoặc nghiệm thu V1. Chuỗi cũ vẫn 69/69 = 100%. Worksheet V1 giữ Q28 Đang kiểm, 32 ca chưa bắt đầu và sáu phép đo thiết bị chờ; 196 bài vẫn in_review, calibration unverified.

Bước nội dung tiếp theo là **U88 — ba bài `geo6-b07`, `geo6-b08`, `geo10-b05`**, đã có brief, 6 câu tự kiểm, nguồn và đủ anchor. U89–U90 dùng đặc tả Trái Đất–Mặt Trời; U91 dùng mẫu điều tra đã soạn. Giữ nghiệm thu V1, lịch 28/11–03/12 và thời điểm triển khai tính năng sau V1 theo kế hoạch hiện tại.
