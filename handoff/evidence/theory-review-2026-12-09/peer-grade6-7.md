# Rà chéo lý thuyết lớp 6–7 — 09/12/2026

Phạm vi: đọc trước/sau và nhóm của 15 node đã sửa trong `grade6-7/edits.json`; đối chiếu với bank hiện tại, cả 15 node đều khớp bản `afterPoints`/`afterGroups`. Không sửa bank hoặc nguồn. Đây là rà chéo nội dung chọn lọc, không phải nghiệm thu giáo viên và không phải đối chiếu mới toàn bộ SGK.

## Phát hiện cần cân nhắc

### 1. Quan hệ chuyển thể trong mây ở geo6-b19, topicIndex 1 — điểm cần sửa về khoa học, đã có từ bản trước

Ý thứ hai sau sửa viết: “Hơi nước là khí không nhìn thấy; **khi ngưng tụ, nước tạo giọt nhỏ hoặc tinh thể băng trong mây**.” Tách câu không làm mất dữ kiện, nhưng giữ lại quan hệ chưa chính xác: ngưng tụ tạo pha lỏng; tinh thể băng còn hình thành bằng các quá trình khác, trong đó có hơi nước chuyển trực tiếp lên tinh thể băng. Vì vậy không nên đặt cả giọt nước và tinh thể băng cùng là sản phẩm của “ngưng tụ”.

Bằng chứng mới đọc: [NOAA — Precipitation](https://www.noaa.gov/jetstream/atmosphere/precipitation), đoạn Bergeron Process: “Water vapor more easily **deposits directly onto ice crystals** rather than coalesces as liquid drops, so the ice crystals grow at the expense of the water droplets.” Truy cập thành công ngày 09/12/2026. URL USGS về condensation trả 403 nên không ghi đã đọc trang đó.

Đề nghị câu ngắn, không tăng mức chi tiết thuật ngữ lớp 6: “Hơi nước là khí không nhìn thấy; khi ngưng tụ tạo các giọt nước nhỏ trong mây. Mây cũng có thể chứa tinh thể băng.” Câu này giữ ý hơi nước không nhìn thấy, ngưng tụ, giọt nước và tinh thể băng, đồng thời không gán chung một cơ chế. Đây là lỗi diễn giải đã có trong `beforePoints[0]`, không phải dữ kiện mới do lượt tách ý gây ra.

### 2. Bóc mòn/vận chuyển ở geo6-b11, topicIndex 0 — khuyến nghị làm rõ sau khi tách

Hai ý độc lập hiện là “Bóc mòn lấy đi vật liệu.” và “Vận chuyển đưa vật liệu đi.” Khi đứng riêng, hai định nghĩa gần như cùng nói một việc; học sinh chưa có dấu hiệu rõ để phân biệt. Không phát hiện mất điều kiện so với trước, nhưng phép tách làm lộ điểm yếu của định nghĩa rút gọn.

Đề nghị: “Bóc mòn lấy vật liệu khỏi vị trí ban đầu.” và “Vận chuyển đưa vật liệu từ nơi này sang nơi khác.” Bằng chứng ngay trong cấu trúc kiến thức đang dùng: phong hoá tại chỗ → lấy vật liệu khỏi vị trí ban đầu → đưa vật liệu sang nơi khác → tích tụ. Catalog đã gắn `g6-nps-surface-u22` cũng ghi phân biệt weathering tại chỗ, erosion có dịch chuyển và deposition tích tụ; đây là làm rõ quan hệ hiện có, không phải đổi chuỗi bắt buộc cho mọi hạt vật liệu.

### 3. Nhóm nội dung Nam Á ở geo7-b07, topicIndex 1, subtopicIndex 3 — tuỳ chọn tổ chức, không phải lỗi kiến thức

Tách “Ở núi cao, nhiệt độ giảm theo độ cao.” khỏi ý thảm thực vật là hợp lí. Tuy nhiên, ý nhiệt độ còn ở cuối nhóm “Sông ngòi, thảm thực vật và núi cao”, trong khi ba ý đầu là nhóm “Địa hình và sự phân hoá khí hậu”. Nếu tiếp tục chỉnh, có thể đưa ý nhiệt độ sau hai ý khí hậu, rồi để sông và thảm thực vật thành nhóm sau. Cách này đặt quan hệ nhiệt–độ cao cạnh các điều kiện phân hoá khí hậu; không cần thêm kiến thức hoặc nhãn. Bản hiện tại không mất điều kiện và không sai thực tế.

## Các kiểm tra trọng điểm đạt

- **Khí áp chuẩn, geo6-b15 T3:** thay “áp suất trung bình khái quát” bằng mốc tham chiếu khí áp chuẩn là đúng. Cache `source-audit/cache/noaa-pressure.txt` dòng 194–195 ghi `1 hPa = 1 millibar` và “The standard pressure at sea-level is 1013.25 in both millibars (mb) and hectopascal (hPa).” Giữ “khoảng 1 013 mb” là làm tròn phù hợp; ý tiếp theo vẫn giữ khí áp thực tế thay đổi và điều kiện so sánh cùng độ cao/cách quy đổi.
- **Động đất, geo6-b12 T1:** giữ đủ bối cảnh trong lớp, hạ thấp người, bảo vệ đầu/cổ, bàn vững gần mình nếu có, bám giữ; không chạy ra ngoài khi đang rung, tránh cửa kính/vật rơi, không dùng thang máy. Tách ý “khi hết rung” giữ đúng trình tự thời gian và phương án nhà trường. Đọc mới [CDC](https://www.cdc.gov/earthquakes/safety/stay-safe-during-an-earthquake.html), các đoạn “DROP… COVER… HOLD ON…” và “DO NOT run outside or to other rooms during an earthquake”; nội dung phù hợp.
- **Ứng phó khí hậu/thiên tai, geo6-b17 T2 S1:** nhóm đầu giữ riêng khái niệm giảm nhẹ, thích ứng và yêu cầu phối hợp; nhóm sau giới hạn hành động học sinh tại trường, giữ nguồn tin chính thức/phương án/không vào vùng nguy hiểm. Không có lẫn “giảm nhẹ biến đổi khí hậu” với giảm thiệt hại của một trận thiên tai.
- **GDP/PPP/giá, geo7-b08 T0 S1–S2:** giữ các điều kiện năm, phạm vi, đơn vị, cơ sở giá; GDP/người khác thu nhập thực nhận; xuất khẩu không cộng trực tiếp vào GDP; giá trị đầu dương; ví dụ tăng 20% là cả khoảng thời gian; chuỗi giá so sánh nhất quán. Việc chuyển nguồn ảnh về phiếu nguồn và tách giá so sánh không làm mất quan hệ.
- **Băng Nam Cực, geo7-b19 T2 S0 và T3:** phân biệt thềm băng/núi băng có nguồn từ đất liền với băng biển do nước biển đóng băng; giữ khác biệt tác động trực tiếp lên mực biển, không viết tuyệt đối bằng không; giữ cả lượng tuyết tích và lượng băng/nước mất; không dùng diện tích thay thể tích và giữ điều kiện cùng mùa/vùng/đại lượng/phương pháp khi xem xu thế.

## Danh sách 15 node đã đọc

Chỉ số `edits.json` dưới đây tính từ 0; T/S là `topicIndex`/`subtopicIndex`, cũng tính từ 0.

| Edit | Node | Kết quả rà chéo |
| --- | --- | --- |
| 1 | geo6-b01 T1 | Cách ghi, kí hiệu và ngoại lệ tại cực được tách đúng; điều kiện/các trị số giữ. |
| 5 | geo6-b11 T0 | Bốn quá trình có nhóm chung và ví dụ nối mạch; đề nghị phân biệt rõ bóc mòn/vận chuyển như mục 2. |
| 6 | geo6-b12 T1 | Trình tự trong/sau rung rõ, điều kiện bảo vệ và phương án trường giữ đủ. |
| 8 | geo6-b15 T0 | Giữ cơ sở không khí khô, theo thể tích, hơi nước biến đổi và vai trò từng thành phần. |
| 9 | geo6-b15 T2 | Hai trục phân loại được giữ; ví dụ vừa lạnh vừa ẩm ở đúng nhóm; điều kiện mưa còn nguyên. |
| 10 | geo6-b15 T4 | Tách tên gió/tốc độ đúng đại lượng; ba gió thường xuyên vẫn có nguồn đai áp, hướng và giới hạn mô hình. |
| 11 | geo6-b15 T3 | Mốc khí áp chuẩn được sửa đúng với NOAA; đơn vị/đai áp/điều kiện so sánh giữ. |
| 12 | geo6-b17 T2 S1 | Phân biệt hai hướng ứng phó với hành động phòng thiên tai của học sinh; nhóm có ý nghĩa. |
| 14 | geo6-b19 T1 | Đường đi/thấm/thời gian lưu/chất lượng nước giữ; cần sửa quan hệ ngưng tụ–tinh thể băng như mục 1. |
| 18 | geo7-b01 T1 S3 | Giữ chuỗi phạm vi/nhiệt ẩm–thảm thực vật; nhãn nhóm giữ phạm vi ôn hoà cho các ý ngắn phía sau. |
| 24 | geo7-b07 T1 S3 | Tách nhiệt theo độ cao khỏi thảm thực vật hợp lí; có gợi ý nhóm tuỳ chọn ở mục 3. |
| 27 | geo7-b08 T0 S1 | Nguồn tư liệu/nhận biết chỉ tiêu được gom đúng; điều kiện tiền tệ và giá vẫn đủ. |
| 28 | geo7-b08 T0 S2 | Công thức/mức tăng/giá so sánh chia nhóm đúng; không đổi tăng cả kì thành tăng mỗi năm. |
| 35 | geo7-b19 T2 S0 | Hai nguồn gốc băng nổi được tách đúng, khí hậu/tích tuyết và sinh vật có nhóm riêng. |
| 36 | geo7-b19 T3 | Kịch bản → tác động → kiểm tra dữ liệu rõ; toàn bộ điều kiện và phân biệt diện tích/thể tích giữ. |

Không sửa tệp lớp 10; SHA256 khi kiểm tra vẫn là `9c14c4a6041ab6768187f3c5735575c9f6823c73471f0084a47d8100669c0122`.
