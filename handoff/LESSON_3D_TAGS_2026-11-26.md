# Tag 3D trên danh sách bài học

26/11/2026, Asia/Bangkok. Người dùng gửi ảnh thẻ L6 B1 có nhãn Địa cầu 3D/nút Mở 3D và yêu cầu gắn các tag tương tự cho bài liên quan. Đây là tinh chỉnh giao diện được giao riêng, không triển khai hoặc tăng tiến độ U109/U110.

Đã phát hành **v72**, source `8036fe24187ba485b112d90db132a155785f6819`, cùng địa chỉ/quyền truy cập. **448 kiểm thử, typecheck và build đạt**; 92 file gói dựng khớp manifest/build, native xác nhận version/source/deployment/file count.

## Kết quả

Danh sách lớp 6–12 hiện đọc liên kết từ `THREE_D_LIBRARY`, thay cho kiểm riêng `simulationId === 'trai-dat-3d'`. Có **33 bài, 42 liên kết, đủ 9 mô hình**. Tám bài có nhiều mô hình giữ đủ lựa chọn, tối đa ba mô hình/bài. 163 bài chưa có liên kết 3D trong thư viện không được tự gắn nhãn.

Mỗi mô hình có tag ngắn theo phong cách mẫu: Địa cầu, Cấu tạo Trái Đất, Các quyển, Mảng kiến tạo, Khí áp và gió mùa, Ngày đêm và mùa, Địa hình, Lưu vực, Gió vượt núi. Tag đều có chữ 3D; giữ icon địa cầu cho mô hình gốc và icon khối cho mô hình khác. Nút một mô hình ghi Mở 3D; khi có nhiều mô hình, từng nút ghi rõ mô hình cần mở. Bỏ nhãn chung Mô hình 3D theo bài vì đã có tag cụ thể.

Nút mở đúng route/model, giữ `from=lessonId`; mô-đun Trái Đất giữ `modun`, Mặt Trời giữ `che-do=tu-quay/mua`. Nút Xem chi tiết vẫn riêng. Nút mô hình có tên đọc gồm tên mô hình/bài, nằm trên lớp liên kết phủ thẻ, kích thước chạm tối thiểu 44 px theo token. Cụm tag/nút xuống dòng trong chiều rộng thẻ; màu, sáng/tối và Mono dùng token hiện có.

Không thêm mô hình hoặc mối liên hệ học thuật mới. Không đổi nội dung, câu hỏi, tiến độ, Storage, GLB, toán học hoặc animation của mô hình. Không thêm phụ thuộc hay ảnh mới. Áp dụng Sites cho cùng project/địa chỉ/quyền truy cập và Ponytail Full để sửa caller, kiểm liên kết và giữ phạm vi.

## Kiểm tra

Hai kiểm thử mới kiểm 42 liên kết với ngữ cảnh bài/module/chế độ và render đủ 196 thẻ của bảy lớp: đúng 33 thẻ có tag, 42 tag/42 nút, không lồng liên kết, có nhãn đọc riêng. Kiểm tìm kiếm/xoá lọc cũ giữ nguyên. Kết quả đầy đủ/build/phát hành ở `LATEST_RELEASE.json` và `evidence/lesson-3d-tags-2026-11-26/validation.json`.

Integrity so với `4d102f6d08d1946ad6da68cc9374b16e23d6365a` giữ toàn bộ 196 bài, 340 câu MCQ, 56 cụm, 21 guide/42 câu tự kiểm; GLB, animation, baseline học thuật và các worksheet nghiệm thu cũ nguyên vẹn. Nội dung vẫn 196 `in_review`, calibration địa cầu `unverified`.

Chưa có browser control `cua_repl.js`; không mở preview server hoặc cài đường điều khiển thay thế. Các kiểm thử React/CPU chưa xác nhận hiển thị/chạm/bàn phím trên trình duyệt thật. Cần kiểm trên bản web: ba nút của L10 B9 ở 375 px/sáng–tối, Tab/Enter và vùng bấm không bị liên kết phủ thẻ chặn; mở đủ mô hình và quay lại bài. Các ca U109/V1/thiết bị/giáo viên trước giữ trạng thái chờ. Lộ trình mở rộng vẫn **22/24 = 91,7% theo số bước**, U108 đã triển khai; U69 vẫn đã nghiệm thu, mốc 03/12 không đổi.
