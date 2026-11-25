# U109 — cách ghi phép thử trên thiết bị thật

Ngày chuẩn bị: 26/11/2026, Asia/Bangkok. Bộ phiếu `U109_DEVICE_CHECKS_2026-11-26.csv` có 48 dòng: bốn mô hình × máy tính/điện thoại × sáu nhóm tình huống. Tất cả đang **Chưa chạy**; các cột thiết bị, browser, thời gian, kết quả và bằng chứng chưa được điền. Viewport mục tiêu là yêu cầu thử, không phải môi trường đã quan sát.

## Mở đúng bài thử

| Mô hình | Đường dẫn bản web |
| --- | --- |
| Trái Đất–Mặt Trời | [Ngày đêm và mùa](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/mo-hinh-3d/trai-dat-mat-troi?from=geo6-b08&che-do=mua) |
| Địa hình | [Đồng mức và lát cắt](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/mo-hinh-3d/dia-hinh?from=geo6-b14) |
| Lưu vực | [Cân bằng nước](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/mo-hinh-3d/luu-vuc?from=geo6-b19) |
| Gió vượt núi | [Khí, mây và mưa](https://geoeasy-hoc-dia-li-7f31.botanicalchest.chatgpt.site/mo-hinh-3d/gio-vuot-nui?from=geo8-b04) |

Giữ quyền truy cập website hiện tại. Thử sau khi đã đăng nhập; nếu đo cả thời gian đăng nhập phải ghi rõ. Không xoá localStorage/dữ liệu site để làm tải lạnh vì có thể mất tiến độ đã lưu. Trên máy tính có thể dùng Disable cache trong DevTools; trên điện thoại ghi đúng cách thử và đánh dấu cache chưa biết nếu không kiểm soát được.

## Sáu nhóm thử

1. **Tải lạnh:** ghi tên máy/GPU nếu biết, hệ điều hành, browser/phiên bản, viewport thực, mạng, phương pháp cache và mốc đo. Đo riêng từ bắt đầu điều hướng đến bảng/2D đọc được và đến 3D tương tác được. Nếu không đo được thì để trống/ghi chưa đo, không dùng số từ bản dựng thay thế.
2. **Mở lại/rời giữa tải:** về bài rồi mở lại trong cùng SPA ba lần, thử một lượt rời trước khi khung tải xong. Quan sát canvas chồng/lỗi muộn, đường quay lại và thời gian thực. Request/cache phụ thuộc browser; không suy ra số request từ module cache trong unit test.
3. **Chuyển động:** phát/tạm dừng, ẩn tab, cuộn khỏi khung, trở lại; thử giảm chuyển động và từng bước. Kiểm không nhảy bù thời gian đã ẩn. Ghi riêng thời gian quy ước của mô hình với thời gian tải thực.
4. **Điều khiển:** máy tính dùng Tab/Shift+Tab, phím xoay/zoom/Home/Space khi canvas có tiêu điểm; điện thoại dùng kéo/chạm, nút zoom và nhập câu trả lời. Khoảng trắng trong textarea phải là khoảng trắng. Nếu thử đọc màn hình hoặc bàn phím ngoài, ghi tên công cụ thật.
5. **2D/lỗi/thử lại:** đổi thông số, viết một phần dự đoán, rồi chuyển 2D. Khi có công cụ phù hợp, chặn riêng scene chunk hoặc WebGL; kiểm vẫn giữ bảng/2D/cấu hình/ghi chép. Bật lại kết nối và thử lại; nếu browser còn cache lỗi import thì ghi có cần tải lại trang. Không coi đây là khả năng dùng ngoại tuyến khi shell/trang chính chưa tải được.
6. **Sáng/tối/màn hình hẹp:** kiểm cả hai theme, chiều rộng thực và vùng cuộn bảng; máy tính thêm kiểm responsive 375 px, điện thoại dùng kích thước thật. Không coi mô phỏng 375 px trên máy tính là điện thoại thật. Kiểm nút/nhãn/tiêu điểm và liên kết về đúng bài.

FPS/bộ nhớ chỉ ghi khi có phép đo và tên công cụ/điều kiện. DPR cap hoặc nhịp cập nhật trong code không phải FPS quan sát; sự kiện dispose CPU không chứng minh bộ nhớ GPU đã thu hồi. Không có số đo thì để trống, ghi lí do và tiếp phần kiểm có thể thực hiện.

## Ghi kết quả và điều kiện chốt U109

Mỗi dòng ghi kết quả quan sát, người thử, giờ Asia/Bangkok, bằng chứng và đúng phiên bản web; dùng Đạt/Lỗi/Chưa chạy hoặc Không áp dụng kèm lí do. Xác nhận tổng quát một luồng không tự làm đạt sáu nhóm. Phản hồi một thiết bị không được gán sang thiết bị kia. Các ảnh hoặc video tránh chứa thông tin đăng nhập.

Chỉ chốt U109 khi có bằng chứng cho bốn mô hình trên hai loại thiết bị, số tải có môi trường/phương pháp, kiểm bàn phím/chạm/giảm chuyển động/2D và không còn lỗi nghiêm trọng chưa xử lí. Bốn mô hình giữ nguyên toán học/giới hạn khoa học; duyệt giáo viên và hiệu quả pilot thuộc U110. Các worksheet V1/U72/S/T/W/O/R/M/C cũ tiếp tục độc lập; không gán phản hồi v61 thành nghiệm thu bản mới. U69 đã nghiệm thu, calibration vẫn unverified.
