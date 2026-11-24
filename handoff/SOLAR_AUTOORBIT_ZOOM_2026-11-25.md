# Quỹ đạo tự chạy và thu phóng mô hình

25/11/2026, Asia/Bangkok. Theo yêu cầu người dùng, mô hình Trái Đất–Mặt Trời tự chạy quanh quỹ đạo khi mở trang, kể cả từ liên kết bài ngày–đêm. Nút “Dừng quỹ đạo / Chạy quỹ đạo” nằm ngay trên khung quan sát. Chuyển động ngày–đêm có nút riêng, không tự đổi giờ quan sát khi chỉ chạy quỹ đạo.

Giảm chuyển động không tự chạy; vẫn dùng từng bước. Ẩn tab dừng, ngoài vùng nhìn tạm ngừng và không nhảy thời gian khi trở lại. Chọn thông số, mốc mùa, chế độ hoặc mẫu thử U91 dừng chuyển động để đọc/ghi bằng chứng ổn định. Lỗi 3D cũng dừng trước khi chuyển 2D. Yêu cầu mới thay quy tắc không tự chạy của bản v63 cho riêng quỹ đạo; các giới hạn khoa học giữ nguyên.

Thêm nút “Phóng to / Thu nhỏ”, dùng chung giới hạn với phím +/− và OrbitControls. Toàn quỹ đạo mở khoảng camera 2–48 thay 7–40; góc Xem Trái Đất dùng 0,95–24 thay 1,6–12. Góc cận mặc định từ 3,2 xuống 2,3 đơn vị, trừ khi màn hình hẹp cần khoảng xa hơn để chứa hình. Camera theo Trái Đất khi quỹ đạo chạy, giữ khoảng zoom và góc đã chọn. Ở góc Xem Trái Đất, giới hạn cận vẫn ở ngoài mặt cầu và mặt cắt gần. Các khoảng là đơn vị mô hình, không là đơn vị địa lí.

396/396 kiểm thử và typecheck đạt, tăng ba kiểm thử. Sáu ca đích kiểm quỹ đạo tự chạy, giờ độc lập, dừng/ẩn tab/ngoài màn hình, giảm chuyển động ngay khi mở, mẫu thử dừng, zoom nút/phím và camera theo quỹ đạo. Test cảnh dùng React/Three thật với renderer/OrbitControls giả lập; chưa chạy browser/GPU/chạm. Xem `evidence/solar-autoorbit-zoom-2026-11-25/validation.json`. Build từ commit sạch `3e410bc0cae700b17a3e2f199ec61a5fac5d4dbd` đạt. Site v64 đã phát hành thành công, native xác nhận source/deployment/72 tệp. Toàn bộ 72 hash trong archive cục bộ khớp manifest và bản dựng; archive chuẩn hóa native chưa tải lại. Metadata ở `LATEST_RELEASE.json` và evidence/publication.json.

Chỉ hai file runtime của trang mô hình thay đổi. Giữ hình học khoa học, dữ liệu bài/câu hỏi, tiến độ, Mono/token/CSS, GLB và địa cầu cũ. Không tăng số đợt lộ trình: U87–U91 vẫn 5/24 bước =20,8% theo số bước; U92 chưa bắt đầu. V1, các ca browser/thiết bị và hiệu chuẩn vẫn theo dõi riêng, không tự đánh dấu đạt.
