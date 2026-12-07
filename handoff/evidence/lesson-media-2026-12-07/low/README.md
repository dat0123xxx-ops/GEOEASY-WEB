# Bổ sung hình cho các bài còn thiếu lớp 6–8

Hoàn thành ngày **07/12/2026**: 19 sơ đồ SVG gốc, tổng **16.542 byte gzip9**, và 30 vị trí cho đúng 30 bài còn thiếu trong inventory của root. Chỉ ghi các tệp `completion/low-*.svg` và hồ sơ cục bộ; không sửa bank, registry chung, cấu trúc SGK hoặc tài nguyên có sẵn.

`manifest.json` chứa `figures` và `placements` theo schema LessonIllustration. Hai vị trí dùng hình mới của nhóm mid: `fill-mid-population-age`, `fill-mid-urban-network`; các ID này đã được xác nhận và đã đọc metadata thực tế để tránh mô tả sai hình. Hình tuổi là ba nhóm tuổi thống kê, không phải tháp tuổi hoặc biểu đồ tỉ trọng.

## Chọn hình theo bài

| Bài | Hình | Mục đích |
| --- | --- | --- |
| 6 Mở đầu | Chọn công cụ địa lí | Phân biệt quan sát, bản đồ và số liệu |
| 6 B01 | Kinh tuyến, vĩ tuyến | Đọc lưới cầu, Xích đạo và hai cực |
| 6 B03 | Tỉ lệ bản đồ | Minh hoạ phép nhân và đổi đơn vị ở ví dụ giả định |
| 6 B05 | Lược đồ trí nhớ | Đọc mốc, chặng đường và hướng ở tuyến giả định |
| 6 B06 | Tám hành tinh | Nhận vị trí thứ ba của Trái Đất; không dùng khoảng cách vẽ như thật |
| 6 B07 | Ngày và đêm | Đối chiếu nửa sáng/nửa tối; không nhập trục nghiêng vào một mô hình chưa biểu diễn |
| 6 B08 | Trục nghiêng và mùa | Hai trục song song, cực Bắc lần lượt ngả về/ngả xa Mặt Trời |
| 6 B09 | La bàn | Phân biệt Bắc từ, quy ước đầu kim và hướng cơ bản |
| 6 B10 | Ba lớp Trái Đất | Đọc vỏ, man-ti, nhân; ghi rõ vỏ phóng dày và man-ti chủ yếu rắn |
| 6 B14 | Đồng mức | Ví dụ đồi với khoảng cao đều100m, nhãn đặt theo từng đường |
| 6 B15 | Không khí khô | Thanh78/21/1% theo thể tích; hơi nước được tách khỏi tổng khô |
| 6 B17 | Giảm nhẹ/thích ứng | Đối chiếu rừng và nhà/hạ tầng phù hợp rủi ro |
| 6 B18 | Biểu đồ khí hậu | 12 tháng giả định với hai trục°C/mm và thang riêng |
| 6 B26 | Mặt cắt đất có sẵn | Gợi ý một đối tượng khảo sát; không giả làm quan sát tại địa phương |
| 6 B29 | Điện gió Bạc Liêu có sẵn | Ví dụ thực ở Việt Nam để đặt câu hỏi sử dụng tài nguyên |
| 6 B30 | Ruộng bậc thang có sẵn | Gợi ý khảo sát quan hệ canh tác–địa hình ở đúng địa điểm ảnh |
| 7 B02 | Nhóm tuổi mid | Cơ sở đọc tuổi; nhận xét châu Âu vẫn phải dựa tỉ trọng/năm thật |
| 7 B03 | Giảm nhẹ/thích ứng | Sơ đồ cơ chế chung, không gán ảnh Việt Nam thành ảnh châu Âu |
| 7 B04 | Tổng/bình quân | A/B giả định minh hoạ tổng lớn hơn nhưng bình quân thấp hơn |
| 7 B10 | Kiến trúc/chữ viết Ai Cập | Phác hoạ hai loại bằng chứng; không giả làm ảnh di tích/bản chép chữ cổ |
| 7 B12 | Công cụ địa lí | Chuẩn bị tư liệu Nam Phi, không giả làm cảnh quan Nam Phi |
| 7 B15 | Mạng đô thị mid | Liên hệ chức năng trước khi đối chiếu các trung tâm Bắc Mỹ thật |
| 7 Chủ đề51 | La bàn | Một công cụ hàng hải, không coi là nguyên nhân duy nhất của phát kiến |
| 7 Chủ đề đô thị | Cảnh đô thị cổ giả định | Liên hệ sản xuất, trao đổi, cư trú và tổ chức xã hội |
| 8 B03 | Khoáng sản–sản phẩm–thu hồi | Dòng thu hồi trở lại sử dụng, không vẽ như tái tạo mỏ khoáng |
| 8 B04 | Độ cao/nhiệt độ | Một chiều phân hoá, không đưa tốc độ giảm nhiệt hoặc đai cao cố định |
| 8 B05 | Biểu đồ khí hậu | Ví dụ giả định, không thay số liệu SGK của trạm thật |
| 8 B08 | Giảm nhẹ/thích ứng | Hai hướng ứng phó có thể phối hợp, không phổ quát hoá một giải pháp |
| 8 B12 | Vịnh Hạ Long có sẵn | Tài nguyên cảnh quan biển Việt Nam, giữ đúng địa điểm ảnh |
| 8 Chủ đề65 | Mốc khoảng cách vùng biển | 12/24/tối đa200hải lí, EEZ bắt đầu ngoài lãnh hải nên chồng lên vùng tiếp giáp |

## Kiểm tra

- XML, `title/desc`, hình tự chứa, không script/foreignObject/href ngoài, font tối thiểu20px, kích thước1000×700: đạt.
- Đúng30lessonId thiếu; sectionId và mọi sourceId thuộc node thật: đạt.
- Render19hình bằng librsvg/cairo: đạt. Đã xem contact sheet19hình, xem PNG native các hình quan trọng (vùng biển, lưới cầu, hệ Mặt Trời, biểu đồ khí hậu, tổng/bình quân) và xem lại contact sheet sau các sửa.
- Sửa sau rà: kinh tuyến/vĩ tuyến có hình học chiếu mặt trước rõ; nhãn đồng mức theo đúng đường; trục nghiêng hai vị trí song song; dòng tái chế quay về sử dụng; nhà nâng nền gắn với chân đỡ; công trình đô thị đặt ngoài dòng sông; vùng đặc quyền kinh tế bao gồm dải tiếp giáp trong cấu hình minh hoạ; phác hoạ chữ cổ được ghi là phác hoạ.
- `qa-report.json` lưu dữ kiện giả định của biểu đồ khí hậu và phép chia tổng/bình quân; `asset-report.json` có SHA256/byte từng hình.

Ảnh/số liệu không được lấy từ kênh video bên ngoài. Tất cả19hình mới là đồ hoạ gốc, biên soạn theo kiến thức và nguồn SGK tại vị trí gắn. Cảnh và dữ kiện giả định có nhãn. Các ảnh thật được tái dùng vẫn giữ nguồn/giấy phép/địa điểm có sẵn.

Chưa có browser/device QA hoặc nghiệm thu giáo viên. Trạng thái `in_review`; việc nhìn thấy sơ đồ không tự chứng nhận toàn bài đã duyệt học thuật.
