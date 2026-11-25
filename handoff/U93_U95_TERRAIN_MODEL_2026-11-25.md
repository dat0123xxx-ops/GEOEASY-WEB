# U93–U95 — Địa hình, đồng mức, lát cắt và lập luận

25/11/2026, Asia/Bangkok. Người dùng giao trực tiếp “tiến hành U93,94,95”. Triển khai ba đợt ngay theo yêu cầu này, giữ mốc V1 03/12 và các nghiệm thu đang chờ. Đã phát hành Site v67 thành công, source `74689bb70d0a963cfb9fc3862767119d12c78106`, cùng địa chỉ và owner-private. Metadata ở `LATEST_RELEASE.json` và evidence/publication.json.

| Đợt | Kết quả trên ứng dụng |
| --- | --- |
| U93 | Cảnh Three.js và bản đồ 2D từ cùng lưới cao độ; ba mẫu đồi/dải cao/mặt phẳng, đồng mức50/100/200m, góc nhìn trên/nghiêng, xoay/zoom bằng nút và phím; phóng đại chiều cao1–3× ghi rõ. |
| U94 | Chọn hai mốc A–B trên lưới, so tuyến thẳng và tuyến qua rìa phía nam. Lát cắt, bảng điểm cự li/cao độ và bốn chỉ tiêu tuyến cùng một nguồn; A=B có thông báo, không so tuyến vô nghĩa. |
| U95 | Chọn mục tiêu cự li ngang hoặc dốc lớn nhất; chọn tuyến, viện dẫn hai dữ kiện khác nhau rồi viết giải thích, phản biện và thông tin còn thiếu. Chỉ mở rubric sau khi tự làm; không tự chấm câu mở hoặc khóa một tuyến đúng cho mọi mục tiêu. |

Đường dẫn mới `/mo-hinh-3d/dia-hinh`; mở từ Thư viện 3D hoặc mục Em thử giải thích trong L6B14/L7B5/L8B2. `from` chỉ nhận ba mã này và quay về đúng bài/`#section-self-check`. Liên kết minh họa nội bài và bản đồ châu Á của U92 vẫn giữ. Thư viện có7 mô hình/28 bài liên kết, thêm nhóm Địa hình & bản đồ;26 liên kết mô-đun cũ và ba guide Mặt Trời giữ nguyên. Điều hướng nhẹ tách khỏi dữ liệu cao độ/renderer, không nạp cảnh Three.js cho ảnh xem trước thư viện.

## Một nguồn dữ liệu, các cách biểu diễn

Mỗi mẫu là lưới7×7 cách100m; X hướng đông và Y hướng bắc theo quy ước. Cao độ theo mốc giả định, không phải dữ liệu của địa điểm thực. Mỗi ô chia hai tam giác cùng đường chéo. Nội suy trên đúng các mặt tam giác này, không dùng một mặt bilinear khác với hình3D.

Đồng mức được cắt trên tam giác, xử lý cạnh/đỉnh trùng mức, bỏ đoạn bằng0 và cạnh lặp. Mặt phẳng đúng một cao độ không có đường đồng mức duy nhất nên không vẽ các đường giả. Bản đồ2D dùng cùng tỉ lệ X/Y; nhãn mức có mét. Màu gắn dữ liệu, không đổi vì phóng đại. Các nét/ghim3D được nhấc nhẹ khỏi bề mặt để dễ thấy, không tham gia số đo.

Lát cắt chia tuyến tại đường lưới và đường chéo tam giác, vì vậy từng đoạn nằm trên một mặt phẳng dữ liệu. Cự li ngang tính từ X/Y; dài trên bề mặt cộng các đoạn nghiêng; tổng đi lên chỉ cộng chênh cao dương; dốc lớn nhất lấy max(|chênh cao|/cự li ngang×100%). Không suy các số này từ góc hoặc chiều dài nét vẽ trên màn hình. Trục ngang/đứng của hình lát cắt có thang riêng, đã ghi rõ; bảng hiển thị tối đa một chữ số thập phân.

Nguyên lí đối chiếu [USGS — What is a topographic map?](https://www.usgs.gov/faqs/what-a-topographic-map), đã đọc trong phiên U92 ngày25/11. Dữ liệu mới do GEOEASY đặt để học, không sao chép DEM hoặc ảnh. Các ca số/plane biết trước dưới đây kiểm riêng tính toán; không chỉ đối chiếu hình với chính hàm sinh hình.

## Kiểm chứng

- 411/411 kiểm thử, typecheck đạt;11 test mới. Có ca lưới3×3 theo hợp đồng U87:200→400→200m ở cự li0→100→200m; mặt phẳng giải tích h=100+0,5x+0,2y; mặt phẳng ngang; mẫu yên ngựa; và tuyến cắt đường chéo với cao độ0→50→0 thay vì làm trơn sai.
- Mẫu đồi mặc định: tuyến thẳng có cự li ngang600m, dài trên bề mặt848,528m, đi lên300m, dốc lớn nhất100%; tuyến phía nam ngang1200m, dốc0%. Đây là dữ liệu giả định của mẫu, không phải đánh giá tuyến thực tế.
- Vị trí vertex Three.js khớp cao độ nguồn trong sai số Float32 dưới0,0001m; phóng đại làm đổi transform hiển thị, không đổi số đo tuyến. Contour endpoints và điểm giữa khớp phương trình mặt phẳng độc lập.
- React/Three CPU fixture kiểm fallback2D giữ lựa chọn, nút/phím zoom, tạo renderer lỗi, context-loss callback, thay dữ liệu và bỏ callback resize cũ. Canvas/listener/observer/geometry/material/renderer được dọn đúng một lần. Một lỗi thứ tự cập nhật vector zoom được phát hiện trong kiểm bản mới và sửa trước phát hành; log trước sửa và bộ411test sau sửa được giữ để truy vết.
- Phiếu lập luận chặn chọn trùng/không có thật hai dữ kiện; giữ ghi chép khi đổi cách xem/phóng đại/khoảng cao đều, bắt đầu lượt mới khi đổi mẫu/A–B. Lời gợi ý ẩn lại khi sửa câu trả lời. Ghi chép chỉ trong phiên trang, có nhắc sao chép trước khi rời; không thêm Storage.
- SSR kiểm sáu ngữ cảnh mở mô hình, ID/nguồn/giới hạn và hai sơ đồ; sáu trạng thái bài U92 vẫn đạt. CSS/renderer là fixture, không chứng nhận layout/tiles/WebGL/chạm. Nguồn SVG được xuất để đối chiếu, chưa có lần kiểm hình trực tiếp. Không cài browser hoặc gán kiểm CPU thành nghiệm thu thật.

Chứng cứ: `evidence/u93-u95-terrain-2026-11-25/validation.json`, log và `integrity.json`. Build từ commit sạch `74689bb70d0a963cfb9fc3862767119d12c78106` đạt. Native xác nhận v67/source/deployment/76 tệp;76 hash archive cục bộ khớp manifest và build,7 tham chiếu entry không thiếu. Archive chuẩn hóa native chưa tải lại.

## Phạm vi và bước tiếp

Giữ nguyên196 bài,340MCQ/56cụm/196minh họa, sáu guide/12câu tự kiểm; không sửa bank/source/body hoặc fingerprint nội dung. Giữ Mono/token/logo, solar pause/resume/zoom v65 hiện hành, GLB, tiến độ, bankVersion, baseline học thuật và hai worksheet V1/U72. Các câu gợi ý lập luận nằm ngoài thi; không thêm backend/NLP hoặc tuyên bố hiệu quả tư duy phản biện từ kiểm phần mềm.

Không đóng nghiệm thu: Q28 đang kiểm,32caV1 khác,6đo thiết bị và các ca mô hình còn chờ. 196in_review/0provisional và hiệu chuẩn địa cầu cũ unverified giữ riêng. Đã phát hành; lộ trình mở rộng đạt9/24bước =37,5% theo số bước, gồm U87 chuẩn bị và8đợt tính năng; bài lý thuyết pilot vẫn6/21. Tiếp U96: tóm tắt nước/nguy cơ thiên tai trước mô hình lưu vực. Giữ đo thiết bị28/11, đóng băng30/11, nghiệm thu01–02/12 và bàn giao03/12.
