# Lớp 12 — đề mục SGK sâu, 05/12/2026

Đã lập `grade12-inventory.json`: **20 nhánh mẹ, 43 đề mục a/b/c/d, thuộc 9 bài**. Chỉ số topic/subtopic/point đều bắt đầu từ 0; điểm là các đoạn của body sau sửa, tách bằng dòng trắng. 63/68 điểm được gắn với đề mục con; 5 ý chung vẫn thuộc nhánh mẹ, mỗi điểm chỉ xuất hiện một lần.

## Nguồn và phạm vi thực sự đã đọc

Dùng SGK học sinh Địa lí 12 Kết nối tri thức, bản điện tử cập nhật 2026, reader `https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859`. Tệp `/workspace/work/u56-u58/reader-text.txt` chứa văn bản toàn sách: tìm các dòng bắt đầu a)–e) thu được 43 nhãn. **Từng nhãn trong inventory đã được đối chiếu trực tiếp với ảnh trang trong phiên này**, theo bảng dưới. Không suy rằng mọi ảnh toàn sách đã được xem lại. Các bài khác không có thêm ứng viên chữ cái trong văn bản cache; không tự biến gạch đầu dòng, bảng, hoặc tiêu đề readingGroups thành đề mục chữ cái.

| Bài | Nhánh mẹ | Số nhãn | Ảnh trực tiếp xác nhận | Source ID |
| --- | --- | ---: | --- | --- |
| 12 | I.1, I.2 | 4 | `/workspace/work/u56-u58/U58-p051.png`, `U58-p052.png` | g12-sgk-u58 |
| 13 | I.1, II.1 | 4 | `U58-p059.png`, `U58-p060.png`, `U58-p063.png` cùng thư mục | g12-sgk-u58 |
| 22 | II.2 | 2 | `/workspace/work/u59-u61/U60-pages/p099.png` | g12-sgk-u60 |
| 24 | II.1–4 | 8 | `/workspace/work/u59-u61/U61A-p104.png`–`U61A-p108.png` | g12-sgk-u61a |
| 25 | II.1–2, III.2 | 8 | `/workspace/work/u59-u61/U61A-p111.png`–`U61A-p113.png`, `U61A-p115.png`–`U61A-p117.png` | g12-sgk-u61a |
| 27 | II.1–2 | 5 | `/workspace/work/u59-u61/U61B-pages/p120.png`, `p122.png`, `p124.png`, `p126.png` | g12-sgk-u61b |
| 28 | II.1 | 2 | `/workspace/work/u59-u61/U61B-pages/p130.png`, `p132.png` | g12-sgk-u61b |
| 30 | II.1–2 | 4 | `/workspace/work/u62-u64/U62-p143.png`–`U62-p145.png` | g12-sgk-u62 |
| 31 | II.1–2, III.2 | 6 | `/workspace/work/u62-u64/U62-p154.png`, `U62-p156.png`, `U62-p157.png`, `U62-p159.png` | g12-sgk-u62 |

Bài 31 II.2 thật có **a) Lí do phải sử dụng hợp lí tự nhiên** và **b) Hướng sử dụng hợp lí tự nhiên**, cùng tr.156. Bài 31 III.2 thật có **a) Sản xuất lương thực**, **b) Sản xuất thực phẩm**; không đặt a) Lúa/b) Thuỷ sản. Bài 25 III.2 có thứ tự giao thông → thương mại → du lịch → các dịch vụ khác. Bài 28 II.1 dùng a) Điều kiện tự nhiên và tài nguyên thiên nhiên/b) Điều kiện kinh tế – xã hội; nhánh II.2 Hạn chế không tự chia thành a/b.

## Ba phần văn bản được chỉnh

Chỉ sửa `src/content/grades/grade12.json`, ở body/summary và readingGroups của ba subtopic dưới đây. Không sửa ID, tên bài/mục, sourceIds, main topic body, inquiry, mọi câu hỏi/đáp án hoặc ngân hàng thi. Bản before/after đầy đủ ở `grade12-prose-changes.json`.

- B24 II.2: tách điều kiện tạo thuỷ năng với ba nhà máy Sơn La, Hoà Bình, Lai Châu để gắn đúng a) Thế mạnh và b) Khai thác thế mạnh. Giữ điều kiện về tưới, hạ du, tái định cư, rừng, an toàn hồ.
- B25 III.2: tách đoạn chứa đồng thời giao thông/thương mại/tài chính. Giữ 44,7% GRDP năm 2024, mọi loại dịch vụ cũ, vai trò Hà Nội/Hải Phòng, yêu cầu kết nối và bảo tồn du lịch. Xoá hai readingGroups biên tập đã lệch với đoạn mới.
- B31 II.2: thêm một ý ngắn từ tr.156 để nhánh a) có lí do; giữ nguyên ba ý hướng sử dụng cho b). Câu mới giải thích phát huy thế mạnh của vùng trọng điểm lương thực–thực phẩm đồng thời thích ứng với phèn, mặn, khô hạn, nguồn nước và khí hậu.

Mọi ý mới tối đa 38 từ. Hai phần không có readingGroups trước đó vẫn dùng prose. Không tự thêm nhãn SGK vào readingGroups; metadata phân cấp chính thức được bàn giao riêng cho root tích hợp.

## Kiểm tra

17/17 kiểm thử Node của ba tệp grade12OpeningLearning/grade12IndustryRegionsLearning/grade12ClosingLearning đạt. Guard dữ liệu xác nhận 20 parent/43 child đều không rỗng, chỉ số hợp lệ/không lặp, sourceIds tồn tại, mỗi ý trong các parent ≤45 từ, readingGroups cả lớp flatten đúng. So sánh JSON với HEAD sau khi che ba subtopic chứng minh toàn bộ phần còn lại giống hệt. Chi tiết `grade12-validation.json`.

Chưa kiểm trình duyệt, chưa nghiệm thu giáo viên; không full suite, typecheck/build, commit hoặc publish trong tác vụ con.
