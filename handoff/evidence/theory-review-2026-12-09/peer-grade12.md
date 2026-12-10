# Rà chéo mạch lý thuyết lớp 12

Rà chỉ đọc 15/33 mục thay đổi trong `grade12/changes.json`, đối chiếu trước/sau, nhóm đọc, ngữ cảnh bài trong `grade12.json` và hồ sơ nguồn đã ghi. Đọc thêm cache SGK tại đoạn Bài 7 cơ cấu dân số và Bài 28 thế mạnh tự nhiên. Không sửa bank lớp 12 hoặc lớp 11; đây là rà chéo biên tập, không phải nghiệm thu giáo viên hay đối chiếu mới toàn bộ SGK.

Có một chỗ nên khôi phục điều kiện đã bị lược trong bản sau. Mười bốn mục còn lại trong mẫu không thấy mất điều kiện hoặc thay đổi ý nghĩa do tách/sắp ý.

## Vấn đề cụ thể

**P2 — Bài 28, `geo12-b28-sgk2-t2/subtopics/0`, đoạn 1: mất đặc trưng “giàu thuỷ năng” của sông.**

- Trước: “Badan, khí hậu phân hoá, **sông giàu thuỷ năng**, rừng, bô-xít, dầu khí, …”.
- Sau: “… **sông, rừng, bô-xít, dầu khí** tạo thế mạnh lâm nghiệp, năng lượng, khoáng sản; …”.
- Tác động: cách ghép theo ngành đã tốt hơn, nhưng “sông” trở thành danh từ chung, không còn nêu rõ đặc điểm tạo lợi thế thuỷ điện. “Năng lượng” trong cùng cụm cũng có thể được hiểu chỉ gắn dầu khí. Đây là một mất mệnh đề cụ thể so với bản trước.
- Đề xuất: giữ cấu trúc hai đoạn đang có, đổi riêng “sông” thành “sông giàu thuỷ năng”. Đoạn sau sửa có 42 từ, vẫn dưới 45 từ; không đổi số hoặc thứ tự hai nhánh bảo vệ.
- Nguồn: `g12-sgk-u61b`, <https://sgk.olm.vn/thu-vien-so/doc-sach/shs-dia-li-12.4492904859>. Cache `source-audit/cache/sgk12.txt`, Bài 28 II.1 a, nêu một số sông có tiềm năng thuỷ điện lớn và các sông ngắn, dốc có khả năng xây thuỷ điện nhỏ.

## Phạm vi đã đọc

| Node | Kết quả rà |
| --- | --- |
| `geo12-b07-sgk2-t1/subtopics/1` — cơ cấu dân số | Tách dân số vàng và già hoá hợp lí; già hoá được diễn đạt bằng tỉ trọng người cao tuổi tăng, không nhầm với số tuyệt đối. Giữ phân biệt nhóm tuổi với lực lượng lao động và các nhóm chỉ tiêu tuổi/giới tính/dân tộc/học vấn. Câu dân số vàng là đặc trưng khái quát trong ngữ cảnh bảng tuổi, không phải một ngưỡng định lượng mới. |
| `geo12-b07-sgk2-t1/subtopics/2` — phân bố dân cư | Đưa công thức trước số liệu đúng mạch; giữ phạm vi SGK, năm, đơn vị và các nhân tố cùng tác động. |
| `geo12-b08-sgk2-t1` — nguồn lao động | “Trong kì tham chiếu” bổ sung đúng điều kiện thống kê; tách hệ quả so với toàn bộ nhóm tuổi mà không bỏ người thất nghiệp. Không tự bổ sung tiêu chuẩn chi tiết ngoài nguồn. |
| `geo12-b09-sgk2-t1` — đô thị hoá | Câu dẫn tổng hợp từ các biểu hiện sẵn có; ba nhóm đi từ quá trình tới biểu hiện và cách đọc. Giữ trung bình năm, hệ vùng SGK và khác biệt số dân/tỉ lệ. |
| `geo12-b11-sgk2-t1` — ý nghĩa chuyển dịch cơ cấu | Khái niệm đi trước ý nghĩa, đủ ba mặt ngành/thành phần/lãnh thổ; không đồng nhất chuyển dịch với tăng quy mô. |
| `geo12-b11-sgk2-t2` — cơ cấu/tăng trưởng | Giữ cùng chỉ tiêu/năm/hệ giá khi tính tỉ trọng; điểm phần trăm được tách khỏi tăng trưởng thực. Không gán giá so sánh cho cơ cấu hiện hành của bảng. |
| `geo12-b12-sgk2-t3/subtopics/0` — trồng trọt | Công thức và nghĩa năng suất đặt trước ví dụ; giữ diện tích tương ứng, thống nhất đơn vị và phân biệt diện tích gieo trồng/diện tích đất. Các vùng cây và thời kì giữ đủ. |
| `geo12-b13-sgk2-t1/subtopics/0` — lâm nghiệp | Làm rõ hai mẫu số 68,1%/42,0%; giữ mốc, nhánh bảo vệ, giới hạn chất lượng rừng và điều kiện không thay thế tương đương rừng tự nhiên. |
| `geo12-b13-sgk2-t2` — thuỷ sản | Hai bộ phận khai thác/nuôi trồng được tách rõ; yêu cầu chuỗi bảo quản–chế biến–dịch vụ–thị trường và môi trường vẫn áp cho cả hai. |
| `geo12-b17-sgk2-t2` — điện | Phân biệt công suất/điện lượng trước cơ cấu; giữ tiềm năng gió/nắng cùng điều kiện lưới truyền tải/điều tiết, tránh diễn đạt có tiềm năng là đủ phát triển. |
| `geo12-b18-sgk2-t2` — khu công nghệ cao | Chức năng, định hướng và điều kiện không bị đổi thành kết quả đã đạt. Giữ cách nói “bảng giới thiệu” và phân biệt thành lập/vận hành. |
| `geo12-b20-sgk2-t2` — nhân tố dịch vụ | Danh sách được chuyển thành vai trò nhu cầu/cung ứng/vị trí; các điều kiện kinh tế, dân cư, thị trường, hạ tầng, công nghệ, chính sách và tự nhiên vẫn đủ. |
| `geo12-b27-sgk2-t2` — liên kết sản xuất/sinh thái | Tách chuỗi giá trị với đầu nguồn–hạ lưu đúng quan hệ; vai trò giữ đất/điều tiết nước giải thích cụ thể hỗ trợ hạ lưu, không thay phân bố ngành. |
| `geo12-b28-sgk2-t2/subtopics/0` — thế mạnh | Có P2 nêu trên; các nguồn lực kinh tế–xã hội, cấu trúc hai đoạn và quan hệ nguồn lực–ngành khác giữ đủ. |
| `geo12-b31-sgk2-t2/subtopics/0` — tự nhiên Đồng bằng sông Cửu Long | Ghép nguồn lực với nhóm hoạt động rõ hơn; giữ đủ mùa khô, phèn/mặn, nước biển dâng, phụ thuộc thượng nguồn, sạt lở/sụt lún và yêu cầu xét đồng thời nhiều tác động. |

Kiểm tra tự động đọc trên 15 mục: dãy số trước/sau giống nhau theo thứ tự; các nhóm đọc sau thay đổi flatten đúng body; mỗi ý trong mẫu không quá 39 từ. Chưa kiểm tra toàn bộ 33 mục thay đổi, câu hỏi hoặc kết quả dựng bài ở UI/audio.
