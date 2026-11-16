# U39 — Bài 5–7 lớp 10: nghiên cứu và bản thảo

Chỉ ghi ngoài checkout, không sửa mã ứng dụng. Bản thảo: `U39-draft.json`, gồm 3 bài đầy đủ body/summary, 6 patch lời giải MCQ, 3 hoạt động bằng chứng và 1 phiếu bốn trường; các nhãn/ID topic ổn định.

## Nguồn đã xem

Đã xem trực tiếp ảnh SGK Kết nối tri thức học sinh trên OLM: mục lục tr.3 và **toàn bộ tr.17–26**, tổng 11 ảnh. Reader `https://beta.olm.vn/thu-vien-so/doc-sach/shs-dia-li-10.4496050802`; URL từng ảnh đã đọc ghi trong `evidence.urls` của JSON. Ảnh tr.3 dùng cache; tr.17–26 tải riêng ở `/workspace/work/u39-research`. Không đưa ảnh vào repo hoặc bản dựng.

Đã mở và đọc bốn nguồn chuyên môn chính: [NASA seasons](https://spaceplace.nasa.gov/seasons/en/), [NOAA plates/layers](https://www.noaa.gov/jetstream/tsunamis/tsunami-generation-earthquakes/jetstream-max-plate-tectonics-and-earthquakes), [NPS types of plate boundaries](https://www.nps.gov/subjects/geology/plate-tectonics-types-of-plate-boundaries.htm), [NPS Weathering and Erosion](https://home.nps.gov/articles/000/weathering-erosion.htm). Nguồn cuối đã có `g10-erosion`, giữ bản ghi cũ; ba nguồn đầu được đề xuất bản ghi mới để phân biệt việc đọc U39. Không tuyên bố đã mở thành công USGS dynamic trong đợt này; một URL USGS thử trả404, không dùng làm bằng chứng.

## Cấu trúc và điểm sửa

- B5 tr.17–20: 2 mục chính, mỗi mục2 nhánh a/b. Hoàn chỉnh tên mục/nhánh theo ảnh; giữ thứ tự ngày đêm→giờ và độ dài ngày đêm→mùa. Đọc cả câu hỏi/luyện tập/vận dụng tr.20, không chỉ hình.
- B6 tr.21–23: SGK chỉ 2 mục chính, **không có** ba đề mục xô/tách/trượt. Giữ3 nhánh hiện có của web với ghi chú biên soạn; trượt ngang là mở rộng theo NOAA/NPS. Hình6.2 chỉ chú giải ranh giới xô và tách; không thêm kí hiệu trượt vào nhận xét trực tiếp hình này. Độ dày100km là khái quát SGK, không phải mọi nơi.
- B7 tr.24–26: 2 mục chính, mỗi mục2 nhánh a/b. Sửa nhánh ngoại lực b từ “Các quá trình chính” thành đúng “Tác động”. Nội lực đủ nguồn năng lượng, nâng/hạ, biển tiến/thoái, uốn nếp/đứt gãy/địa luỹ/địa hào. Ngoại lực đủ 3 nhóm phong hoá và 4 quá trình trong body/summary của nhánhb, không tự tạo cấp đề mục mới.

## Tính chính xác và hoạt động

B5 tách giờ Mặt Trời địa phương/giờ múi theo quy ước; 15°~1giờ là mô hình, không tự suy giờ dân sự từ kinh độ. UTC là phép tính theo độ lệch cho sẵn. Qua đường chuyển ngày gần180° theo chiều tây→đông lùi1ngày, đông→tây tăng1ngày; phân biệt việc di chuyển thật với cộng giờ qua0/24. Trục66°33′ với mặt phẳng quỹ đạo là góc bù của23°27′ với phương vuông góc. Ngày chí/phân trong SGK là mốc quy ước, không ngày chính xác cố định mọi năm; ngày đêm gần bằng nhau, Xích đạo gần12giờ, vùng cực kéo dài gần nửa năm. Mùa chủ yếu do nghiêng trục/góc chiếu/thời gian chiếu sáng, hai bán cầu trái mùa; không do khoảng cách là nguyên nhân chính.

Hoạt độngB5 giả định UTC23:30 ngày30/6→UTC+7 là06:30 ngày1/7, UTC−4 là19:30 ngày30/6. Dùng độ lệch cố định, không gán nước hoặc giờ mùa hè.

B6 tách vỏ/thạch quyển theo vật liệu/tính cơ học; phần dưới biến dạng dẻo không phải biển magma lỏng hoàn toàn. Va chạm lục địa khác hút chìm đại dương; không mọi hội tụ đều nhiều núi lửa. Hoạt động mặt cắt giả định A0–10km vỏ, B10–80km manti cứng, C80–150km yếu hơn: thạch quyển A+B dày80km, vỏ10km; đây là dữ kiện khác khái quát100km SGK. Không gán cho nơi thực hoặc mô hình3D.

B7 tách vật liệu tại chỗ/lấy đi/di chuyển/tích tụ, cho phép bóc mòn–vận chuyển trùng nhau thực tế. Ngoại lực vừa xói vừa bồi; xu hướng san bằng không phủ nhận dạng địa hình mới. Uốn nếp không đứt tính liên tục, đứt gãy có phá vỡ/dịch chuyển; nâng/hạ so biển cần xét mực biển. Hoạt động4ghi chép là mô hình lưu vực giả định và phiếu4trường; không suy tốc độ hoặc lịch sử từ ảnh đơn lẻ.

Case `geo10-mid1-case2` đã được U37 rà: dữ kiện P/Q/R và true/false nhất quán, không phát hiện lỗi số học hoặc cần sửa đề/đáp án. Có ghi `caseNotes`; không tạo patch thay đổi case.

Chưa giáo viên hoặc trình duyệt nghiệm thu. Kiểm tra ngoài repo xác nhận3ID bài,6IDMCQ, số lựa chọn4, answer0..3, số cột bảng và ID/thứ tự topic giữ nguyên. Root cần review và áp dụng JSON, kiểm thử và phát hành cùng cả đợt.
