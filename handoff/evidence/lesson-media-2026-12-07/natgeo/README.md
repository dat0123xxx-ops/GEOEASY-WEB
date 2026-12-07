# National Geographic — tuyển chọn tư liệu ngày 07/12/2026

`videos.json` có 5 video/7 vị trí đề xuất, đúng schema root cung cấp. Đã kiểm tên, ID, ngày đăng và tác giả National Geographic (Verified) trong kết quả chính chủ; đối chiếu kiến thức hướng dẫn với trang giáo dục của nhà xuất bản và NASA/NOAA/NPS. Toàn bộ ID đề mục/sourceIds/độ tuổi tối thiểu đã kiểm với bank hiện tại. Không sửa ứng dụng.

Các video gợi ý: Solar System 101, Earth 101, Volcanoes 101, Deserts 101, Coral Reefs 101. Mỗi video có hai ý đọc tiếng Việt, hai câu hỏi quan sát, giới hạn và nguồn. Đây là diễn đạt gốc GEOEASY để hỗ trợ đọc, không phải bản dịch phụ đề. Tất cả vẫn `in_review`; không ghi đã xem trọn hình/tiếng, đã chạy embed hoặc có phụ đề Việt.

Không chọn theo nhãn kênh đơn thuần. `rejected-and-deferred.json` ghi rõ năm trường hợp chưa đưa vào thư viện học sinh: Rainforests 101 có phát biểu ôxy cần loại bỏ; Climate 101: Glaciers giản lược sai lệch cơ chế chuyển động; Climate Change 101 có số liệu cũ và cách diễn đạt dễ hiểu nhầm; Earthquakes 101 chưa đối chiếu được đúng cut với transcript; Oceans 101 chưa xác minh đủ nội dung từ nguồn chính.

Đặc biệt, trang transcript chính thức Rainforests 101 nói về 40% không khí thở được, trong khi chính bài giải thích khoa học của National Geographic phân biệt lượng ôxy tạo ra với lượng tiêu thụ và đóng góp ròng của hệ sinh thái. Không dùng số đó làm kiến thức. Glacier transcript bỏ qua biến dạng băng và chuyển động đáy; NPS/NSIDC là nguồn đối chiếu.

Video Deserts dùng quy ước bảy châu lục; ghi rõ Bắc Mỹ/Nam Mỹ là hai phần của châu Mỹ theo SGK. Coral chỉ minh họa rạn nhiệt đới, tẩy trắng chưa đồng nghĩa đã chết; số liệu hoặc dự báo cũ không thành hiện trạng mới. Volcanoes có tư liệu phun trào/thiên tai nên giáo viên xem trước khi tổ chức xem chung.

Không tải video, ảnh khung hình, thumbnail hoặc toàn bộ transcript có bản quyền. Chỉ dùng URL/nhúng trình phát chính thức và link nguồn. Thử oEmbed qua urllib bị proxy403, MCP watch/oEmbed thường chỉ trả footer hoặc lỗi; không tìm đường vòng. Điều này không chứng minh video đã bị xóa. Khả năng nhúng/ngoại tuyến/phụ đề/quảng cáo/khả dụng theo vùng vẫn chưa kiểm.

`evidence.json` lưu tham chiếu, phạm vi đã kiểm và trích đoạn ngắn phục vụ loại nguồn; `review-report.json` ghi giới hạn; `build-catalogue.py` sinh catalogue và kiểm vị trí. Không có file media tải về.
