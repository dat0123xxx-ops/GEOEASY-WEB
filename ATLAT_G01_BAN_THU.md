# GEOEASY v9 · Bản thử Atlat G01

Bản thử ngày 09/11/2026 dựa trên mã nguồn v9 đã xuất bản, commit `ccad4ba11d31fd85e01093d4628b3d3b95dfd3a4`.

## Thay đổi

- Chọn vùng trong Atlat cập nhật đúng khung bản đồ. Liên kết quay lại bài học lấy bài gốc, kể cả sau khi đổi vùng hoặc về toàn cầu.
- Tìm kiếm nhận dấu gạch dài, tên có dấu, tên không dấu và tên tiếng Anh trong chỉ mục. Chọn kết quả bằng bàn phím hoặc chuột sẽ đóng danh sách và đặt ghim tại vị trí quan sát.
- Khung Châu Á kéo qua kinh tuyến 180° để bao quát mũi Dezhnev. Phạm vi này dùng để đặt góc nhìn khi mở Atlat. [Tọa độ NGA GNS](https://geonames.nga.mil/geon-ags/rest/services/RESEARCH/GIS_OUTPUT/MapServer/0/1307301) · [Tài liệu Leaflet 1.9.4](https://leafletjs.com/reference-1.9.4.html#latlngbounds).

## Chạy trên máy

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Mở `http://localhost:3000/atlat`. Có thể dùng `pnpm preview` để xem thư mục `dist` đã dựng.

## Các bước nghiệm thu

1. Từ lớp 7, mở Atlat trong Bài 1, Bài 5 và Bài 9. Kiểm tra bản đồ vào vùng tương ứng và nút **Quay lại bài học** về đúng bài.
2. Mở Atlat từ Bài 5 rồi lần lượt chọn **Châu Phi** và **Toàn cầu**. Kiểm tra vùng đang xem đổi theo lựa chọn và nút quay lại vẫn dẫn về Bài 5.
3. Gõ `Hồ Vích–to–ri–a`, nhấn Enter và chờ bản đồ ổn định. Kiểm tra danh sách gợi ý đã đóng và ghim nằm ở tâm khung. Thử thêm `Everest` trên màn hình hẹp.
4. Bật tắt lớp sông hồ và kiểm tra phần nền bản đồ.

Đã chạy kiểm tra kiểu, build và 106 kiểm tra tự động. Đã thử các liên kết, tìm kiếm và đổi vùng trên trình duyệt, gồm khung 375 px.

## Đối chiếu và quay về v9

`ATLAT_G01.diff` ghi các thay đổi của 9 tệp G01. Có thể dùng lại gói `GEOEASY_v9_2026-11-09.zip` để quay về mốc trước bản thử.
