# GEOEASY v9 · Bản thử Bài 1 Địa lí 6

Bản thử ngày 09/11/2026 tiếp nối gói GEOEASY v9 có cập nhật Atlat G01.

## Bài học và thực hành

- Mục 2 và phần vận dụng dùng cặp tọa độ theo thứ tự vĩ độ, kinh độ, như (20°B, 105°Đ). Cách ghi theo ví dụ của SGK Kết nối tri thức. [SGK Lịch sử và Địa lí 6, mã G1HH6U001h26](https://thxuanhong.olm.vn/index.php/thu-vien-so/doc-sach/sach.4496176334.4496176334).
- Trong **Một điểm, hai thành phần tọa độ**, chọn **Thực hành 6 lượt**. Có ba lượt đọc lưới với bốn lựa chọn và ba lượt đặt điểm trên lưới. Có thể chạm lưới hoặc chọn hai giá trị bằng bàn phím.
- Mỗi lượt có phản hồi và lời giải. Kết quả cuối ghi số lượt đúng ngay lần đầu. Có thể đổi giữa Quan sát và Thực hành trong cùng trang, rồi quay lại lượt đang làm.
- Nhãn **Mở bản đồ tự nhiên thế giới** dẫn vào Atlat ở góc nhìn toàn cầu và có đường quay về Bài 1.
- Các điểm thực hành là giả định. Nội dung ở trạng thái chờ giáo viên duyệt. [Vĩ độ theo NOAA](https://oceanservice.noaa.gov/facts/latitude.html) · [Kinh độ theo NOAA](https://oceanservice.noaa.gov/facts/longitude.html).

## Chạy bản thử

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Mở `http://localhost:3000/lop/6/geo6-b01`. Có thể dùng `pnpm preview` để xem thư mục `dist` đã dựng.

## Nghiệm thu

1. Mở Học chi tiết và Ghi nhớ nhanh. Kiểm tra hai đề mục SGK và ví dụ (20°B, 105°Đ).
2. Vào Thực hành 6 lượt. Thử một đáp án sai, đọc lời giải, làm lại và chuyển lượt. Kiểm tra điểm đúng lần đầu ở cuối.
3. Đặt một điểm bằng cách chạm lưới và một điểm bằng hai danh sách. Lượt 6 chấp nhận hai mép cùng biểu diễn kinh tuyến 180°.
4. Thử màn hình hẹp, đổi giao diện tối và mở Atlat từ bài.

Đã thử cả sáu lượt trên trình duyệt. Đã kiểm tra bố cục 375 px và chọn đáp án bằng bàn phím. Kiểm tra kiểu, build và 108 kiểm tra tự động đều đạt.

## Đối chiếu và quay về bản trước

`BAI_1_DIA_LI_6.diff` ghi thay đổi của đợt này. Gói `GEOEASY_v9_Atlat_G01_Ban_Thu_2026-11-09.zip` là mốc trước khi bổ sung bài thực hành.
