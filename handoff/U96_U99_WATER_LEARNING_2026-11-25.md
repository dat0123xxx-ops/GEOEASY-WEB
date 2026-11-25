# U96–U99 — Nước, lưu vực và lựa chọn giải pháp

25/11/2026, Asia/Saigon. Người dùng giao trực tiếp “Tiếp tục thực hiện u96-u99”. Đã phát hành **Site v68** thành công, source `b7764301f0f62ef885b705df3fe834e6a7b20cee`, cùng địa chỉ và owner-private. 422 kiểm thử/typecheck/build và19ca đích cuối đạt. Mốc V1 03/12 và nghiệm thu còn chờ giữ nguyên. Metadata native ở `LATEST_RELEASE.json` và evidence/publication.json.

| Đợt | Nội dung thực hiện |
| --- | --- |
| U96 | Bốn bài L6B19/L8B6/L9B15/L10B11:19 trường tóm tắt,4 danh sách ghi nhớ,4 điểm dễ nhầm và8 câu tự kiểm có nguồn, nằm ngoài ngân hàng thi. Giữ10 đề mục/9 nhánh, toàn bộ nội dung chi tiết, mục tiêu, vận dụng, nguồn và đối chiếu SGK cũ. |
| U97 | Địa hình3D hai lưu vực giả định, đường phân thủy, mũi tên chảy xuống thấp, vạch mưa theo bước; bản đồ2D và bảng cao độ/hướng thoát. Tái sử dụng renderer/camera/điều khiển/dọn tài nguyên địa hình; liên kết Các quyển đã có. |
| U98 | Hộp cân bằng nước8bước; đổi mặt phủ, độ đầy đất, thời gian mưa và gói giữ nước. Phép thử A/B yêu cầu dự đoán trước khi ghi, chốt cấu hình/kết quả bất biến, chỉ so một biến và báo mọi điều kiện giữ bị đổi. |
| U99 | Ba gói giữ nước, ngân sách giả định và hai mục tiêu. Chọn phương án đủ ngân sách, hai dữ kiện có thật/khác nhau, giải thích nhóm chịu tác động, phản biện và dữ liệu thiếu trước khi mở rubric nhiều hướng; không chấm câu mở bằng NLP. |

Route `/mo-hinh-3d/luu-vuc` có `from` whitelist5bài. Bốn bài U96 về `#section-self-check`; L12B31 về `#section-visual-learning` đang có, không tự mở rộng lý thuyết U108. Cả5bài có liên kết trong công cụ liên quan,4guide có CTA và giữ minh họa nội bài. Liên kết Các quyển giữ context khi bài thực sự hỗ trợ. Thư viện8mô hình/31bài liên kết;26association của mô-đun cũ giữ nguyên.

## Cùng dữ liệu, tách đúng đại lượng

Địa hình600×600m ghép tam giác từ lưới13×13 cách50m. Hai thung lũng ở X150/450m, sống phân thủy X300m, mặt dốc xuống nam. Lưới dòng chảy6×6, ô100×100m, chọn ô thấp hơn theo độ dốc lớn nhất trong8ô kề. Mỗi lưu vực18ô,180.000m²=0,18km²; outlet1/4 theo chỉ số0. Các đường đi được kiểm không chu trình, không qua đường phân thủy, giảm cao độ cả tại điểm trung gian trên mặt tam giác. Hai lưu vực đối xứng nên đổi tây/đông không tự thay cân bằng nước.

Mưa đều chỉ trên lưu vực chọn. Tổng0–120mm trong30–120phút, chia6bước, rồi2bước không mưa; mỗi bước thời gian mưa/6. Ban đầu nước mặt bằng0; đất có kho80mm × độ đầy ban đầu, nằm ngoài hộp mặt. Mỗi bước thấm bị giới hạn bởi nước có sẵn, dung tích đất còn lại và khả năng thấm thay đổi theo độ đầy đất. Phần sau thấm được giữ đến dung tích trữ mặt; phần dư ra khỏi hộp.

Hệ số cơ sở giả định (thấm mm/giờ; trữ mặt mm): mặt phủ thấm24/4, đất nén8/2, mặt không thấm0/1. Gói A thêm12/2, chi phí5; B thêm0/10, chi phí8; C thêm10/6, chi phí10. Khả năng thấm thực dùng trong bước = (cơ sở + bổ sung) × (1 −0,5×độ đầy đất), cập nhật sau mỗi bước. Các gói là tác động gộp giả định của đổi một phần mặt phủ/bố trí trữ, không mô tả thấm xuyên một mặt lát kín nguyên vẹn. Đây không phải hệ số đo hoặc báo giá công trình.

Ở mọi bước: **mưa tích luỹ = thấm tích luỹ + trữ mặt hiện tại + ra tích luỹ**. Thấm rời hộp mặt, không cộng tiếp phần đó lần nữa vào trữ mặt. Ví dụ100=60+10+30m³ chỉ minh hoạ kế toán. 1mm trên1m² bằng0,001m³; tốc độ ra trung bình hộp = thể tích ra trong bước / số giây. Chưa có quá trình lan truyền dọc sông nên số m³/s này không là lưu lượng tại cửa sông hoặc đỉnh lũ. Đồ hình hướng chảy và hộp gộp có vai trò riêng, đã nói rõ trên trang.

Không tính bốc/thoát hơi, nước ngầm trở lại sông, dòng đến ngoài lưu vực, chất lượng nước, thiệt hại hoặc vận hành xả về sau. Thấm không đồng nghĩa nạp ngay tầng chứa. Hình3D dùng mũi tên/vạch mưa tĩnh theo bước, không có mô phỏng hạt nước đi theo thời gian thực; phóng đại chỉ đổi cách vẽ. Có nút/phím góc nhìn/zoom và2D thay thế; không phát chuyển động tự động mới.

## Nguồn và kiểm chứng

Giữ nguồn/đối chiếu SGK cũ cho4bài, không khai đã xem lại bản in trong phiên này. Các nguyên lí mô hình đối chiếu ba trang USGS Water Science School đọc ngày25/11: [lưu vực](https://www.usgs.gov/water-science-school/science/watersheds-and-drainage-basins), [dòng chảy mặt](https://www.usgs.gov/water-science-school/science/surface-runoff-and-water-cycle), [thấm](https://www.usgs.gov/water-science-school/science/infiltration-and-water-cycle). Nguồn hỗ trợ định nghĩa/quan hệ, không xác nhận hệ số do GEOEASY đặt. Không nhập dữ liệu địa hình hay hình có giấy phép ngoài;3D/SVG do dự án tự tạo.

- 422/422tests đạt, thêm11test; typecheck đạt. Các ca số biết trước độc lập: không mưa, mặt không thấm10mm →1.800m³ vào/180m³ trữ/1.620m³ ra, đất đầy không thấm thêm;288 tổ hợp mưa/độ ẩm/thời gian/mặt phủ/gói giữ nước,8bước không âm và bảo toàn nước. Tốc độ m³/s đổi đúng thời gian giây.
- Cặp thử bất biến, chặn đổi biến giữ và biến đích giống nhau; chuẩn bị A/B chỉ thay biến đã chọn. UI fixture kiểm prediction/capture/hints, giữ ghi chép và reset đúng phạm vi, không tự chấm nội dung.
- Ngân sách4không có gói đủ, ngân sách10và giữ3chỉ A đủ. Với cấu hình mặc định C ra ít nhất trong ba gói; khi đất đầy B ra ít nhất. Đây là hai điều kiện mô hình, không tuyên bố gói tối ưu thực tế.
- Three geometry/material của nước do scene sở hữu và dọn đúng một lần; bộ renderer/controls địa hình cũ vẫn đạt. UI fixture kiểm lỗi mở3D chuyển2D, giữ điều kiện/bước/phóng đại, thử lại; chưa kiểm GPU.
- SSR kiểm8ngữ cảnh model (5hợp lệ/3không hợp lệ), IDs sơ đồ duy nhất, đơn vị/nguồn/giới hạn;10trạng thái bài học ở hai chế độ, gồm L12B31 không có guide mới. CSS trong SSR bỏ qua, surface renderer là fixture.

Một guard cũ phát hiện cách viết “khác nước đang trữ” không khớp cụm kiểm “khác lượng trữ”; đã dùng lại cụm rõ nghĩa trước bộ422tests. Typecheck của test phát hiện thao tác cố sửa readonly; test chuyển sang Reflect.set để kiểm freeze đúng mà không vi phạm kiểu. Không có lỗi sản phẩm cũ được gán từ các lần chỉnh test này.

Chứng cứ trong `evidence/u96-u99-water-2026-11-25/`. Build từ commit sạch đúng nguồn phát hành;81file trong archive khớp manifest/build,7tham chiếu entry không thiếu. Native xác nhận version/source/deployment/81file; archive chuẩn hoá native chưa tải lại. Gói tar.gz24.349.872bytes, không chứa mã nguồn hoặc credential. Cảnh báo chunk lớn cũ còn trong log.19ca đích sau sửa câu chữ/chú giải cuối đạt. Integrity so baseline `3ea9860ddd2af3472229671af72e0c6955405668`:322file cũ được bảo vệ nguyên vẹn;192bài khác nguyên vẹn;4bài chỉ đổi summary/takeaways/guide. 196bài/340MCQ/56cụm/196minh họa, bank/scopes/sources/bankVersion/Storage/Mono/logo/solar/GLB/baseline duyệt giữ nguyên; tổng10guide/20câu tự kiểm.196in_review/0provisional và calibration cũ unverified.

## Nghiệm thu và bước tiếp

U96–U99 đã triển khai/kiểm tự động và native xác nhận phát hành v68; lộ trình mở rộng là13/24bước=54,2% theo số bước (U87 chuẩn bị +12đợt tính năng), lý thuyết pilot10/21,3/4mô hình ưu tiên. Đây không phải phần trăm nghiệm thu hoặc tiến độ có trọng số toàn dự án. Chuỗi gốc69/69 đã được người dùng nghiệm thu giữ nguyên.

Browser/GPU/touch/layout375px/light-dark/Tab/Esc thật và giáo viên còn chờ; công cụ hiện không có browser control/viewer. Không cài công cụ thay thế hoặc gán CPU/SSR thành nghiệm thu thật. Checklist W01–W08 mới chưa chạy; các case S/T/V1/U72 không đổi (Q28 Đang kiểm,32case V1 khác chưa bắt đầu,6đo thiết bị chờ). Không mở lại U69.

Tiếp U100: bốn bài khí hậu/địa hình L7B1/L8B4/L10B9/L12B3, trước mô hình gió–sườn đón/khuất gió U101–U102. Chưa triển khai U100 trong đợt này. Giữ lịch đo28/11, đóng băng30/11, nghiệm thu01–02/12, bàn giao03/12.
