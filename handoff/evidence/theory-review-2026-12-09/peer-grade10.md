# Rà chéo lấy mẫu lý thuyết lớp 10 — 09/12/2026

Đã đọc trước/sau và ngữ cảnh hiện tại của **15 node được sửa** trong `grade10/changes.json`, ưu tiên quá trình tự nhiên, phong hoá/đất, công thức và điều kiện. Đây là rà chéo lấy mẫu nội bộ, không phải nghiệm thu giáo viên hoặc xác nhận toàn bộ lớp10.

**Kết quả: không phát hiện điểm chặn, quan hệ bị mất do tách đoạn hoặc khẳng định mới chưa đủ nguồn trong mẫu này.** Các câu được tách vẫn giữ chủ thể/điều kiện trong cùng ý hoặc ngay ý liền kề và cùng nhóm phù hợp. Không sửa bank8, bank9, bank10 hoặc nguồn. Không rà hai vấn đề cung–cầu/trữ lượng mà root đang xử lí riêng.

Nguồn đối chiếu: catalog/sourceReferences của từng thay đổi, `grade10/source-checks.json` và cache SGK học sinh `source-audit/cache/sgk10.txt`. Đã đọc trực tiếp các đoạn nội/ngoại lực (dòng262–311), đất (485–524), điện lực (1083–1092), tài nguyên (1471–1508) trong cache. URL SGK: https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802. Phong hoá bổ sung được hỗ trợ ở dòng291–293; uốn nếp ở271; định nghĩa đất ở488–493. Các chỗ khác chỉ tách/đặt lại ý đã tồn tại, không có dữ kiện mới cần xác lập.

| Node đã đọc | Kết quả và quan hệ/điều kiện kiểm tra | SourceIds hiện có |
| --- | --- | --- |
| `geo10-b04-sgk-2` | Mô-hô và thạch quyển nay có hai định nghĩa riêng; thành phần vỏ và bề dày vẫn gắn đúng chủ thể. | g10-sgk-u38, g10-earth |
| `geo10-b07-sgk-1/subtopics/1` | Tính liên tục của uốn nếp có SGK trực tiếp; hệ quả khối nâng/hạ vẫn chỉ gắn với đứt gãy. Điều kiện mực biển không đổi không bị tách mất. | g10-sgk-u39 |
| `geo10-b07-sgk-2/subtopics/1` | Ba loại phong hoá bổ sung đúng nội dung SGK Bài7; phong hoá vẫn tại chỗ. Bồi tụ vẫn giữ điều kiện khả năng vận chuyển giảm, câu cuối giữ quan hệ xói mòn–bồi tụ. | g10-sgk-u39, g10-erosion |
| `geo10-b09-sgk-1` | Tách khối không khí khỏi mặt tiếp xúc giữa các khối, vẫn đặt chung một nhóm; không thêm quan hệ khí tượng mới. | g10-sgk-u40, g10-weather |
| `geo10-b09-sgk-3/subtopics/1` | Định nghĩa phơn đứng ngay trước chuỗi vượt núi–lạnh đi–có thể mưa–hạ xuống–nén/nóng. Từ có thể giữ được điều kiện, không khẳng định mọi luồng vượt núi đều mưa. | g10-sgk-u40 |
| `geo10-b09-sgk-4/subtopics/0` | Đưa định nghĩa hội tụ trước ứng dụng, vẫn giữ khi có đủ ẩm và thường thuận lợi; câu đầu còn điều kiện hạt mây lớn đủ mức nên không biến áp thấp thành bảo đảm có mưa. | g10-sgk-u40 |
| `geo10-b11-sgk-2/subtopics/0` | Tách chế độ nước khỏi nguồn cấp nhưng để liền nhau theo hai nhóm rõ. Phụ lưu/chi lưu vẫn kèm đúng tác động; m³/s giữ đúng ở lưu lượng. | g10-sgk-u40, g10-stream |
| `geo10-b12-sgk-2` | Ba dạng chuyển động thành ba định nghĩa song song; ý chúng có thể đồng thời xuất hiện vẫn ngay sau, không mất quan hệ. | g10-sgk-u40, g10-currents, g10-noaa-tides-u40 |
| `geo10-b12-sgk-2/subtopics/2` | Các tác nhân tạo dòng và yếu tố ảnh hưởng đường đi được tách đúng nghĩa; từ có thể vẫn giữ. Không đổi tiêu chí dòng nóng/lạnh hoặc tính đổi mùa. | g10-sgk-u40, g10-currents |
| `geo10-b14-sgk-2` | Đá mẹ và khí hậu thành hai nhân tố đồng cấp, vẫn nằm cùng nhóm với địa hình; không biến khí hậu thành nhân tố duy nhất hay bỏ các nhân tố khác. | g10-sgk-u41, g10-soil, g10-land |
| `geo10-b14-sgk-1` | Định nghĩa đất mới có SGK Bài14 trực tiếp; thành phần, độ phì và đất phát triển ở phần trên vỏ phong hoá vẫn đầy đủ, không đồng nhất toàn vỏ phong hoá với đất. | g10-sgk-u41, g10-soil |
| `geo10-b24-sgk-1/subtopics/1` | Năng suất đứng trước công thức rồi hệ quả. Công thức giữ diện tích thu hoạch, tấn/ha và tấn; kết luận vẫn đòi năng suất tăng đủ lớn, không suy diện tích giảm thì sản lượng phải giảm. | g10-sgk-u43 |
| `geo10-b29-sgk-2` | Hai đại lượng và đơn vị tách rõ, công thức vẫn có điều kiện công suất ổn định và ví dụ giả định 3MW×6giờ=18MWh. Không bỏ giới hạn của lưu trữ. | g10-sgk-u44, g10-eia-storage-u44 |
| `geo10-b31-sgk-2` | Tính biến đổi điện gió/mặt trời vẫn gắn yêu cầu giải pháp hệ thống; tác động đất/nước/vật liệu/sinh cảnh tách thành yêu cầu riêng. Không thêm khẳng định không có phát thải hoặc không có tác động. | g10-sgk-u44, g10-eia-storage-u44 |
| `geo10-b39-sgk-2` | Tách định nghĩa khỏi phân bố và vai trò; điều kiện phục hồi, công nghệ/chi phí và phân biệt tái chế với mỏ tự tái tạo đều giữ. | g10-sgk-u46 |

Kiểm dữ liệu kèm lượt đọc: 15/15 thân node hiện tại khớp phần after trong nhật ký; chuỗi số trong body giữ nguyên trước/sau; nhóm đọc flatten đúng body; tất cả đoạn trong mẫu không quá45 từ. Đây là kiểm riêng mẫu đã đọc, không thay kiểm tích hợp của root.

Không có kiến nghị buộc sửa trong mẫu. Lưu ý diễn giải cần tiếp tục giữ các điều kiện đã có: công suất ổn định khi nhân với thời gian; năng suất tăng đủ lớn khi diện tích giảm; có đủ ẩm và thường thuận lợi trong mưa; định nghĩa phong hoá được trình bày theo mức khái quát SGK.
